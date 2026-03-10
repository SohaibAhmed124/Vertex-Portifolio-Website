import type { PluginAPIRoute } from 'studiocms/plugins';
import { VERTEX_CASE_STUDY_PLUGIN_ID } from '../../constants.js';
import {
  getBoolean,
  getOptionalString,
  getString,
  noOpDelete,
  splitList,
  upsertPluginData,
} from './shared';

function getSolutionItems(pluginFields: Record<string, FormDataEntryValue | null>) {
  return [1, 2, 3]
    .map((index) => ({
      title: getString(pluginFields, `case-study-solution-${index}-title`),
      icon: getString(pluginFields, `case-study-solution-${index}-icon`),
      desc: getString(pluginFields, `case-study-solution-${index}-desc`),
    }))
    .filter((item) => item.title || item.icon || item.desc);
}

function getResults(pluginFields: Record<string, FormDataEntryValue | null>) {
  return [1, 2, 3]
    .map((index) => ({
      num: getString(pluginFields, `case-study-result-${index}-num`),
      desc: getString(pluginFields, `case-study-result-${index}-desc`),
    }))
    .filter((item) => item.num || item.desc);
}

function extractMetadata(pluginFields: Record<string, FormDataEntryValue | null>) {
  return {
    client: getString(pluginFields, 'case-study-client') || 'Client',
    tagline: getString(pluginFields, 'case-study-tagline'),
    industry: getString(pluginFields, 'case-study-industry'),
    timeline: getString(pluginFields, 'case-study-timeline'),
    services: splitList(getString(pluginFields, 'case-study-services')),
    imageAlt: getString(pluginFields, 'case-study-image-alt') || 'Case study cover image',
    featured: getBoolean(pluginFields, 'case-study-featured'),
    overviewServices: getOptionalString(pluginFields, 'case-study-overview-services'),
    challenge: getOptionalString(pluginFields, 'case-study-challenge'),
    challengePoints: splitList(getString(pluginFields, 'case-study-challenge-points')),
    solution: getOptionalString(pluginFields, 'case-study-solution'),
    solutionItems: getSolutionItems(pluginFields),
    results: getResults(pluginFields),
    nextSlug: getOptionalString(pluginFields, 'case-study-next-slug'),
  };
}

async function persistMetadata(
  pageData: { id: string },
  pluginFields: Record<string, FormDataEntryValue | null>,
) {
  await upsertPluginData(VERTEX_CASE_STUDY_PLUGIN_ID, pageData.id, extractMetadata(pluginFields));

  return new Response(null, { status: 204 });
}

export const onCreate: PluginAPIRoute<'onCreate'> = async ({ pageData, pluginFields }) =>
  persistMetadata(pageData, pluginFields);

export const onEdit: PluginAPIRoute<'onEdit'> = async ({ pageData, pluginFields }) =>
  persistMetadata(pageData, pluginFields);

export const onDelete = noOpDelete;
