# Om Industries - Website Rebuild Scaffold

Next.js rebuild scaffold inspired by the provided sitemap and visual structure from `https://www.jdgconstructions.com.au`.

Important:
- This project intentionally uses placeholder copy and placeholder images only.
- Replace all text, media, logos, and contact data with assets you own rights to.

## Stack
- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- shadcn-style UI primitives (`cva`, `@radix-ui/react-slot`, `clsx`, `tailwind-merge`)
- Zod validation

## Project Structure

```text
src/
  app/
    page.tsx
    layout.tsx
    globals.css
    sitemap.ts
    robots.ts
    not-found.tsx
    about-luxury-home-builder-coffs-harbour/page.tsx
    services-jdg-coffs-harbour-luxury-home-builder/page.tsx
    projects-menu-jdg-constructions/page.tsx
    gallery-jdg-constructions-coffs-harbour-premium-builder/page.tsx
    suppliers-jdg-constructions-coffs-harbour-luxury-home-builder/page.tsx
    contact-luxury-home-builder-premium-renovations-coffs-harbour/page.tsx
    articles-menu-builder-coffs-harbour/page.tsx
    project/[slug]/page.tsx
    post/[slug]/page.tsx
    post-category/[category]/page.tsx
    api/contact/route.ts
    api/newsletter/route.ts
  components/
    analytics/
    forms/
    layout/
    sections/
    ui/
  content/
    site-content.ts
  lib/
    seo.ts
    site-config.ts
    utils.ts
  styles/
    tokens.ts
public/
  placeholders/
```

## Setup

1. Install dependencies:

```bash
npm install
```

2. Run development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000)

## Content Editing Guide

### Global site settings
- File: `src/lib/site-config.ts`
- Update brand name, tagline, contact info, base URL, social links.

### Core page content and dynamic route data
- File: `src/content/site-content.ts`
- Update:
  - Navigation
  - Services
  - Projects (used by list + `/project/[slug]`)
  - Articles (used by list + `/post/[slug]`)
  - Categories (`/post-category/[category]`)
  - Suppliers

### Design tokens
- File: `src/styles/tokens.ts`
- Global CSS variable mapping: `src/app/globals.css`

### Replace placeholder images
- Current images are in `public/placeholders/*.svg`
- Replace with your real files and keep path references updated in `src/content/site-content.ts` and page components.

## SEO Included
- Per-page metadata via `makePageMetadata` helper (`src/lib/seo.ts`)
- OpenGraph/Twitter tags
- `robots.ts`
- `sitemap.ts` with static + dynamic routes

## Forms and API Stubs
- Contact form UI + validation: `src/components/forms/contact-form.tsx`
- Newsletter form UI + validation: `src/components/forms/newsletter-form.tsx`
- Backend stubs:
  - `src/app/api/contact/route.ts`
  - `src/app/api/newsletter/route.ts`

Both endpoints contain explicit `TODO` comments for real integration.

## Analytics Hook Placeholder
- `src/components/analytics/analytics-placeholder.tsx`
- Add GA4/Meta scripts and environment variable wiring there.

## Accessibility and Performance
- Keyboard-accessible overlay menu and modal close behavior
- Labelled forms with validation messaging
- Focus-visible styles in global CSS
- Lazy-loaded media where possible
- Dynamic import for video modal to reduce initial JS

## Deployment

### Vercel
1. Push repo to Git provider.
2. Import project in Vercel.
3. Set environment variables:
   - `NEXT_PUBLIC_SITE_URL`
4. Deploy.

### Netlify
1. Push repo to Git provider.
2. New site from Git.
3. Build command: `npm run build`
4. Publish directory: `.next`
5. Add environment variable `NEXT_PUBLIC_SITE_URL`.

## What You Still Need to Provide
- Licensed logo files (light/dark variants)
- Final brand color palette and type preferences (if different)
- Final approved page copy
- Real project/gallery photography and alt text
- Real contact details and social links
- Production API integrations for forms
