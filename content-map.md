# Content Map

This file maps each route section to editable content fields.

## `/` Home
- Hero
  - Brand label
  - Hero headline (line 1/line 2)
  - Intro paragraph
  - Primary CTA label + target
  - Secondary CTA label + target
  - Hero image (`/public/placeholders/hero-main.svg`)
- Intro split section
  - Section eyebrow
  - Headline
  - Body text
  - CTA label + target
  - Feature images (`feature-01.svg`, `feature-02.svg`)
- Projects carousel
  - Data source: `projects[]` in `src/content/site-content.ts`
- Services cards
  - Data source: `serviceCards[]`
- Video/showreel block
  - Heading + body
  - Button label
  - Video embed URL (`src/components/sections/video-modal.tsx`)
- Articles preview
  - Data source: `articles[]`
- Final CTA band
  - Title
  - Copy
  - Button label + target

## `/about-luxury-home-builder-coffs-harbour`
- Hero
  - Eyebrow/title/description/image
- Values cards
  - `values[]` entries in page file
- Process timeline
  - `milestones[]` list in page file
- Team image
  - `about-team.svg`
- CTA band

## `/services-jdg-coffs-harbour-luxury-home-builder`
- Hero block
- Service cards
  - `serviceCards[]`
- FAQ accordion
  - `faqs[]` entries in page file
- CTA band

## `/projects-menu-jdg-constructions`
- Hero block
- Project card grid
  - `projects[]`
- CTA band

## `/project/[slug]`
- Dynamic project details from `projects[]`
  - slug
  - title, location, year
  - summary
  - scope[]
  - challenge/outcome
  - heroImage
  - gallery[]

## `/gallery-jdg-constructions-coffs-harbour-premium-builder`
- Hero block
- Masonry image list (`galleryItems[]` in page file)
- CTA band

## `/suppliers-jdg-constructions-coffs-harbour-luxury-home-builder`
- Hero block
- Supplier card grid
  - `suppliers[]`
- CTA band

## `/contact-luxury-home-builder-premium-renovations-coffs-harbour`
- Hero block
- Contact sidebar
  - phone/email/service area from `site-config.ts`
- Contact form fields
  - labels/options/messages from `src/components/forms/contact-form.tsx`
- Map placeholder text

## `/articles-menu-builder-coffs-harbour`
- Hero block
- Category pills
  - `articleCategories`
- Article list
  - `articles[]`

## `/post-category/[category]`
- Category title/description from `articleCategories`
- Filtered articles from `articles[]`
- CTA band

## `/post/[slug]`
- Dynamic post details from `articles[]`
  - title/category/date
  - excerpt
  - heroImage
  - body[] paragraphs
- CTA band

## Shared Global Content
- Navigation links: `primaryNav[]`
- Footer text/social links: `src/lib/site-config.ts` + `src/components/layout/footer.tsx`
- Newsletter form labels/messages: `src/components/forms/newsletter-form.tsx`
- SEO defaults: `src/lib/site-config.ts` and `src/lib/seo.ts`
- Tokens and design system values: `src/styles/tokens.ts` and `src/app/globals.css`
