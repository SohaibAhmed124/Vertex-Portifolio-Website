import 'dotenv/config';
import crypto from 'node:crypto';
import { Effect, runEffect } from '@withstudiocms/effect';
import { makeStudioCMSSDKCoreLive } from '@withstudiocms/sdk';
import { getDbClient } from 'studiocms/db';
import { blogPosts } from '../src/data/blog.ts';
import { caseStudies } from '../src/data/case-studies.ts';
import { DEFAULT_AUTHOR_IMAGES, buildAuthorBio } from '../src/lib/cms/defaults.ts';
import {
  VERTEX_BLOG_PAGE_TYPE,
  VERTEX_BLOG_PLUGIN_ID,
  VERTEX_CASE_STUDY_PAGE_TYPE,
  VERTEX_CASE_STUDY_PLUGIN_ID,
} from '../src/studiocms/constants.js';

const sdk = await runEffect(
  getDbClient('libsql').pipe(
    Effect.flatMap((db) =>
      makeStudioCMSSDKCoreLive({
        db,
        defaults: {
          GhostUserDefaults: {
            id: '_StudioCMS_Ghost_User_',
            name: 'Ghost (deleted user)',
            username: 'studiocms_ghost_user',
            avatar: 'https://cdn.studiocms.dev/default_avatar.png',
          },
          NotificationSettingsDefaults: {
            emailVerification: false,
            oAuthBypassVerification: false,
            requireEditorVerification: false,
            requireAdminVerification: false,
          },
        },
        cache: {
          store: new Map(),
          tagIndex: new Map(),
        },
        storageManagerResolver: async (identifier) => identifier,
      }),
    ),
  ),
);

await runEffect(sdk.INIT.ghostUser());

const siteConfig = await runEffect(sdk.GET.siteConfig());
if (!siteConfig) {
  await runEffect(
    sdk.INIT.siteConfig({
      title: 'Vertex Studio',
      description:
        'A premium agency portfolio with StudioCMS-managed blog posts and case studies.',
      enableDiffs: false,
      diffPerPage: 10,
      enableMailer: false,
      gridItems: [],
    }),
  );
}

async function upsertPluginData(pluginId, entryId, data) {
  const id = `${pluginId}-${entryId}`;
  await runEffect(
    sdk.dbService.effectDb(async (db) => {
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
        return;
      }

      await db
        .insertInto('StudioCMSPluginData')
        .values({ id, data: JSON.stringify(data) })
        .executeTakeFirst();
    }),
  );
}

async function ensurePage(pageType, pageRecord, metadata) {
  const existing = await runEffect(sdk.GET.page.bySlug(pageRecord.slug));

  if (existing) {
    await runEffect(
      sdk.UPDATE.page.byId(existing.id, {
        pageData: {
          ...existing,
          title: pageRecord.title,
          slug: pageRecord.slug,
          description: pageRecord.description,
          package: pageType,
          heroImage: pageRecord.heroImage,
          draft: false,
          showOnNav: false,
          showAuthor: false,
          showContributors: false,
          categories: JSON.stringify([]),
          tags: JSON.stringify([]),
          contributorIds: JSON.stringify([]),
          augments: JSON.stringify([]),
          contentLang: 'default',
          authorId: existing.authorId || '_StudioCMS_Ghost_User_',
          updatedAt: new Date().toISOString(),
          publishedAt: pageRecord.publishedAt,
        },
        pageContent: {
          id: existing.defaultContent?.id ?? crypto.randomUUID(),
          contentId: existing.id,
          contentLang: 'default',
          content: pageRecord.content,
        },
      }),
    );

    await upsertPluginData(metadata.pluginId, existing.id, metadata.data);
    return existing.id;
  }

  const created = await runEffect(
    sdk.POST.page({
      pageData: {
        id: crypto.randomUUID(),
        updatedAt: new Date().toISOString(),
        description: pageRecord.description,
        package: pageType,
        title: pageRecord.title,
        showOnNav: false,
        publishedAt: pageRecord.publishedAt,
        slug: pageRecord.slug,
        contentLang: 'default',
        categories: JSON.stringify([]),
        tags: JSON.stringify([]),
        authorId: '_StudioCMS_Ghost_User_',
        contributorIds: JSON.stringify([]),
        showAuthor: false,
        showContributors: false,
        draft: false,
        augments: JSON.stringify([]),
        heroImage: pageRecord.heroImage,
      },
      pageContent: {
        contentLang: 'default',
        content: pageRecord.content,
      },
    }),
  );

  await upsertPluginData(metadata.pluginId, created.id, metadata.data);
  return created.id;
}

for (const post of blogPosts) {
  const content = post.content?.length
    ? post.content.map((section) => `## ${section.heading}\n\n${section.body}`).join('\n\n')
    : `${post.excerpt}\n`;

  await ensurePage(
    VERTEX_BLOG_PAGE_TYPE,
    {
      slug: post.slug,
      title: post.title,
      description: post.excerpt,
      heroImage: post.image.src,
      publishedAt: new Date(post.date).toISOString(),
      content,
    },
    {
      pluginId: VERTEX_BLOG_PLUGIN_ID,
      data: {
        category: post.category,
        authorName: post.author,
        authorRole: post.authorRole,
        authorImage: DEFAULT_AUTHOR_IMAGES[post.author],
        authorBio: buildAuthorBio(post.author, post.authorRole),
        imageAlt: post.image.alt,
        featured: Boolean(post.featured),
      },
    },
  );
}

for (const study of caseStudies) {
  const content = [
    '## Project Overview',
    study.excerpt,
    study.challenge ? `## Challenge\n\n${study.challenge}` : '',
    study.solution ? `## Solution\n\n${study.solution}` : '',
  ]
    .filter(Boolean)
    .join('\n\n');

  await ensurePage(
    VERTEX_CASE_STUDY_PAGE_TYPE,
    {
      slug: study.slug,
      title: study.title,
      description: study.excerpt,
      heroImage: study.image.src,
      publishedAt: new Date().toISOString(),
      content,
    },
    {
      pluginId: VERTEX_CASE_STUDY_PLUGIN_ID,
      data: {
        client: study.client,
        tagline: study.tagline,
        industry: study.industry,
        timeline: study.timeline,
        services: study.services,
        imageAlt: study.image.alt,
        featured: Boolean(study.featured),
        overviewServices:
          study.overview?.find((item) => item.label === 'Services')?.value ??
          study.services.join(', '),
        challenge: study.challenge,
        challengePoints: study.challengePoints ?? [],
        solution: study.solution,
        solutionItems: study.solutionItems ?? [],
        results: study.results ?? [],
        nextSlug: study.nextSlug,
      },
    },
  );
}

console.log('StudioCMS seed complete.');
