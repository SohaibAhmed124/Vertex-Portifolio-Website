import path from 'node:path';
import { defineStorageManager } from 'studiocms/plugins';

export default function localFilesystemStorageManager() {
  return defineStorageManager({
    identifier: 'vertex-local-filesystem-storage',
    name: 'Vertex Local Filesystem Storage',
    studiocmsMinimumVersion: '0.3.0',
    hooks: {
      'studiocms:storage-manager': ({ setStorageManager }) => {
        setStorageManager({
          managerPath: path.resolve(
            process.cwd(),
            'src',
            'studiocms',
            'storage',
            'local-filesystem.manager.mjs'
          ),
        });
      },
    },
  });
}
