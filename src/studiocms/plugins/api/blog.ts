import type { PluginAPIRoute } from 'studiocms/plugins';
import { VERTEX_BLOG_PLUGIN_ID } from '../../constants.js';
import {
  getBoolean,
  getOptionalString,
  getString,
  noOpDelete,
  upsertPluginData,
} from './shared';

function extractMetadata(pluginFields: Record<string, FormDataEntryValue | null>) {
  return {
    category: getString(pluginFields, 'blog-category') || 'Uncategorized',
    authorName: getString(pluginFields, 'blog-author-name') || 'Vertex Studio',
    authorRole: getString(pluginFields, 'blog-author-role') || 'Contributor',
    authorImage: getOptionalString(pluginFields, 'blog-author-image'),
    authorBio: getOptionalString(pluginFields, 'blog-author-bio'),
    imageAlt: getString(pluginFields, 'blog-image-alt') || 'Blog cover image',
    featured: getBoolean(pluginFields, 'blog-featured'),
  };
}

async function persistMetadata(
  pageData: { id: string },
  pluginFields: Record<string, FormDataEntryValue | null>,
) {
  await upsertPluginData(VERTEX_BLOG_PLUGIN_ID, pageData.id, extractMetadata(pluginFields));

  return new Response(null, { status: 204 });
}

export const onCreate: PluginAPIRoute<'onCreate'> = async ({ pageData, pluginFields }) =>
  persistMetadata(pageData, pluginFields);

export const onEdit: PluginAPIRoute<'onEdit'> = async ({ pageData, pluginFields }) =>
  persistMetadata(pageData, pluginFields);

export const onDelete = noOpDelete;
