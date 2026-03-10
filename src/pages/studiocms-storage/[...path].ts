import fs from 'node:fs/promises';
import path from 'node:path';

const DEFAULT_STORAGE_DIR = '.studiocms-storage';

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

function normalizeRequestPath(value) {
  const raw = Array.isArray(value) ? value.join('/') : value ?? '';
  const normalized = raw.replace(/\\/g, '/').replace(/^\/+/, '');
  const segments = normalized.split('/').filter(Boolean);

  if (segments.length === 0 || segments.some((segment) => segment === '.' || segment === '..')) {
    return null;
  }

  return segments;
}

function getMimeType(filePath) {
  return MIME_TYPES[path.extname(filePath).toLowerCase()] || 'application/octet-stream';
}

export async function GET({ params }) {
  const segments = normalizeRequestPath(params.path);
  if (!segments) {
    return new Response('Not found', { status: 404 });
  }

  const storageRoot = getStorageRoot();
  const filePath = path.resolve(storageRoot, ...segments);

  if (path.relative(storageRoot, filePath).startsWith('..')) {
    return new Response('Not found', { status: 404 });
  }

  try {
    const data = await fs.readFile(filePath);
    return new Response(data, {
      status: 200,
      headers: {
        'Content-Type': getMimeType(filePath),
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    });
  } catch {
    return new Response('Not found', { status: 404 });
  }
}
