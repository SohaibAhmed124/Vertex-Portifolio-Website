import { SDKCoreJs, runSDK } from 'studiocms:sdk';
import type { PluginAPIRoute } from 'studiocms/plugins';

export type PluginFieldRecord = Record<string, FormDataEntryValue | null>;

export function getString(fields: PluginFieldRecord, key: string) {
  const raw = fields[key];
  return typeof raw === 'string' ? raw.trim() : '';
}

export function getOptionalString(fields: PluginFieldRecord, key: string) {
  const value = getString(fields, key);
  return value.length > 0 ? value : undefined;
}

export function getBoolean(fields: PluginFieldRecord, key: string) {
  const value = getString(fields, key).toLowerCase();
  return value === 'true' || value === 'on' || value === 'yes';
}

export function splitList(value?: string) {
  if (!value) return [];

  return value
    .split(/\r?\n|,/)
    .map((item) => item.trim())
    .filter(Boolean);
}

export async function upsertPluginData(pluginId: string, entryId: string, data: object) {
  const id = `${pluginId}-${entryId}`;

  return runSDK(
    SDKCoreJs.dbService.effectDb(async (db) => {
      const existing = await db
        .selectFrom('StudioCMSPluginData')
        .select('id')
        .where('id', '=', id)
        .executeTakeFirst();

      if (existing) {
        await db
          .updateTable('StudioCMSPluginData')
          .set({ data: JSON.stringify(data) })
          .where('id', '=', id)
          .executeTakeFirst();
        return existing.id;
      }

      await db
        .insertInto('StudioCMSPluginData')
        .values({ id, data: JSON.stringify(data) })
        .executeTakeFirst();

      return id;
    }),
  );
}

export const noOpDelete: PluginAPIRoute<'onDelete'> = async () =>
  new Response(null, { status: 204 });
