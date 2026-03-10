import 'dotenv/config';
import { blogPosts as staticBlogPosts } from '../../data/blog';
import { caseStudies as staticCaseStudies } from '../../data/case-studies';
import { DEFAULT_AUTHOR_IMAGES, buildAuthorBio } from './defaults';
import type { BlogPost, CaseStudy } from './types';
import { SDKCoreJs, runSDK } from 'studiocms:sdk';
import type { CombinedPageData } from 'studiocms:sdk/types';
import {
  VERTEX_BLOG_PAGE_TYPE,
  VERTEX_BLOG_PLUGIN_ID,
  VERTEX_CASE_STUDY_PAGE_TYPE,
  VERTEX_CASE_STUDY_PLUGIN_ID,
} from '../../studiocms/constants.js';

type BlogMetadata = {
  category?: string;
  authorName?: string;
  authorRole?: string;
  authorImage?: string;
  authorBio?: string;
  imageAlt?: string;
  featured?: boolean;
};

type CaseStudyMetadata = {
  client?: string;
  tagline?: string;
  industry?: string;
  timeline?: string;
  services?: string[];
  imageAlt?: string;
  featured?: boolean;
  overviewServices?: string;
  challenge?: string;
  challengePoints?: string[];
  solution?: string;
  solutionItems?: { icon: string; title: string; desc: string }[];
  results?: { num: string; desc: string }[];
  nextSlug?: string;
};

type PluginDataEntry<T> = {
  id: string;
  data: T;
};

function logCMSReadError(scope: string, error: unknown) {
  if (!import.meta.env.DEV) return;

  console.error(`[StudioCMS] ${scope} failed`, error);
}

function logCMSDebug(scope: string, payload: unknown) {
  if (!import.meta.env.DEV) return;

  console.log(`[StudioCMS] ${scope}`, payload);
}

function formatDate(input: string | Date) {
  const date = input instanceof Date ? input : new Date(input);

  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

function toIsoDate(input: string | Date) {
  const date = input instanceof Date ? input : new Date(input);
  return Number.isNaN(date.getTime()) ? new Date().toISOString() : date.toISOString();
}

function calculateReadTime(markdown: string) {
  const words = markdown.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 200));
  return `${minutes} min read`;
}

function parsePluginEntryId(entryId: string, pluginId: string) {
  return entryId.startsWith(`${pluginId}-`) ? entryId.slice(pluginId.length + 1) : entryId;
}

function getFallbackBlog(slug: string) {
  return staticBlogPosts.find((post) => post.slug === slug);
}

function getFallbackCaseStudy(slug: string) {
  return staticCaseStudies.find((study) => study.slug === slug);
}

function mapBlogPage(page: CombinedPageData, metadata?: BlogMetadata): BlogPost {
  const fallback = getFallbackBlog(page.slug);
  const author = metadata?.authorName || fallback?.author || page.authorData?.name || 'Vertex Studio';
  const authorRole = metadata?.authorRole || fallback?.authorRole || 'Contributor';
  const imageSrc = page.heroImage || fallback?.image.src || '';
  const imageAlt = metadata?.imageAlt || fallback?.image.alt || page.title;
  const content = page.defaultContent?.content || '';

  return {
    slug: page.slug,
    title: page.title,
    excerpt: page.description || fallback?.excerpt || '',
    category: metadata?.category || fallback?.category || 'Uncategorized',
    author,
    authorRole,
    authorImage: metadata?.authorImage || DEFAULT_AUTHOR_IMAGES[author],
    authorBio: metadata?.authorBio || buildAuthorBio(author, authorRole),
    date: formatDate(page.publishedAt),
    sortDate: toIsoDate(page.publishedAt),
    readTime: calculateReadTime(content),
    image: {
      src: imageSrc,
      alt: imageAlt,
    },
    featured: metadata?.featured ?? fallback?.featured ?? false,
    content: fallback?.content,
    pageData: page,
  };
}

function mapCaseStudyPage(page: CombinedPageData, metadata?: CaseStudyMetadata): CaseStudy {
  const fallback = getFallbackCaseStudy(page.slug);
  const services = metadata?.services?.length ? metadata.services : fallback?.services || [];
  const nextSlug = metadata?.nextSlug || fallback?.nextSlug;

  return {
    slug: page.slug,
    client: metadata?.client || fallback?.client || page.title,
    title: page.title,
    tagline: metadata?.tagline || fallback?.tagline || page.description,
    excerpt: page.description || fallback?.excerpt || '',
    industry: metadata?.industry || fallback?.industry || 'Case Study',
    services,
    timeline: metadata?.timeline || fallback?.timeline || 'TBD',
    image: {
      src: page.heroImage || fallback?.image.src || '',
      alt: metadata?.imageAlt || fallback?.image.alt || page.title,
    },
    featured: metadata?.featured ?? fallback?.featured ?? false,
    stats: fallback?.stats || [],
    overview: [
      { label: 'Client', value: metadata?.client || fallback?.client || page.title },
      { label: 'Industry', value: metadata?.industry || fallback?.industry || 'Case Study' },
      { label: 'Timeline', value: metadata?.timeline || fallback?.timeline || 'TBD' },
      {
        label: 'Services',
        value:
          metadata?.overviewServices ||
          services.join(', ') ||
          fallback?.overview?.find((item) => item.label === 'Services')?.value ||
          'Strategy',
      },
    ],
    challenge: metadata?.challenge || fallback?.challenge,
    challengePoints: metadata?.challengePoints?.length
      ? metadata.challengePoints
      : fallback?.challengePoints,
    solution: metadata?.solution || fallback?.solution,
    solutionItems: metadata?.solutionItems?.length
      ? metadata.solutionItems
      : fallback?.solutionItems,
    results: metadata?.results?.length ? metadata.results : fallback?.results,
    nextSlug,
    nextTitle: fallback?.nextTitle,
    sortDate: toIsoDate(page.publishedAt),
    pageData: page,
  };
}

function mergeBySlug<T extends { slug: string; sortDate?: string }>(staticEntries: T[], cmsEntries: T[]) {
  const entries = new Map(staticEntries.map((entry) => [entry.slug, entry]));

  for (const entry of cmsEntries) {
    entries.set(entry.slug, entry);
  }

  return Array.from(entries.values()).sort(
    (a, b) => new Date(b.sortDate ?? 0).getTime() - new Date(a.sortDate ?? 0).getTime(),
  );
}

function normalizeArrayPayload<T>(value: unknown): T[] {
  if (Array.isArray(value)) {
    return value;
  }

  if (value && typeof value === 'object') {
    const record = value as Record<string, unknown>;

    if (Array.isArray(record.data)) {
      return record.data as T[];
    }

    if (Array.isArray(record.items)) {
      return record.items as T[];
    }

    if (Array.isArray(record.pages)) {
      return record.pages as T[];
    }

    if (record.data && typeof record.data === 'object') {
      const nested = record.data as Record<string, unknown>;

      if (Array.isArray(nested.items)) {
        return nested.items as T[];
      }

      if (Array.isArray(nested.pages)) {
        return nested.pages as T[];
      }
    }
  }

  return [];
}

async function getPagesByPackage(packageId: string) {
  const pages = normalizeArrayPayload<CombinedPageData>(await runSDK(SDKCoreJs.GET.pages()));
  return pages.filter((page) => page.package === packageId);
}

async function getBlogMetadataMap() {
  const entries = normalizeArrayPayload<PluginDataEntry<BlogMetadata>>(await runSDK(
    SDKCoreJs.PLUGINS.usePluginData<BlogMetadata>(VERTEX_BLOG_PLUGIN_ID).getEntries(),
  ));

  return new Map(
    entries.map((entry) => [parsePluginEntryId(entry.id, VERTEX_BLOG_PLUGIN_ID), entry.data]),
  );
}

async function getCaseStudyMetadataMap() {
  const entries = normalizeArrayPayload<PluginDataEntry<CaseStudyMetadata>>(await runSDK(
    SDKCoreJs.PLUGINS.usePluginData<CaseStudyMetadata>(VERTEX_CASE_STUDY_PLUGIN_ID).getEntries(),
  ));

  return new Map(
    entries.map((entry) => [parsePluginEntryId(entry.id, VERTEX_CASE_STUDY_PLUGIN_ID), entry.data]),
  );
}

export async function getBlogPosts() {
  const [pages, metadataMap] = await Promise.all([
    getPagesByPackage(VERTEX_BLOG_PAGE_TYPE).catch((error) => {
        logCMSReadError(`Loading pages for "${VERTEX_BLOG_PAGE_TYPE}"`, error);
        return [] as CombinedPageData[];
      }),
    getBlogMetadataMap().catch((error) => {
      logCMSReadError(`Loading plugin data for "${VERTEX_BLOG_PLUGIN_ID}"`, error);
      return new Map<string, BlogMetadata>();
    }),
  ]);

  const cmsPosts = pages.map((page) => mapBlogPage(page, metadataMap.get(page.id)));
  const staticPosts = staticBlogPosts.map((post) => ({
    ...post,
    authorImage: DEFAULT_AUTHOR_IMAGES[post.author],
    authorBio: buildAuthorBio(post.author, post.authorRole),
    sortDate: toIsoDate(post.date),
  }));

  return mergeBySlug(staticPosts, cmsPosts);
}

export async function getBlogListingData() {
  const posts = await getBlogPosts();
  const featured = posts.find((post) => post.featured) ?? posts[0];
  const rest = featured ? posts.filter((post) => post.slug !== featured.slug) : posts;
  const categories = ['All', ...new Set(posts.map((post) => post.category))];

  return { featured, rest, categories };
}

export async function getBlogPostBySlug(slug: string) {
  const posts = await getBlogPosts();
  return posts.find((post) => post.slug === slug);
}

export async function getRelatedBlogPosts(slug: string, category?: string) {
  const posts = await getBlogPosts();
  return posts
    .filter((post) => post.slug !== slug)
    .sort((a, b) => Number(b.category === category) - Number(a.category === category))
    .slice(0, 3);
}

export async function getCaseStudies() {
  const [pages, metadataMap] = await Promise.all([
    getPagesByPackage(VERTEX_CASE_STUDY_PAGE_TYPE).catch((error) => {
      logCMSReadError(`Loading pages for "${VERTEX_CASE_STUDY_PAGE_TYPE}"`, error);
      return [] as CombinedPageData[];
    }),
    getCaseStudyMetadataMap().catch((error) => {
      logCMSReadError(`Loading plugin data for "${VERTEX_CASE_STUDY_PLUGIN_ID}"`, error);
      return new Map<string, CaseStudyMetadata>();
    }),
  ]);

  logCMSDebug(
    `Resolved pages for "${VERTEX_CASE_STUDY_PAGE_TYPE}"`,
    pages.map((page) => ({
      id: page.id,
      slug: page.slug,
      title: page.title,
      package: page.package,
    })),
  );

  const cmsStudies = pages.map((page) => mapCaseStudyPage(page, metadataMap.get(page.id)));
  const staticStudies = staticCaseStudies.map((study) => ({
    ...study,
    sortDate: new Date().toISOString(),
  }));

  return mergeBySlug(staticStudies, cmsStudies);
}

export async function getCaseStudyListingData() {
  const studies = await getCaseStudies();
  const featured = studies.find((study) => study.featured) ?? studies[0];
  const rest = featured ? studies.filter((study) => study.slug !== featured.slug) : studies;
  const filters = ['All Projects', ...new Set(studies.flatMap((study) => study.services))];

  return { featured, rest, filters };
}

export async function getCaseStudyBySlug(slug: string) {
  const studies = await getCaseStudies();
  logCMSDebug(
    `Lookup case study "${slug}"`,
    studies.map((study) => study.slug),
  );
  return studies.find((study) => study.slug === slug);
}

export async function getNextCaseStudy(slug: string, nextSlug?: string) {
  const studies = await getCaseStudies();

  if (nextSlug) {
    const manualNext = studies.find((study) => study.slug === nextSlug);
    if (manualNext) return manualNext;
  }

  const currentIndex = studies.findIndex((study) => study.slug === slug);

  if (currentIndex === -1 || studies.length < 2) {
    return undefined;
  }

  return studies[(currentIndex + 1) % studies.length];
}
