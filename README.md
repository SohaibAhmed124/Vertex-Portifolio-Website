# Vertex Portfolio

Vertex Portfolio is a polished agency-style marketing website built with Astro and Tailwind CSS. The project presents a fictional creative studio called Vertex Studio and focuses on brand strategy, digital design, and growth services through a high-end editorial landing experience.

## Project Overview

This repository is a static content-driven portfolio site. It is structured as a multi-page brochure website with supporting blog and case study sections.

The project includes:

- A conversion-focused home page
- Dedicated service, about, and contact pages
- A blog index with statically generated article detail pages
- A case studies index with statically generated project detail pages
- Shared layout and reusable card, hero, CTA, and navigation components
- Professional CDN-hosted imagery across blog, case studies, team, and contact sections
- Reusable inline SVG icons replacing the original emoji-based placeholders

Content is stored locally in TypeScript data files instead of a CMS:

- `src/data/blog.ts`
- `src/data/case-studies.ts`

## Design Concept

The visual direction is clean, premium, and agency-oriented. The design language uses generous spacing, soft blue gradients, serif-led headlines, and restrained motion to create a modern studio identity.

Key design characteristics:

- Editorial typography using `Cormorant Garamond` for display text and `Outfit` for body copy
- A light brand palette centered on blue, navy, and off-white tones
- Rounded cards, pill buttons, soft borders, and layered shadows for a refined UI
- Large hero sections with gradient backgrounds and decorative abstract shapes
- Real business photography for articles, projects, team members, and studio presentation
- Custom SVG iconography for services, values, contact details, and case study solution blocks
- Scroll reveal animations and Astro view transitions for smooth page-to-page movement
- Consistent reusable sections such as page heroes, CTA banners, service cards, and content cards

## Website Flow

The site is organized like a typical agency funnel:

1. Home (`/`)
   Introduces the studio, highlights proof points, previews services, explains the process, surfaces featured work, and ends with a CTA.
2. Services (`/services`)
   Expands the service offering into a fuller grid and reinforces the delivery process before pushing users toward contact.
3. About (`/about`)
   Builds trust through the studio mission, stats, values, and team presentation.
4. Blog (`/blog`)
   Provides thought-leadership content, including a featured article, category buttons, and article cards.
5. Blog Detail (`/blog/[slug]`)
   Renders individual articles from `blog.ts` and suggests related posts.
6. Case Studies (`/case-studies`)
   Showcases featured work and a grid of supporting projects.
7. Case Study Detail (`/case-studies/[slug]`)
   Walks users through challenge, solution, and results, then links to the next project and a CTA.
8. Contact (`/contact`)
   Presents contact details and a styled inquiry form.

## Technologies Used

- Astro 4
- Tailwind CSS 3
- `@astrojs/tailwind`
- TypeScript
- CDN-hosted imagery via Unsplash image URLs
- Inline SVG component-based icon system
- Astro file-based routing
- Astro `getStaticPaths()` for blog and case study detail pages
- Astro View Transitions for page transitions
- Vanilla browser APIs for small interactions such as:
  - `IntersectionObserver` scroll reveals
  - mobile navigation toggle
  - blog category filtering
  - contact form button state feedback

## Project Structure

```text
src/
  components/      Reusable UI pieces such as cards, nav, footer, hero, CTA, and SVG icons
  data/            Static blog and case study content with image metadata
  layouts/         Shared document layout and global scripts
  pages/           Astro routes for top-level and dynamic pages
  styles/          Global Tailwind layers and utility classes
public/
  favicon.svg
```

## Review Notes

From reviewing the implementation, these points are worth knowing:

- The site is entirely front-end and static. There is no backend, CMS, database, or real form submission.
- The contact form is presentational. It simulates a successful submission state in the browser.
- Blog detail pages and case study detail pages are generated from local TypeScript arrays.
- The project now uses professional CDN-hosted photography instead of decorative emoji placeholders.
- The iconography now comes from a reusable inline SVG component rather than emoji-based cards.
- The blog category filter hides and shows cards client-side.
- The case study filter bar currently updates button state only; it does not filter the grid content yet.
- Shared button transition classes were normalized to valid Tailwind utilities so production builds pass cleanly.
- The original README had character encoding issues; this version replaces it with clean UTF-8-safe content.

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```
