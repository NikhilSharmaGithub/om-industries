import { Preloader } from "@/components/effects/preloader";
import { ScrollRevealObserver } from "@/components/effects/scroll-reveal-observer";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";

type SiteShellProps = {
  children: React.ReactNode;
};

export function SiteShell({ children }: SiteShellProps) {
  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-foreground)]">
      <Preloader />
      <ScrollRevealObserver />
      <Navbar />
      <main className="pt-20">{children}</main>
      <Footer />
    </div>
  );
}
