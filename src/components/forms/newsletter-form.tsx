"use client";

import { useState } from "react";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const newsletterSchema = z.object({
  email: z.string().email("Enter a valid email address."),
});

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    const parsed = newsletterSchema.safeParse({ email });
    if (!parsed.success) {
      setStatus("error");
      setError(parsed.error.issues[0]?.message ?? "Please check your details.");
      return;
    }

    try {
      setStatus("loading");
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
      setError("Unable to submit right now. Try again shortly.");
    }
  };

  return (
    <form onSubmit={onSubmit} className="space-y-3" noValidate>
      <label htmlFor="newsletter-email" className="text-xs uppercase tracking-[0.14em] text-[var(--color-muted)]">
        Updates
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <Input
          id="newsletter-email"
          name="email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Email address"
          autoComplete="email"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "newsletter-error" : undefined}
          className="h-11"
          required
        />
        <Button type="submit" size="sm" className="h-11 px-5" disabled={status === "loading"}>
          {status === "loading" ? "Sending..." : "Subscribe"}
        </Button>
      </div>
      <p id="newsletter-error" aria-live="polite" className="text-sm text-[var(--color-danger)]">
        {error}
      </p>
      {status === "success" ? (
        <p aria-live="polite" className="text-sm text-[var(--color-success)]">
          Thanks. This uses a stub endpoint, ready to connect to your provider.
        </p>
      ) : null}
    </form>
  );
}
