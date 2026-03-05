import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="section-space striped-bg">
      <div className="site-container max-w-2xl space-y-6">
        <p className="eyebrow">404</p>
        <h1 className="display-title">Page not found</h1>
        <p className="text-[var(--color-muted)]">
          We could not find the page you requested. Please check the URL or return to the homepage.
        </p>
        <Button asChild>
          <Link href="/">Go home</Link>
        </Button>
      </div>
    </section>
  );
}
