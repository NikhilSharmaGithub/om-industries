import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { CtaBand } from "@/components/sections/cta-band";
import { MediaFrame } from "@/components/sections/media-frame";
import { Button } from "@/components/ui/button";
import { articleCategories, articles } from "@/content/site-content";
import { makePageMetadata } from "@/lib/seo";
import { formatDisplayDate } from "@/lib/utils";

type PostPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);

  if (!article) {
    return makePageMetadata({
      title: "Article",
      description: "Article detail page",
      path: `/post/${slug}`,
      image: "/placeholders/articles-hero.svg",
    });
  }

  return makePageMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/post/${article.slug}`,
    image: article.heroImage,
  });
}

export default async function PostDetailPage({ params }: PostPageProps) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);

  if (!article) {
    notFound();
  }

  const category = articleCategories[article.category];

  return (
    <>
      <section className="section-space striped-bg">
        <div className="site-container grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div className="space-y-5">
            <p className="eyebrow">Article</p>
            <h1 className="display-title">{article.title}</h1>
            <p className="max-w-xl text-base leading-relaxed text-[var(--color-muted)]">{article.excerpt}</p>
            <p className="text-sm uppercase tracking-[0.1em] text-[var(--color-muted)]">
              {formatDisplayDate(article.date)} · {category.title}
            </p>
          </div>
          <MediaFrame src={article.heroImage} alt={`${article.title} placeholder`} size="wide" priority />
        </div>
      </section>

      <section className="section-space">
        <article className="site-container max-w-3xl space-y-6">
          {article.body.map((paragraph) => (
            <p key={paragraph} className="text-base leading-relaxed text-[var(--color-foreground)]">
              {paragraph}
            </p>
          ))}
          <div className="pt-4">
            <Button asChild variant="secondary">
              <Link href={`/post-category/${article.category}`}>More in {category.title}</Link>
            </Button>
          </div>
        </article>
      </section>

      <CtaBand
        title="Need expert guidance on a similar topic?"
        copy="Route readers from your editorial content into consultations, downloadable resources, or project enquiries."
        href="/contact-luxury-home-builder-premium-renovations-coffs-harbour"
        buttonLabel="Talk to our team"
      />
    </>
  );
}
