import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const root = process.cwd();

const patches = [
  {
    file: 'node_modules/studiocms/dist/utils/lang-helper.js',
    replacements: [
      {
        from: 'import { fileURLToPath } from "node:url";',
        to: 'import { fileURLToPath, pathToFileURL } from "node:url";',
      },
      {
        from: '      `${translationsDir}/${file}`',
        to: '      pathToFileURL(`${translationsDir}/${file}`).href',
      },
    ],
  },
  {
    file: 'node_modules/@withstudiocms/internal_helpers/dist/utils/pageTypeFilter.js',
    replacements: [
      {
        from: 'function rendererComponentFilter(comp, safePageType) {',
        to: 'import { pathToFileURL } from "node:url";\r\nconst toImportSpecifier = (value) => /^[A-Za-z]:[\\\\/]|^\\\\\\\\/.test(value) ? pathToFileURL(value).href : value;\r\nfunction rendererComponentFilter(comp, safePageType) {',
      },
      {
        from: "  return `export { default as ${safePageType} } from '${comp}';`;",
        to: "  return `export { default as ${safePageType} } from '${toImportSpecifier(comp)}';`;",
      },
    ],
  },
  {
    file: 'node_modules/studiocms/dist/plugins/analytics/index.js',
    replacements: [
      {
        from: 'const { resolve } = createPathResolver(import.meta.url);',
        to: 'const { resolveURL } = createPathResolver(import.meta.url);',
      },
      {
        from: "        injectScript(\"page\", `import '${resolve(\"./client-script.js\")}';`);",
        to: "        injectScript(\"page\", `import '${resolveURL(\"./client-script.js\").href}';`);",
      },
      {
        from: "                            export * from '${resolve(\"./assets/webVital.js\")}';",
        to: "                            export * from '${resolveURL(\"./assets/webVital.js\").href}';",
      },
      {
        from: '                corevitals: resolve("./assets/dashboard-grid-items/CoreVitals.astro")',
        to: '                corevitals: resolveURL("./assets/dashboard-grid-items/CoreVitals.astro").href',
      },
      {
        from: '              pageBodyComponent: resolve("./assets/pages/analytics/body.astro"),',
        to: '              pageBodyComponent: resolveURL("./assets/pages/analytics/body.astro").href,',
      },
    ],
  },
  {
    file: 'node_modules/studiocms/dist/handlers/setupDbStudio.js',
    replacements: [
      {
        from: 'const { resolve } = createPathResolver(import.meta.url);',
        to: 'const { resolveURL } = createPathResolver(import.meta.url);',
      },
      {
        from: '        "virtual:studiocms/db-studio/connection": `export { createConnectionFromConfig } from \'${resolve(`../toolbar/db-viewer/studio/virtual-connection/${dialect}.js`)}\';`',
        to: '        "virtual:studiocms/db-studio/connection": `export { createConnectionFromConfig } from \'${resolveURL(`../toolbar/db-viewer/studio/virtual-connection/${dialect}.js`).href}\';`',
      },
      {
        from: '      entrypoint: resolve("../toolbar/db-viewer/index.js"),',
        to: '      entrypoint: resolveURL("../toolbar/db-viewer/index.js").href,',
      },
    ],
  },
  {
    file: 'node_modules/studiocms/dist/handlers/storage-manager/no-op.js',
    replacements: [
      {
        from: 'const { resolve } = createPathResolver(import.meta.url);',
        to: 'const { resolveURL } = createPathResolver(import.meta.url);',
      },
      {
        from: '        managerPath: resolve("./core/no-op-storage-manager.js")',
        to: '        managerPath: resolveURL("./core/no-op-storage-manager.js").href',
      },
    ],
  },
  {
    file: 'node_modules/studiocms/dist/integrations/dynamic-sitemap/index.js',
    replacements: [
      {
        from: '  const { resolve } = createPathResolver(import.meta.url);',
        to: '  const { resolveURL } = createPathResolver(import.meta.url);',
      },
      {
        from: '          entrypoint: resolve("./sitemap-index.xml.js"),',
        to: '          entrypoint: resolveURL("./sitemap-index.xml.js").href,',
      },
    ],
  },
  {
    file: 'node_modules/studiocms/dist/virtuals/utils.js',
    replacements: [
      {
        from: 'import fs from "node:fs";',
        to: 'import fs from "node:fs";\r\nimport { pathToFileURL } from "node:url";',
      },
      {
        from: 'const buildLoggerVirtual = (verbose) => fs.readFileSync(resolve("./stubs/logger.stub.js"), "utf-8").replace(/\\$\\$verbose\\$\\$/g, verbose.toString());',
        to: 'const buildLoggerVirtual = (verbose) => fs.readFileSync(resolve("./stubs/logger.stub.js"), "utf-8").replace(/\\$\\$verbose\\$\\$/g, verbose.toString());\r\nconst toImportSpecifier = (value) => /^[A-Za-z]:[\\\\/]|^\\\\\\\\/.test(value) ? pathToFileURL(value).href : value;',
      },
      {
        from: '  const dynamicVirtual = (items) => items.map((item) => `export * from ${JSON.stringify(resolve2(item))};`).join("\\n");',
        to: '  const dynamicVirtual = (items) => items.map((item) => `export * from ${JSON.stringify(toImportSpecifier(resolve2(item)))};`).join("\\n");',
      },
      {
        from: '  const ambientScripts = (items) => items.map((item) => `import \'${resolve2(item)}\';`).join("\\n");',
        to: '  const ambientScripts = (items) => items.map((item) => `import \'${toImportSpecifier(resolve2(item))}\';`).join("\\n");',
      },
      {
        from: 'import { ${namedExport} } from ${JSON.stringify(resolve2(path))};',
        to: 'import { ${namedExport} } from ${JSON.stringify(toImportSpecifier(resolve2(path)))};',
      },
      {
        from: '  const astroComponentVirtual = (items) => Object.entries(items).map(([key, val]) => `export { default as ${key} } from ${JSON.stringify(resolve2(val))}`).join("\\n");',
        to: '  const astroComponentVirtual = (items) => Object.entries(items).map(([key, val]) => `export { default as ${key} } from ${JSON.stringify(toImportSpecifier(resolve2(val)))}`).join("\\n");',
      },
    ],
  },
  {
    file: 'node_modules/@withstudiocms/component-registry/dist/registry/handler.js',
    replacements: [
      {
        from: 'import { deepmerge, Effect, runEffect, Schema } from "@withstudiocms/effect";',
        to: 'import { pathToFileURL } from "node:url";\r\nimport { deepmerge, Effect, runEffect, Schema } from "@withstudiocms/effect";',
      },
      {
        from: 'const StringRecordSchema = Schema.Record({ key: Schema.String, value: Schema.String });',
        to: 'const StringRecordSchema = Schema.Record({ key: Schema.String, value: Schema.String });\r\nconst toImportSpecifier = (value) => /^[A-Za-z]:[\\\\/]|^\\\\\\\\/.test(value) ? pathToFileURL(value).href : value;',
      },
      {
        from: "          components.push(`export { default as ${safeKeyName} } from '${resolvedPath}';`);",
        to: "          components.push(`export { default as ${safeKeyName} } from '${toImportSpecifier(resolvedPath)}';`);",
      },
      {
        from: "          [RuntimeInternalId]: `export * from '${virtualRuntimeImport}';`,",
        to: "          [RuntimeInternalId]: `export * from '${toImportSpecifier(virtualRuntimeImport)}';`,",
      },
    ],
  },
  {
    file: 'node_modules/studiocms/dist/handlers/pluginHandler.js',
    replacements: [
      {
        from: 'import { Cause, deepmerge, Effect, runEffect } from "@withstudiocms/effect";',
        to: 'import { pathToFileURL } from "node:url";\r\nimport { Cause, deepmerge, Effect, runEffect } from "@withstudiocms/effect";',
      },
      {
        from: 'const { resolve } = createPathResolver(import.meta.url);',
        to: 'const { resolve, resolveURL } = createPathResolver(import.meta.url);\r\nconst toImportSpecifier = (value) => typeof value === "string" && /^[A-Za-z]:[\\\\/]|^\\\\\\\\/.test(value) ? pathToFileURL(value).href : value;',
      },
      {
        from: '                totals: resolve("./plugin-components/Totals.astro")',
        to: '                totals: resolveURL("./plugin-components/Totals.astro").href',
      },
      {
        from: '                recentlyupdatedpages: resolve("./plugin-components/Recently-updated-pages.astro")',
        to: '                recentlyupdatedpages: resolveURL("./plugin-components/Recently-updated-pages.astro").href',
      },
      {
        from: '                recentlysignedupusers: resolve("./plugin-components/Recently-signed-up.astro")',
        to: '                recentlysignedupusers: resolveURL("./plugin-components/Recently-signed-up.astro").href',
      },
      {
        from: '                recentlycreatedpages: resolve("./plugin-components/Recently-created-pages.astro")',
        to: '                recentlycreatedpages: resolveURL("./plugin-components/Recently-created-pages.astro").href',
      },
      {
        from: "      const endpoints = `export { initSession as ${safeName}_initSession, initCallback as ${safeName}_initCallback } from '${endpointPath}';`;",
        to: "      const endpoints = `export { initSession as ${safeName}_initSession, initCallback as ${safeName}_initCallback } from '${toImportSpecifier(endpointPath)}';`;",
      },
      {
        from: '    const remapAugmentComps = (components) => Object.entries(components).map(([key, value]) => `export { default as ${key} } from \'${value}\';`).join("\\n");',
        to: '    const remapAugmentComps = (components) => Object.entries(components).map(([key, value]) => `export { default as ${key} } from \'${toImportSpecifier(value)}\';`).join("\\n");',
      },
      {
        from: "						export { default } from '${finalStorageManagerModulePath}';",
        to: "						export { default } from '${toImportSpecifier(finalStorageManagerModulePath)}';",
      },
      {
        from: "											export { onSave as ${convertToSafeString(safeData.identifier)}_onSave } from '${endpoint}';",
        to: "											export { onSave as ${convertToSafeString(safeData.identifier)}_onSave } from '${toImportSpecifier(endpoint)}';",
      },
      {
        from: "											export { onCreate as ${convertToSafeString(identifier)}_onCreate } from '${apiEndpoint}';",
        to: "											export { onCreate as ${convertToSafeString(identifier)}_onCreate } from '${toImportSpecifier(apiEndpoint)}';",
      },
      {
        from: "											export { onEdit as ${convertToSafeString(identifier)}_onEdit } from '${apiEndpoint}';",
        to: "											export { onEdit as ${convertToSafeString(identifier)}_onEdit } from '${toImportSpecifier(apiEndpoint)}';",
      },
      {
        from: "											export { onDelete as ${convertToSafeString(identifier)}_onDelete } from '${apiEndpoint}';",
        to: "											export { onDelete as ${convertToSafeString(identifier)}_onDelete } from '${toImportSpecifier(apiEndpoint)}';",
      },
      {
        from: "                `export { default as ${convertToSafeString(imageService.identifier)} } from '${imageService.servicePath}';`",
        to: "                `export { default as ${convertToSafeString(imageService.identifier)} } from '${toImportSpecifier(imageService.servicePath)}';`",
      },
      {
        from: "						import { convertToSafeString } from '${resolve(\"../utils/safeString.js\")}';",
        to: "						import { convertToSafeString } from '${resolveURL(\"../utils/safeString.js\").href}';",
      },
      {
        from: "              ([key, value]) => `export { default as ${key} } from '${value}';`",
        to: "              ([key, value]) => `export { default as ${key} } from '${toImportSpecifier(value)}';`",
      },
      {
        from: "              ([key, value]) => `export { default as ${convertToSafeString(item.title + key)} } from '${value}';`",
        to: "              ([key, value]) => `export { default as ${convertToSafeString(item.title + key)} } from '${toImportSpecifier(value)}';`",
      },
      {
        from: "          content: dashboardAugmentScripts.map((script) => `import '${script}';`).join(\"\\n\")",
        to: "          content: dashboardAugmentScripts.map((script) => `import '${toImportSpecifier(script)}';`).join(\"\\n\")",
      },
    ],
  },
];

let changedFiles = 0;

for (const patch of patches) {
  const file = path.join(root, patch.file);
  let source;

  try {
    source = readFileSync(file, 'utf8');
  } catch {
    continue;
  }

  let next = source;

  for (const replacement of patch.replacements) {
    if (next.includes(replacement.to)) {
      continue;
    }

    if (!next.includes(replacement.from)) {
      continue;
    }

    next = next.replace(replacement.from, replacement.to);
  }

  if (next !== source) {
    next = next
      .replace(
        /(import \{ pathToFileURL \} from "node:url";\r?\n)\1+/g,
        '$1',
      )
      .replace(
        /(const toImportSpecifier = \(value\) => \^\[A-Za-z\]:\[\\\\\/\]\|\^\\\\\\\\\.test\(value\) \? pathToFileURL\(value\)\.href : value;\r?\n)\1+/g,
        '$1',
      )
      .replace(
        /(const toImportSpecifier = \(value\) => typeof value === "string" && \^\[A-Za-z\]:\[\\\\\/\]\|\^\\\\\\\\\.test\(value\) \? pathToFileURL\(value\)\.href : value;\r?\n)\1+/g,
        '$1',
      );
    writeFileSync(file, next, 'utf8');
    changedFiles += 1;
  }
}

if (changedFiles > 0) {
  console.log(`Patched StudioCMS Windows import handling in ${changedFiles} files.`);
}
