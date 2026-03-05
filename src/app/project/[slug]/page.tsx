import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { CtaBand } from "@/components/sections/cta-band";
import { MediaFrame } from "@/components/sections/media-frame";
import { Button } from "@/components/ui/button";
import { projects } from "@/content/site-content";
import { makePageMetadata } from "@/lib/seo";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return makePageMetadata({
      title: "Project",
      description: "Project detail page",
      path: `/project/${slug}`,
      image: "/placeholders/projects-hero.svg",
    });
  }

  return makePageMetadata({
    title: project.title,
    description: project.summary,
    path: `/project/${project.slug}`,
    image: project.heroImage,
  });
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <section className="section-space striped-bg">
        <div className="site-container grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div className="space-y-5">
            <p className="eyebrow">Project</p>
            <h1 className="display-title">{project.title}</h1>
            <p className="max-w-xl text-base leading-relaxed text-[var(--color-muted)]">{project.summary}</p>
            <p className="text-sm uppercase tracking-[0.12em] text-[var(--color-muted)]">
              {project.location} · {project.year}
            </p>
          </div>
          <MediaFrame src={project.heroImage} alt={`${project.title} hero placeholder`} size="wide" priority />
        </div>
      </section>

      <section className="section-space">
        <div className="site-container grid gap-8 lg:grid-cols-[1fr_1fr]">
          <article className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-7">
            <h2 className="font-display text-3xl uppercase">Project Scope</h2>
            <ul className="mt-4 space-y-2 text-sm text-[var(--color-muted)]">
              {project.scope.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </article>

          <article className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-7">
            <h2 className="font-display text-3xl uppercase">Challenge</h2>
            <p className="mt-4 text-sm text-[var(--color-muted)]">{project.challenge}</p>
            <h3 className="mt-6 font-display text-2xl uppercase">Outcome</h3>
            <p className="mt-2 text-sm text-[var(--color-muted)]">{project.outcome}</p>
          </article>
        </div>
      </section>

      <section className="section-space striped-bg">
        <div className="site-container space-y-6">
          <h2 className="headline">Project Gallery</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {project.gallery.map((image, index) => (
              <MediaFrame key={`${image}-${index}`} src={image} alt={`${project.title} gallery placeholder ${index + 1}`} />
            ))}
          </div>
          <div>
            <Button asChild variant="secondary">
              <Link href="/projects-menu-jdg-constructions">Back to projects</Link>
            </Button>
          </div>
        </div>
      </section>

      <CtaBand
        title="Want a project like this?"
        copy="Share your vision and we’ll outline a suitable scope path for design, budget, and buildability."
        href="/contact-luxury-home-builder-premium-renovations-coffs-harbour"
        buttonLabel="Discuss your project"
      />
    </>
  );
}
