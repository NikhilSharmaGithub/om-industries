import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { serviceCards } from "@/content/site-content";
import { makePageMetadata } from "@/lib/seo";

export const metadata = makePageMetadata({
  title: "Services",
  description: "JDG Constructions services for custom homes, major renovations, and extensions.",
  path: "/services-jdg-coffs-harbour-luxury-home-builder",
  image: "/placeholders/services-hero.svg",
});

const faqs = [
  {
    question: "How early should we contact your team?",
    answer:
      "Ideally as early as concept development. Early engagement helps align scope, site constraints, and realistic budget ranges.",
  },
  {
    question: "Can you work with an existing architect or designer?",
    answer:
      "Yes. The workflow supports collaboration with external architects, interior designers, and consultants from pre-construction onward.",
  },
  {
    question: "Do you provide fixed-price contracts?",
    answer:
      "Contract model depends on project maturity and documentation quality. Final structure is confirmed after scope review.",
  },
  {
    question: "How are variations handled?",
    answer:
      "Variations are documented with cost and timeline implications before approval, keeping decision-making transparent.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Construction services with a design-led workflow."
        description="From early planning through to handover, our services are structured for quality outcomes and clear communication."
        image="/placeholders/services-hero.svg"
        imageAlt="JDG Constructions services"
      />

      <section className="section-space">
        <div className="site-container grid gap-4 md:grid-cols-2">
          {serviceCards.map((service) => (
            <article key={service.title} className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-7">
              <h2 className="font-display text-2xl uppercase">{service.title}</h2>
              <p className="mt-3 text-sm text-[var(--color-muted)]">{service.description}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {service.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-[var(--radius-pill)] border border-[var(--color-border)] px-3 py-1 text-xs uppercase tracking-[0.08em]"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section-space striped-bg">
        <div className="site-container max-w-4xl space-y-3">
          <p className="eyebrow">FAQ</p>
          <h2 className="headline">Questions we hear most.</h2>
          <div className="space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5"
              >
                <summary className="cursor-pointer list-none font-display text-xl uppercase [&::-webkit-details-marker]:hidden">
                  {faq.question}
                </summary>
                <p className="mt-3 text-sm text-[var(--color-muted)]">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Need help choosing the right service path?"
        copy="Book a discovery call and we’ll map an initial approach based on your site, scope, and budget range."
        href="/contact-luxury-home-builder-premium-renovations-coffs-harbour"
        buttonLabel="Talk to us"
      />
    </>
  );
}
