"use client";

import { useEffect, useState } from "react";

import { siteConfig } from "@/lib/site-config";

const HIDE_DELAY_MS = 1200;
const UNMOUNT_DELAY_MS = 1750;

export function Preloader() {
  const [phase, setPhase] = useState<"visible" | "closing" | "hidden">("visible");

  useEffect(() => {
    const closeTimer = window.setTimeout(() => {
      setPhase("closing");
    }, HIDE_DELAY_MS);

    const removeTimer = window.setTimeout(() => {
      setPhase("hidden");
      document.documentElement.classList.add("app-loaded");
    }, UNMOUNT_DELAY_MS);

    return () => {
      window.clearTimeout(closeTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  if (phase === "hidden") {
    return null;
  }

  return (
    <div
      className={`preloader-layer ${phase === "closing" ? "is-closing" : ""}`}
      role="status"
      aria-label="Loading site"
    >
      <div className="preloader-inner">
        <div className="preloader-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <p className="preloader-logo">{siteConfig.name}</p>
      </div>
    </div>
  );
}
