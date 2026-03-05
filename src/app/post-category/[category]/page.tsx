import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { CtaBand } from "@/components/sections/cta-band";
import { articleCategories, articles, type ArticleCategory } from "@/content/site-content";
import { makePageMetadata } from "@/lib/seo";
import { formatDisplayDate } from "@/lib/utils";

type CategoryPageProps = {
  params: Promise<{ category: string }>;
};

export function generateStaticParams() {
  return Object.keys(articleCategories).map((category) => ({ category }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { category } = await params;

  if (!(category in articleCategories)) {
    return makePageMetadata({
      title: "Article Category",
      description: "Category page",
      path: `/post-category/${category}`,
      image: "/placeholders/articles-hero.svg",
    });
  }

  const selectedCategory = articleCategories[category as ArticleCategory];

  return makePageMetadata({
    title: selectedCategory.title,
    description: selectedCategory.description,
    path: `/post-category/${category}`,
    image: "/placeholders/articles-hero.svg",
  });
}

export default async function PostCategoryPage({ params }: CategoryPageProps) {
  const { category } = await params;

  if (!(category in articleCategories)) {
    notFound();
  }

  const typedCategory = category as ArticleCategory;
  const selectedCategory = articleCategories[typedCategory];
  const posts = articles.filter((article) => article.category === typedCategory);

  return (
    <>
      <section className="section-space striped-bg">
        <div className="site-container max-w-4xl space-y-5">
          <p className="eyebrow">Category</p>
          <h1 className="display-title">{selectedCategory.title}</h1>
          <p className="text-base text-[var(--color-muted)]">{selectedCategory.description}</p>
          <div>
            <Link
              href="/articles-menu-builder-coffs-harbour"
              className="text-sm uppercase tracking-[0.1em] text-[var(--color-muted)] underline-offset-4 hover:underline"
            >
              Back to all articles
            </Link>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="site-container max-w-5xl space-y-4">
          {posts.map((article) => (
            <Link
              key={article.slug}
              href={`/post/${article.slug}`}
              className="block rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 transition hover:border-[var(--color-foreground)]"
            >
              <p className="text-xs uppercase tracking-[0.1em] text-[var(--color-muted)]">{formatDisplayDate(article.date)}</p>
              <h2 className="mt-2 font-display text-2xl uppercase">{article.title}</h2>
              <p className="mt-2 text-sm text-[var(--color-muted)]">{article.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>

      <CtaBand
        title="Turn readers into qualified leads."
        copy="Use category pages for intent-based calls to action and downloadable guides."
        href="/contact-luxury-home-builder-premium-renovations-coffs-harbour"
        buttonLabel="Request consultation"
      />
    </>
  );
}
