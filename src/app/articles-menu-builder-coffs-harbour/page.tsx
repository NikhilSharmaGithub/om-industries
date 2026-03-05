import Link from "next/link";

import { ArticleGrid } from "@/components/sections/article-grid";
import { PageHero } from "@/components/sections/page-hero";
import { articleCategories } from "@/content/site-content";
import { makePageMetadata } from "@/lib/seo";

export const metadata = makePageMetadata({
  title: "Articles",
  description: "Construction insights, renovation guides, and design inspiration from JDG Constructions.",
  path: "/articles-menu-builder-coffs-harbour",
  image: "/placeholders/articles-hero.svg",
});

export default function ArticlesPage() {
  return (
    <>
      <PageHero
        eyebrow="Articles"
        title="Build insights and inspiration."
        description="Explore practical articles covering planning, design decisions, renovation strategy, and construction quality."
        image="/placeholders/articles-hero.svg"
        imageAlt="Articles and project insights"
      />

      <section className="section-space">
        <div className="site-container space-y-8">
          <div className="flex flex-wrap gap-2">
            {Object.entries(articleCategories).map(([slug, category]) => (
              <Link
                key={slug}
                href={`/post-category/${slug}`}
                className="rounded-[var(--radius-pill)] border border-[var(--color-border)] px-4 py-2 text-xs uppercase tracking-[0.1em] transition hover:bg-[var(--color-accent-soft)]"
              >
                {category.title}
              </Link>
            ))}
          </div>
          <ArticleGrid />
        </div>
      </section>
    </>
  );
}
