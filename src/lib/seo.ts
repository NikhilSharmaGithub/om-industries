import type { Metadata } from "next";

import { siteConfig } from "@/lib/site-config";

type PageSeo = {
  title: string;
  description: string;
  path: string;
  image?: string;
};

export function makePageMetadata({ title, description, path, image }: PageSeo): Metadata {
  const url = `${siteConfig.siteUrl}${path}`;
  const imageUrl = image ? `${siteConfig.siteUrl}${image}` : `${siteConfig.siteUrl}/placeholders/og-default.svg`;

  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.name,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: `${siteConfig.name} preview image`,
        },
      ],
      locale: "en_AU",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}
