"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import { useEffect, useRef } from "react";

import { MediaFrame } from "@/components/sections/media-frame";
import { Button } from "@/components/ui/button";
import { projects } from "@/content/site-content";

export function ProjectCarousel() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let raf = 0;

    const update = () => {
      const section = sectionRef.current;
      const viewport = viewportRef.current;
      const track = trackRef.current;
      if (!section || !viewport || !track) {
        return;
      }

      const desktop = window.matchMedia("(min-width: 992px)").matches;
      if (!desktop) {
        track.style.transform = "translate3d(0, 0, 0)";
        return;
      }

      const rect = section.getBoundingClientRect();
      const scrollRange = Math.max(section.offsetHeight - window.innerHeight, 1);
      const rawProgress = Math.min(1, Math.max(0, -rect.top / scrollRange));
      const easedProgress = 1 - Math.pow(1 - rawProgress, 1.45);
      const maxTranslate = Math.max(track.scrollWidth - viewport.clientWidth, 0);

      track.style.transform = `translate3d(${-maxTranslate * easedProgress}px, 0, 0)`;
      section.style.setProperty("--track-progress", easedProgress.toFixed(4));
    };

    const requestUpdate = () => {
      if (raf) {
        return;
      }
      raf = window.requestAnimationFrame(() => {
        update();
        raf = 0;
      });
    };

    requestUpdate();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    return () => {
      if (raf) {
        window.cancelAnimationFrame(raf);
      }
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="projects-track-section striped-bg"
      style={{ "--project-count": projects.length } as CSSProperties}
    >
      <div className="site-container projects-track-header">
        <div data-reveal>
          <p className="eyebrow">Projects</p>
          <h2 className="headline">Built with discipline and detail.</h2>
        </div>
        <Button asChild variant="secondary" data-reveal>
          <Link href="/projects-menu-jdg-constructions">View all projects</Link>
        </Button>
      </div>

      <div className="projects-track-sticky">
        <div ref={viewportRef} className="projects-track-viewport" role="region" aria-label="Project previews carousel">
          <div ref={trackRef} className="projects-track-inner">
            {projects.map((project, index) => (
              <article key={project.slug} className="project-card" data-reveal style={{ "--reveal-delay": index * 0.08 } as CSSProperties}>
                <Link href={`/project/${project.slug}`} className="space-y-3">
                  <div className="project-image-shell">
                    <MediaFrame
                      src={project.heroImage}
                      alt={`${project.title} placeholder image`}
                      priority={index === 0}
                      className="w-full"
                    />
                    <span className="project-edge edge-left" aria-hidden="true" />
                    <span className="project-edge edge-right" aria-hidden="true" />
                    <span className="project-edge edge-top" aria-hidden="true" />
                    <span className="project-edge edge-bottom" aria-hidden="true" />
                  </div>
                  <div className="space-y-1 px-1">
                    <p className="text-xs uppercase tracking-[0.12em] text-[var(--color-muted)]">#{index + 1}</p>
                    <h3 className="font-display text-2xl leading-tight uppercase">{project.title}</h3>
                    <p className="text-sm text-[var(--color-muted)]">{project.location}</p>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
