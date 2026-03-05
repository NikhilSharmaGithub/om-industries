import type { MetadataRoute } from "next";

import { articles, staticPageRoutes, projects } from "@/content/site-content";
import { siteConfig } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticEntries = staticPageRoutes.map((route) => ({
    url: `${siteConfig.siteUrl}${route}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: route === "/" ? 1 : 0.8,
  }));

  const projectEntries = projects.map((project) => ({
    url: `${siteConfig.siteUrl}/project/${project.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const articleEntries = articles.map((article) => ({
    url: `${siteConfig.siteUrl}/post/${article.slug}`,
    lastModified: new Date(article.date),
    changeFrequency: "monthly" as const,
    priority: 0.65,
  }));

  const categoryEntries = Object.keys(
    articles.reduce<Record<string, true>>((acc, article) => {
      acc[article.category] = true;
      return acc;
    }, {})
  ).map((category) => ({
    url: `${siteConfig.siteUrl}/post-category/${category}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.55,
  }));

  return [...staticEntries, ...projectEntries, ...articleEntries, ...categoryEntries];
}
