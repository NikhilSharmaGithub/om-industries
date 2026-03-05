import { ContactForm } from "@/components/forms/contact-form";
import { PageHero } from "@/components/sections/page-hero";
import { siteConfig } from "@/lib/site-config";
import { makePageMetadata } from "@/lib/seo";

export const metadata = makePageMetadata({
  title: "Contact",
  description: "Contact JDG Constructions for custom homes, renovations, and extensions in Coffs Harbour.",
  path: "/contact-luxury-home-builder-premium-renovations-coffs-harbour",
  image: "/placeholders/contact-hero.svg",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's talk about your project."
        description="Tell us about your build or renovation plans and our team will get back to you to discuss next steps."
        image="/placeholders/contact-hero.svg"
        imageAlt="Contact JDG Constructions"
      />

      <section className="section-space">
        <div className="site-container grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <aside className="space-y-6 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-7">
            <div>
              <p className="eyebrow">Phone</p>
              <a href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`} className="font-display text-2xl uppercase">
                {siteConfig.contact.phone}
              </a>
            </div>

            <div>
              <p className="eyebrow">Email</p>
              <a href={`mailto:${siteConfig.contact.email}`} className="font-display text-2xl uppercase">
                {siteConfig.contact.email}
              </a>
            </div>

            <div>
              <p className="eyebrow">Service Area</p>
              <p className="text-sm text-[var(--color-muted)]">{siteConfig.contact.serviceArea}</p>
            </div>

            <div className="rounded-[var(--radius-md)] border border-dashed border-[var(--color-border)] p-4 text-sm text-[var(--color-muted)]">
              Serving Coffs Harbour and the Northern NSW coastline.
            </div>
          </aside>

          <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-7">
            <h2 className="font-display text-3xl uppercase">Project Enquiry</h2>
            <p className="mt-2 mb-6 text-sm text-[var(--color-muted)]">Share your scope, timeline, and priorities so we can provide tailored advice.</p>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
