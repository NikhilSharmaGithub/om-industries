import { MediaFrame } from "@/components/sections/media-frame";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
};

export function PageHero({ eyebrow, title, description, image, imageAlt }: PageHeroProps) {
  return (
    <section className="section-space striped-bg">
      <div className="site-container grid items-end gap-8 lg:grid-cols-[1.2fr_1fr]">
        <div className="space-y-5">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="display-title reveal-heading" data-reveal>
            {title}
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-[var(--color-muted)]" data-reveal>
            {description}
          </p>
        </div>
        <MediaFrame src={image} alt={imageAlt} size="portrait" priority className="max-h-[36rem]" />
      </div>
    </section>
  );
}
