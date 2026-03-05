import Link from "next/link";
import type { CSSProperties } from "react";

import { articles } from "@/content/site-content";
import { formatDisplayDate } from "@/lib/utils";

type ArticleGridProps = {
  limit?: number;
};

function MarqueeText({ title, date, category }: { title: string; date: string; category: string }) {
  const chunk = `${title} • ${date} • ${category}`;

  return (
    <div className="article-marquee" aria-hidden="true">
      <div className="article-marquee-track">
        <span>{chunk}</span>
        <span>{chunk}</span>
        <span>{chunk}</span>
      </div>
    </div>
  );
}

export function ArticleGrid({ limit }: ArticleGridProps) {
  const items = typeof limit === "number" ? articles.slice(0, limit) : articles;

  return (
    <div className="space-y-4">
      {items.map((article, index) => {
        const displayDate = formatDisplayDate(article.date);

        return (
          <Link
            key={article.slug}
            href={`/post/${article.slug}`}
            data-reveal
            style={{ "--reveal-delay": index * 0.08 } as CSSProperties}
            className="article-row group block overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 transition hover:border-[var(--color-foreground)]"
          >
            <p className="sr-only">
              {article.title}. {displayDate}. Category: {article.category}
            </p>
            <MarqueeText title={article.title} date={displayDate} category={article.category} />
            <p className="mt-3 text-sm text-[var(--color-muted)]">{article.excerpt}</p>
          </Link>
        );
      })}
    </div>
  );
}
