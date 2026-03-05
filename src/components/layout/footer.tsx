import Link from "next/link";

import { NewsletterForm } from "@/components/forms/newsletter-form";
import { primaryNav } from "@/content/site-content";
import { siteConfig } from "@/lib/site-config";

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-surface)]">
      <div className="site-container py-14">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr_1fr]">
          <div className="space-y-4">
            <p className="font-display text-3xl uppercase tracking-[0.08em]">{siteConfig.name}</p>
            <p className="max-w-sm text-sm text-[var(--color-muted)]">
              JDG Constructions delivers premium new homes and renovations with a practical, transparent, and quality-first process.
            </p>
            <p className="text-sm text-[var(--color-muted)]">{siteConfig.contact.serviceArea}</p>
          </div>

          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.14em] text-[var(--color-muted)]">Navigate</p>
            <ul className="space-y-2">
              {primaryNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm transition-colors hover:text-[var(--color-muted)]">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <NewsletterForm />
            <div className="flex flex-wrap gap-4 text-sm text-[var(--color-muted)]">
              <a href={siteConfig.social.instagram} target="_blank" rel="noreferrer">
                Instagram
              </a>
              <a href={siteConfig.social.facebook} target="_blank" rel="noreferrer">
                Facebook
              </a>
              <a href={siteConfig.social.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-[var(--color-border)] pt-6 text-sm text-[var(--color-muted)]">
          © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
