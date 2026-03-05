import { CtaBand } from "@/components/sections/cta-band";
import { MediaFrame } from "@/components/sections/media-frame";
import { PageHero } from "@/components/sections/page-hero";
import { makePageMetadata } from "@/lib/seo";

export const metadata = makePageMetadata({
  title: "Gallery",
  description: "Browse JDG Constructions gallery featuring custom homes, renovations, and premium finishes.",
  path: "/gallery-jdg-constructions-coffs-harbour-premium-builder",
  image: "/placeholders/gallery-hero.svg",
});

const galleryItems = [
  "/placeholders/gallery-01.svg",
  "/placeholders/gallery-02.svg",
  "/placeholders/gallery-03.svg",
  "/placeholders/gallery-04.svg",
  "/placeholders/gallery-05.svg",
  "/placeholders/gallery-06.svg",
  "/placeholders/gallery-07.svg",
  "/placeholders/gallery-08.svg",
];

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Visual showcase"
        description="A curated gallery of recent builds, renovations, and detail-led craftsmanship."
        image="/placeholders/gallery-hero.svg"
        imageAlt="JDG project gallery"
      />

      <section className="section-space">
        <div className="site-container columns-1 gap-4 sm:columns-2 lg:columns-3">
          {galleryItems.map((src, index) => (
            <div key={src} className="mb-4 break-inside-avoid">
              <MediaFrame
                src={src}
                alt={`JDG Constructions gallery image ${index + 1}`}
                size={index % 3 === 0 ? "portrait" : "landscape"}
              />
            </div>
          ))}
        </div>
      </section>

      <CtaBand
        title="Need a curated project gallery?"
        copy="This block can become a portfolio download or consultation CTA depending on your sales funnel."
        href="/contact-luxury-home-builder-premium-renovations-coffs-harbour"
        buttonLabel="Request portfolio"
      />
    </>
  );
}
