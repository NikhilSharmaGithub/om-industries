import Script from "next/script";

/**
 * Placeholder hook for analytics providers (GA4/Meta/etc.).
 * Add your tracking IDs in environment variables and provider scripts here.
 */
export function AnalyticsPlaceholder() {
  return (
    <Script id="analytics-placeholder" strategy="afterInteractive">
      {`window.__analytics = window.__analytics || { enabled: false };`}
    </Script>
  );
}
