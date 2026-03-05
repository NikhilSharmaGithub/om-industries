import Link from "next/link";

import { Button } from "@/components/ui/button";

type CtaBandProps = {
  title: string;
  copy: string;
  href: string;
  buttonLabel: string;
};

export function CtaBand({ title, copy, href, buttonLabel }: CtaBandProps) {
  return (
    <section className="section-space bg-[var(--color-foreground)] text-[var(--color-background)]">
      <div className="site-container flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-4">
          <p className="eyebrow text-white/70">Get Started</p>
          <h2 className="headline text-white">{title}</h2>
          <p className="max-w-2xl text-white/75">{copy}</p>
        </div>
        <Button asChild variant="inverse" size="lg">
          <Link href={href}>{buttonLabel}</Link>
        </Button>
      </div>
    </section>
  );
}
