"use client";

import Link from "next/link";
import { ArrowDown } from "lucide-react";
import type { CSSProperties } from "react";
import { useEffect, useRef } from "react";

import { MediaFrame } from "@/components/sections/media-frame";
import { Button } from "@/components/ui/button";

export function HomeHero() {
  const heroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const element = heroRef.current;
    if (!element) {
      return;
    }

    const onScroll = () => {
      const rect = element.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, -rect.top / Math.max(1, rect.height)));
      element.style.setProperty("--hero-shift", `${progress * 52}px`);
      element.style.setProperty("--hero-opacity", `${1 - progress * 0.5}`);
      element.style.setProperty("--hero-content-shift", `${progress * 22}px`);
    };

    const startIntro = () => {
      element.classList.add("hero-intro-ready");
      window.setTimeout(() => {
        element.classList.add("hero-intro-active");
      }, 120);
    };

    onScroll();
    startIntro();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToNext = () => {
    const target = document.getElementById("home-content");
    if (!target) {
      return;
    }

    target.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section ref={heroRef} className="hero-shell striped-bg">
      <div className="site-container hero-grid">
        <div className="space-y-6">
          <p className="eyebrow" data-reveal>
            JDG Constructions
          </p>

          <div className="space-y-3">
            <h1 className="display-title hero-line reveal-heading" data-reveal style={{ "--reveal-delay": 0 } as CSSProperties}>
              We build
            </h1>
            <h2 className="display-title hero-line reveal-heading" data-reveal style={{ "--reveal-delay": 1 } as CSSProperties}>
              great homes.
            </h2>
          </div>

          <p className="max-w-xl text-base leading-relaxed text-[var(--color-muted)]" data-reveal style={{ "--reveal-delay": 2 } as CSSProperties}>
            We build architecturally refined homes, major renovations, and bespoke extensions with clear communication from concept to handover.
          </p>

          <div className="flex flex-wrap gap-3" data-reveal style={{ "--reveal-delay": 3 } as CSSProperties}>
            <Button asChild size="lg">
              <Link href="/contact-luxury-home-builder-premium-renovations-coffs-harbour">Start a project</Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link href="/projects-menu-jdg-constructions">View projects</Link>
            </Button>
          </div>
        </div>

        <div className="hero-media-wrap" data-reveal style={{ "--reveal-delay": 1 } as CSSProperties}>
          <MediaFrame src="/placeholders/hero-main.svg" alt="Luxury home exterior by JDG Constructions" priority size="portrait" className="hero-media" />
        </div>
      </div>

      <button type="button" className="scroll-orb" onClick={scrollToNext} aria-label="Scroll to content">
        <span className="orb-ring" />
        <ArrowDown size={18} />
      </button>
    </section>
  );
}
