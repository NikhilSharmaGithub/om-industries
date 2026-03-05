"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

function isInViewport(el: HTMLElement) {
  const rect = el.getBoundingClientRect();
  const threshold = window.innerHeight * 0.92;
  return rect.top < threshold;
}

export function ScrollRevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const root = document.documentElement;
    root.classList.add("reveal-ready");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        }
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -5% 0px",
      }
    );

    const observed = new Set<HTMLElement>();

    const bindTarget = (target: HTMLElement) => {
      if (observed.has(target)) {
        return;
      }

      target.classList.remove("is-visible");
      if (isInViewport(target)) {
        target.classList.add("is-visible");
      }

      observer.observe(target);
      observed.add(target);
    };

    const scan = () => {
      const targets = document.querySelectorAll<HTMLElement>("[data-reveal]");
      targets.forEach(bindTarget);
    };

    scan();

    const mutationObserver = new MutationObserver(() => {
      scan();
    });

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      mutationObserver.disconnect();
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}
