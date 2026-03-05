import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { suppliers } from "@/content/site-content";
import { makePageMetadata } from "@/lib/seo";

export const metadata = makePageMetadata({
  title: "Suppliers",
  description: "Meet trusted supplier and trade partners supporting JDG Constructions projects.",
  path: "/suppliers-jdg-constructions-coffs-harbour-luxury-home-builder",
  image: "/placeholders/suppliers-hero.svg",
});

export default function SuppliersPage() {
  return (
    <>
      <PageHero
        eyebrow="Suppliers"
        title="Our trusted supply network."
        description="We collaborate with reliable suppliers and specialist trades to maintain quality and consistency on every project."
        image="/placeholders/suppliers-hero.svg"
        imageAlt="Supplier and trade partners"
      />

      <section className="section-space">
        <div className="site-container grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {suppliers.map((supplier) => (
            <article key={supplier.name} className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
              <h2 className="font-display text-2xl uppercase">{supplier.name}</h2>
              <p className="mt-2 text-sm text-[var(--color-muted)]">{supplier.specialty}</p>
            </article>
          ))}
        </div>
      </section>

      <CtaBand
        title="Supplier onboarding or specification support?"
        copy="For trade partnerships, product collaboration, or specification support, get in touch with our team."
        href="/contact-luxury-home-builder-premium-renovations-coffs-harbour"
        buttonLabel="Contact team"
      />
    </>
  );
}
