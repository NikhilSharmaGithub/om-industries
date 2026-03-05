"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { CSSProperties } from "react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { primaryNav } from "@/content/site-content";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

function getIsActive(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/";
  }
  if (href.includes("projects-menu") && pathname.startsWith("/project/")) {
    return true;
  }
  if (href.includes("articles-menu") && (pathname.startsWith("/post/") || pathname.startsWith("/post-category/"))) {
    return true;
  }
  return pathname === href;
}

function AnimatedMenuLabel({ label }: { label: string }) {
  const chars = label.split("");

  return (
    <span className="menu-link-track" aria-hidden="true">
      <span className="menu-word">
        {chars.map((char, index) => (
          <span key={`top-${label}-${index}`} className="menu-char" style={{ "--char-index": index } as CSSProperties}>
            {char === " " ? "\u00A0" : char}
          </span>
        ))}
      </span>
      <span className="menu-word">
        {chars.map((char, index) => (
          <span key={`bottom-${label}-${index}`} className="menu-char" style={{ "--char-index": index } as CSSProperties}>
            {char === " " ? "\u00A0" : char}
          </span>
        ))}
      </span>
    </span>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (!open) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) {
      return;
    }

    const timer = window.setTimeout(() => {
      setOpen(false);
    }, 0);

    return () => window.clearTimeout(timer);
  }, [pathname, open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled || open
            ? "border-b border-[color:var(--color-border)]/60 bg-[color:var(--color-background)]/92 backdrop-blur"
            : "border-b border-transparent bg-transparent"
        )}
      >
        <div className="site-container flex h-20 items-center justify-between">
          <Link href="/" className="brand-logo" aria-label="Go to homepage">
            <span className="brand-logo-main">{siteConfig.name}</span>
            <span className="brand-logo-sub">Custom Build + Renovation</span>
          </Link>

          <button
            type="button"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-controls="global-overlay-menu"
            aria-expanded={open}
            onClick={() => setOpen((prev) => !prev)}
            className={cn("menu-toggle", open && "is-open")}
          >
            <span className="menu-toggle-lines" aria-hidden="true">
              <span />
              <span />
            </span>
            <span className="menu-toggle-text">Menu</span>
          </button>
        </div>
      </header>

      <div
        id="global-overlay-menu"
        className={cn("menu-overlay", open ? "is-open" : "")}
        aria-hidden={!open}
      >
        <div className="site-container menu-overlay-content">
          <nav aria-label="Main" className="menu-overlay-nav">
            {primaryNav.map((item, index) => {
              const isActive = getIsActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn("menu-link", isActive && "is-active")}
                  style={{ "--menu-index": index } as CSSProperties}
                >
                  <span className="sr-only">{item.label}</span>
                  <AnimatedMenuLabel label={item.label} />
                </Link>
              );
            })}
          </nav>

          <aside className="menu-aside" style={{ "--menu-index": primaryNav.length } as CSSProperties}>
            <p className="text-xs uppercase tracking-[0.16em] text-white/70">We build great homes.</p>
            <div className="space-y-2">
              <p className="text-sm text-white/80">{siteConfig.contact.phone}</p>
              <p className="text-sm text-white/80">{siteConfig.contact.email}</p>
              <p className="text-sm text-white/80">{siteConfig.contact.serviceArea}</p>
            </div>
            <Button asChild variant="inverse" className="w-full">
              <Link href="/contact-luxury-home-builder-premium-renovations-coffs-harbour">Start your project</Link>
            </Button>
          </aside>
        </div>
      </div>
    </>
  );
}
