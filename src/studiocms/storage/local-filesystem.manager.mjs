import fs from 'node:fs/promises';
import path from 'node:path';

const DEFAULT_STORAGE_DIR = '.studiocms-storage';
const STORAGE_PREFIX = '/studiocms-storage/';

const MIME_TYPES = {
  '.avif': 'image/avif',
  '.css': 'text/css; charset=utf-8',
  '.gif': 'image/gif',
  '.html': 'text/html; charset=utf-8',
  '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.mp4': 'video/mp4',
  '.pdf': 'application/pdf',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.webm': 'video/webm',
  '.webp': 'image/webp',
  '.xml': 'application/xml; charset=utf-8',
};

function getStorageRoot() {
  const configuredDir = process.env.CMS_STORAGE_DIR?.trim() || DEFAULT_STORAGE_DIR;
  return path.resolve(process.cwd(), configuredDir);
}

function getPublicUrl(key) {
  return `${STORAGE_PREFIX}${key.split('/').map(encodeURIComponent).join('/')}`;
}

function getMimeType(key) {
  const extension = path.extname(key).toLowerCase();
  return MIME_TYPES[extension] || 'application/octet-stream';
}

function normalizeKey(rawKey) {
  if (!rawKey || typeof rawKey !== 'string') {
    throw new Error('Missing storage key');
  }

  const key = rawKey.replace(/\\/g, '/').trim().replace(/^\/+/, '');
  const segments = key.split('/');

  if (!key || segments.some((segment) => !segment || segment === '.' || segment === '..')) {
    throw new Error('Invalid storage key');
  }

  return segments.join('/');
}

function resolveStoragePath(key) {
  const storageRoot = getStorageRoot();
  const normalizedKey = normalizeKey(key);
  const filePath = path.resolve(storageRoot, ...normalizedKey.split('/'));

  if (path.relative(storageRoot, filePath).startsWith('..')) {
    throw new Error('Storage key escapes configured storage directory');
  }

  return { storageRoot, normalizedKey, filePath };
}

async function ensureParentDirectory(filePath) {
  await fs.mkdir(path.dirname(filePath), { recursive: true });
}

async function walkFiles(rootDir, currentDir = rootDir) {
  const entries = await fs.readdir(currentDir, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const entryPath = path.join(currentDir, entry.name);
    if (entry.isDirectory()) {
      files.push(...await walkFiles(rootDir, entryPath));
      continue;
    }

    const stats = await fs.stat(entryPath);
    files.push({
      key: path.relative(rootDir, entryPath).split(path.sep).join('/'),
      size: stats.size,
      lastModified: stats.mtimeMs,
      contentType: getMimeType(entry.name),
    });
  }

  return files;
}

class LocalFilesystemStorageService {
  constructor(driver, urlMappingService) {
    this.driver = driver;
    this.urlMappingService = urlMappingService;
  }

  async authorize(context, type) {
    const authorized = await context.isAuthorized(type);
    if (!authorized) {
      return { data: { error: 'Unauthorized' }, status: 401 };
    }

    return null;
  }

  async registerPermanentUrl(key) {
    const identifier = this.urlMappingService.createIdentifier(key);
    const url = getPublicUrl(key);

    await this.urlMappingService.register(identifier, {
      url,
      isPermanent: true,
    });

    return { identifier, url };
  }

  getPOST(type = 'locals') {
    return this.driver.handleEndpoint(async (context) => {
      const authError = await this.authorize(context, type);
      if (authError) {
        return authError;
      }

      const body = await context.getJson();

      switch (body.action) {
        case 'test':
          return {
            data: { success: true, manager: 'Vertex Local Filesystem Storage' },
            status: 200,
          };

        case 'list': {
          const storageRoot = getStorageRoot();
          await fs.mkdir(storageRoot, { recursive: true });
          const allFiles = await walkFiles(storageRoot);
          const prefix = body.prefix ? `${normalizeKey(body.prefix).replace(/\/?$/, '/')}` : '';
          const files = prefix ? allFiles.filter((file) => file.key.startsWith(prefix)) : allFiles;
          return { data: { files }, status: 200 };
        }

        case 'publicUrl': {
          const key = normalizeKey(body.key);
          const { filePath } = resolveStoragePath(key);
          await fs.access(filePath);
          const { url } = await this.registerPermanentUrl(key);
          return { data: { url }, status: 200 };
        }

        case 'resolveUrl': {
          const resolved = await this.urlMappingService.resolve(body.identifier, async (key) => {
            const { filePath } = resolveStoragePath(key);
            await fs.access(filePath);
            return { url: getPublicUrl(key), isPermanent: true };
          });

          return { data: resolved, status: 200 };
        }

        case 'rename': {
          const source = resolveStoragePath(body.key);
          const destination = resolveStoragePath(body.newKey);
          await ensureParentDirectory(destination.filePath);
          await fs.rename(source.filePath, destination.filePath);
          await this.urlMappingService.delete(this.urlMappingService.createIdentifier(source.normalizedKey));
          const { identifier, url } = await this.registerPermanentUrl(destination.normalizedKey);
          return { data: { success: true, key: destination.normalizedKey, identifier, url }, status: 200 };
        }

        case 'delete': {
          const { normalizedKey, filePath } = resolveStoragePath(body.key);
          await fs.rm(filePath, { force: true });
          await this.urlMappingService.delete(this.urlMappingService.createIdentifier(normalizedKey));
          return { data: { success: true }, status: 200 };
        }

        case 'download': {
          const key = normalizeKey(body.key);
          const { filePath } = resolveStoragePath(key);
          await fs.access(filePath);
          return { data: { url: getPublicUrl(key) }, status: 200 };
        }

        case 'mappings': {
          const mappings = await this.urlMappingService.getAll();
          return { data: { mappings }, status: 200 };
        }

        case 'cleanup': {
          const deleted = await this.urlMappingService.cleanup();
          return { data: { success: true, deleted }, status: 200 };
        }

        default:
          return { data: { error: `Unsupported action: ${body.action}` }, status: 400 };
      }
    });
  }

  getPUT(type = 'locals') {
    return this.driver.handleEndpoint(async (context) => {
      const authError = await this.authorize(context, type);
      if (authError) {
        return authError;
      }

      const headerKey = context.getHeader('x-storage-key');
      const { normalizedKey, filePath } = resolveStoragePath(headerKey);
      const contentType = context.getHeader('content-type') || getMimeType(normalizedKey);
      const buffer = Buffer.from(await context.getArrayBuffer());

      await ensureParentDirectory(filePath);
      await fs.writeFile(filePath, buffer);

      const { identifier, url } = await this.registerPermanentUrl(normalizedKey);

      return {
        data: {
          success: true,
          key: normalizedKey,
          identifier,
          url,
          contentType,
        },
        status: 200,
      };
    });
  }
}

export default LocalFilesystemStorageService;
