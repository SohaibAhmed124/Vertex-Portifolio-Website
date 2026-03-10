import { defineStudioCMSConfig } from 'studiocms/config';
import mdPlugin from '@studiocms/md';
import vertexContentPlugin from './src/studiocms/plugins/vertex-content.mjs';
import localFilesystemStorageManager from './src/studiocms/storage/local-filesystem.plugin.mjs';

export default defineStudioCMSConfig({
  dbStartPage: false,
  db: {
    dialect: 'libsql',
  },
  storageManager: localFilesystemStorageManager(),
  plugins: [mdPlugin(), vertexContentPlugin()],
  features: {
    authConfig: {
      enabled: true,
      providers: {
        usernameAndPassword: true,
        usernameAndPasswordConfig: {
          allowUserRegistration: true,
        },
      },
    },
    developerConfig: {
      demoMode: false,
    },
  },
});
