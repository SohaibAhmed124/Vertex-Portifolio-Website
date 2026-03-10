# StudioCMS Architecture Update

## Objective

Integrate StudioCMS into `vertex-portfolio` so these sections are CMS-managed and editable from a dashboard:

- `/blog`
- `/blog/[slug]`
- `/case-studies`
- `/case-studies/[slug]`

The implementation goal was to preserve the existing Astro frontend and route structure while replacing hardcoded content with CMS-backed content.

## Current Status

Execution of the approved V1 architecture is complete for the local libSQL phase.

Implemented:

- StudioCMS is installed and configured
- Astro now runs in SSR mode with the Node adapter
- Blog and case studies are backed by StudioCMS page types
- Existing blog and case-study routes now read from a CMS data layer
- Existing static content was seeded into StudioCMS
- Dev and preview runtime issues discovered after build verification were fixed
- The site builds successfully

Still pending:

- move the database from local libSQL to PostgreSQL
- optionally remove the static fallback data after PostgreSQL migration and final verification

## Final Implemented Architecture

### 1. Runtime and Hosting Layer

The project was moved from static output to SSR.

Implemented changes:

- `astro.config.mjs` now uses `@astrojs/node`
- `output: 'server'` is enabled
- `site` is set to `http://localhost:4321`
- StudioCMS integration is registered

Result:

- the public site remains Astro-based
- StudioCMS dashboard and API routes are available
- public blog and case-study pages can fetch content dynamically

### 2. CMS Core

Implemented:

- `studiocms`
- `@studiocms/md`
- `@astrojs/node`
- local libSQL driver dependencies
- `studiocms.config.mjs`
- `.env.example`
- local `.env` for libSQL

Current CMS config choices:

- database: `libsql`
- auth: username/password enabled
- registration: allowed
- DB viewer token env: explicitly set for local libSQL compatibility
- media: external image URLs
- rendering: custom blog and case-study page types

### 3. Content Modeling

Two custom StudioCMS page types were created:

- `vertex-portfolio/blog-post`
- `vertex-portfolio/case-study`

#### Blog Page Type

Implemented fields:

- category
- author name
- author role
- author image URL
- author bio
- image alt text
- featured flag
- markdown body content

#### Case Study Page Type

Implemented fields:

- client
- tagline
- industry
- timeline
- services
- image alt text
- featured flag
- overview services label
- challenge narrative
- challenge points
- solution narrative
- solution items
- result items
- next case-study slug
- markdown body content for additional narrative

This matches the approved V1 approach: fixed structured fields plus markdown where useful.

### 4. CMS Data Layer

A CMS access layer was added under `src/lib/cms/`.

Implemented responsibilities:

- fetch blog posts
- fetch blog listing data
- fetch blog post by slug
- fetch related blog posts
- fetch case studies
- fetch case-study listing data
- fetch case study by slug
- fetch next case study

Important behavior:

- StudioCMS content is the primary source
- existing static arrays remain as fallback data
- CMS entries override static entries by slug

This kept frontend migration low-risk while allowing existing content to continue working during rollout.

### 5. Frontend Routing

The existing public routes were preserved:

- `/blog`
- `/blog/[slug]`
- `/case-studies`
- `/case-studies/[slug]`
- `/`

Implemented route behavior:

- blog listing now loads CMS-backed entries
- blog detail route is dynamic and SSR-backed
- case-study listing now loads CMS-backed entries
- case-study detail route is dynamic and SSR-backed
- homepage featured case studies now read from CMS-backed data

### 6. Rendering Strategy

Implemented:

- blog bodies use StudioCMS markdown rendering
- case studies can render optional markdown body content
- existing cards and page layouts were preserved
- CMS fields are normalized into shapes expected by the existing components

## Files Added or Changed

### Added

- `studiocms.config.mjs`
- `.env.example`
- `scripts/seed-studiocms.mjs`
- `scripts/patch-studiocms-windows.mjs`
- `src/lib/cms/defaults.ts`
- `src/lib/cms/types.ts`
- `src/lib/cms/content.ts`
- `src/studiocms/constants.js`
- `src/studiocms/editors/markdown-editor.astro`
- `src/studiocms/renderers/markdown-renderer.js`
- `src/studiocms/plugins/vertex-content.mjs`
- `src/studiocms/plugins/api/shared.ts`
- `src/studiocms/plugins/api/blog.ts`
- `src/studiocms/plugins/api/case-study.ts`

### Modified

- `astro.config.mjs`
- `package.json`
- `src/pages/index.astro`
- `src/pages/blog/index.astro`
- `src/pages/blog/[slug].astro`
- `src/pages/case-studies/index.astro`
- `src/pages/case-studies/[slug].astro`
- `src/components/BlogCard.astro`
- `src/components/CaseCard.astro`
- `src/styles/global.css`

## Data Migration Strategy Implemented

The existing hardcoded content in:

- `src/data/blog.ts`
- `src/data/case-studies.ts`

was used as the seed source for StudioCMS.

Implemented behavior:

- StudioCMS database migrations were run
- a custom seed script created CMS pages from the existing data
- associated plugin metadata for blog posts and case studies was inserted into StudioCMS tables

This means the CMS starts with the existing content instead of an empty dashboard.

## Problems Encountered and Fixes Applied

## 1. StudioCMS Windows ESM Path Failures

### Problem

`studiocms@0.3.0` has Windows-specific path issues. During build and even plain package import, StudioCMS emitted raw Windows filesystem paths like:

- `D:\...`

Node ESM requires `file://` URLs for absolute Windows imports, so Astro config loading and StudioCMS integration boot failed.

### Impact

This blocked:

- importing `studiocms`
- loading Astro config
- loading StudioCMS plugin handlers
- generating client and server virtual modules

### Fix

A repeatable project-local patch script was added:

- `scripts/patch-studiocms-windows.mjs`

It patches installed StudioCMS dependency files after install and normalizes generated Windows absolute paths into valid import specifiers.

The script is wired through:

- `package.json` `postinstall`

Patched areas included:

- StudioCMS language helper dynamic imports
- plugin handler virtual imports
- component registry virtual imports
- page-type import filters
- shared virtual module builder
- analytics integration paths
- storage manager paths
- dynamic sitemap paths

## 2. Wrong Path Resolution for Local Page-Type Files

### Problem

The first version of the local StudioCMS plugin used `import.meta.url`-relative resolution and produced `file://` paths for:

- editor component
- renderer component
- API endpoint files

After StudioCMS bundled its config into a temporary file, these local paths were resolved from the wrong base and drifted into invalid paths like:

- `/api/blog.ts`
- `file:///D:/api/blog.ts`

### Fix

The local page-type plugin was changed to use stable project-root Vite specifiers:

- `/src/studiocms/editors/markdown-editor.astro`
- `/src/studiocms/renderers/markdown-renderer.js`
- `/src/studiocms/plugins/api/blog.ts`
- `/src/studiocms/plugins/api/case-study.ts`

This removed the dependency on the temporary bundled config file location.

## 3. Direct Imports Into `@studiocms/md` Internals

### Problem

The first markdown editor and renderer wrappers imported internal package files like:

- `@studiocms/md/dist/components/...`

Vite rejected those because they were not exposed through the package exports map.

### Fix

The wrappers were updated to use the package public exports:

- `@studiocms/md/editor`
- `@studiocms/md/renderer`

## 4. Seed Script Could Not Insert Plugin Metadata Through StudioCMS SDK Helper

### Problem

Using the StudioCMS SDK plugin-data helper for inserts failed during seeding on the libSQL setup.

### Fix

The seed path and plugin API helpers were changed to use direct DB upserts into `StudioCMSPluginData` through the StudioCMS DB service.

That allowed:

- metadata insert on seed
- metadata update during create/edit operations

## 5. Page-Type API Files Were Missing `onCreate`

### Problem

StudioCMS generated endpoint exports for:

- `onCreate`
- `onEdit`
- `onDelete`

Our page-type API modules initially exposed only `onEdit` and `onDelete`, which caused Rollup build failures.

### Fix

Both API modules now expose:

- `onCreate`
- `onEdit`
- `onDelete`

Create and edit both persist metadata through the same shared upsert path.

## 6. Patch Script Idempotency Issue

### Problem

After rerunning the patch script, some dependency files ended up with duplicate helper imports and duplicate helper declarations such as:

- duplicated `pathToFileURL` imports
- duplicated `toImportSpecifier` helpers

This caused Astro config evaluation to fail on subsequent builds.

### Fix

The patch script was adjusted to:

- skip already-applied replacements
- tolerate missing original text
- deduplicate helper imports and helper declarations before writing files

## 7. Minor Repo-Side Logic Warning

### Problem

One helper used `?? false` on a boolean comparison in `src/lib/cms/content.ts`, which produced a build warning.

### Fix

The sort logic was simplified to direct boolean-to-number conversion.

## 8. Runtime SDK Response Shape Mismatch During Preview/Dev

### Problem

After the production build succeeded, `npm run preview` exposed a runtime failure in the CMS data layer:

- `pages.map is not a function`

This happened because `SDKCoreJs.GET.packagePages(...)` did not always arrive as a plain array at runtime. In preview/dev, StudioCMS returned a wrapped payload shape for at least one request path, while our code assumed:

- `CombinedPageData[]`

### Impact

This broke:

- homepage case-study loading
- runtime rendering in preview
- potentially any CMS-backed route depending on package page queries

### Fix

The CMS data layer in `src/lib/cms/content.ts` was hardened with response normalization logic.

It now accepts:

- direct arrays
- `{ data: [...] }`
- `{ items: [...] }`
- `{ pages: [...] }`
- nested wrapped variants

This normalization was applied both to:

- package page queries
- plugin metadata entry queries

## 9. StudioCMS DB Viewer Required `CMS_LIBSQL_AUTH_TOKEN` For Local File Databases

### Problem

When running `npm run dev`, StudioCMS repeatedly logged DB viewer API failures such as:

- missing `CMS_LIBSQL_AUTH_TOKEN`

This came from StudioCMS's built-in DB Studio integration. Even with a local file-based libSQL URL like:

- `file:./studiocms.db`

the DB viewer code still expected the auth token env var to exist in process context.

### Impact

This did not break the public site, but it caused:

- repeated `500` errors on `/studiocms_api/integrations/db-studio/query`
- noisy logs during dashboard usage

### Fix

The local env setup was updated to explicitly define:

- `CMS_LIBSQL_AUTH_TOKEN=`

This was added to:

- `.env`
- `.env.example`

This keeps the variable present while still allowing empty-token local file usage.

## 10. Self-Registered Users Cannot Access `/dashboard`

### Problem

StudioCMS self-registration creates local users with the `visitor` permission level.

At the same time, StudioCMS protects the dashboard root route:

- `/dashboard`

with the `editor` permission level.

That means a newly self-registered user can create an account successfully, but still cannot access the dashboard root.

### Impact

This creates a redirect loop behavior after signup/login for non-promoted users:

- successful registration
- valid login/session
- redirect to `/dashboard`
- route requires `editor`
- StudioCMS redirects again

### Fix

No code patch was applied to StudioCMS permissions in this phase because changing dashboard access rules would be a product decision, not just a bug fix.

Instead, the documented operational fix is:

- create or promote a user to `editor`, `admin`, or `owner`

For this setup, the expected workflow is:

- self-registration for account creation if needed
- then use `npx studiocms users --wizard` to create or promote a dashboard-capable user

This behavior should be considered a StudioCMS operational constraint for local authoring, not a frontend routing bug in this repo.

## 11. `GET.packagePages(...)` Did Not Return CMS Case Studies In Dev

### Problem

While testing new StudioCMS-authored case studies in `npm run dev`, newly created entries were saved correctly into:

- `StudioCMSPageData`
- `StudioCMSPluginData`

but the public route:

- `/case-studies/[slug]`

still returned `404`.

The public CMS data layer in `src/lib/cms/content.ts` was using:

- `SDKCoreJs.GET.packagePages(VERTEX_CASE_STUDY_PAGE_TYPE)`
- `SDKCoreJs.GET.packagePages(VERTEX_BLOG_PAGE_TYPE)`

In the installed StudioCMS SDK version, that helper did not behave like an "all pages by package" query in this runtime path. During local dev it returned no case-study pages for:

- `vertex-portfolio/case-study`

even though matching rows existed in `studiocms.db`.

### Impact

This caused:

- CMS-authored case studies to be invisible on `/case-studies`
- direct case-study URLs like `/case-studies/testing-case-study` to return `404`
- the app to appear as if StudioCMS had not saved content, even though the DB rows existed

Because the repo still keeps static fallback content, the failure was partially masked:

- seeded hardcoded case studies still appeared
- newly created CMS-only case studies did not

### Fix

The repo-side CMS loader was changed to stop relying on `GET.packagePages(...)`.

Instead, `src/lib/cms/content.ts` now:

- calls `SDKCoreJs.GET.pages()`
- normalizes the response
- filters the returned pages locally by `page.package`

Implemented helper:

- `getPagesByPackage(packageId: string)`

This is now used for both:

- blog pages
- case-study pages

### Additional Debugging Improvement

Temporary dev-only logging was also added during diagnosis so the runtime could show:

- which CMS pages were resolved
- which case-study slugs were being searched
- whether StudioCMS SDK reads were failing silently

This made it possible to distinguish between:

- DB write failures
- env/config initialization failures
- SDK query behavior bugs

### Result

After switching to `GET.pages()` plus local package filtering:

- `/case-studies/testing-case-study` resolved correctly in `npm run dev`
- CMS-authored case studies became visible without adding them to static fallback data
- the public site now reads newly created StudioCMS entries correctly during local development

## Verification Performed

Completed:

- StudioCMS migrations ran successfully for local libSQL
- StudioCMS seed ran successfully
- Astro production build completed successfully
- Astro rebuild completed successfully after runtime response normalization
- blog and case-study routes now compile under SSR
- StudioCMS dashboard assets compile successfully
- CMS-authored case studies now resolve correctly in `npm run dev` after replacing `GET.packagePages(...)`

Current verified command:

- `npm run build`

Observed runtime/dev verification:

- `npm run dev` starts successfully
- `npm run preview` no longer crashes on `pages.map is not a function`
- dashboard access still requires a promoted `editor`/`admin`/`owner` account

## Final Decisions Used for This Phase

The approved default decisions were implemented as:

- hosting/runtime: Node-compatible SSR
- database: local libSQL
- auth: built-in username/password
- media: external image URLs
- case studies: fixed structured fields
- frontend: existing Astro routes and design preserved

## Next Phase

The next execution step is PostgreSQL migration.

Planned migration sequence:

1. add PostgreSQL connection environment variables
2. switch StudioCMS dialect from `libsql` to `postgres`
3. run migrations against PostgreSQL
4. move or reseed content into PostgreSQL
5. verify build and runtime behavior again

## Reference Notes

Validated against current StudioCMS docs and package references on March 9, 2026:

- https://docs.studiocms.dev/en/start-here/getting-started/
- https://docs.studiocms.dev/en/package-catalog/studiocms-plugins/studiocms-blog/
- https://docs.studiocms.dev/en/guides/custom-frontend/rendering/
- https://docs.studiocms.dev/en/plugins/extended/
