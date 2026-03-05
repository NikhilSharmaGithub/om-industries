"use client";

import { useMemo, useState } from "react";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const contactSchema = z.object({
  name: z.string().min(2, "Enter your full name."),
  email: z.string().email("Enter a valid email address."),
  phone: z.string().min(7, "Enter a valid phone number."),
  projectType: z.enum(["new-home", "renovation", "kitchen-bathroom", "other"]),
  budget: z.string().min(2, "Select a budget range."),
  message: z.string().min(20, "Please add at least 20 characters."),
});

type ContactValues = z.infer<typeof contactSchema>;

type Errors = Partial<Record<keyof ContactValues, string>>;

const initialValues: ContactValues = {
  name: "",
  email: "",
  phone: "",
  projectType: "new-home",
  budget: "$500k - $1m",
  message: "",
};

export function ContactForm() {
  const [values, setValues] = useState<ContactValues>(initialValues);
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const hasErrors = useMemo(() => Object.keys(errors).length > 0, [errors]);

  const updateValue = <K extends keyof ContactValues>(key: K, value: ContactValues[K]) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);

    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const nextErrors: Errors = {};
      for (const issue of parsed.error.issues) {
        const path = issue.path[0] as keyof ContactValues;
        nextErrors[path] = issue.message;
      }
      setErrors(nextErrors);
      setStatus("error");
      return;
    }

    try {
      setStatus("loading");
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      setStatus("success");
      setErrors({});
      setValues(initialValues);
    } catch {
      setStatus("error");
      setFormError("Unable to submit right now. Please email or call directly while backend wiring is pending.");
    }
  };

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5" aria-describedby="contact-form-status">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="contact-name" className="field-label">
            Full name
          </label>
          <Input
            id="contact-name"
            name="name"
            autoComplete="name"
            value={values.name}
            onChange={(event) => updateValue("name", event.target.value)}
            aria-invalid={Boolean(errors.name)}
            required
          />
          {errors.name ? <p className="field-error">{errors.name}</p> : null}
        </div>

        <div className="space-y-2">
          <label htmlFor="contact-email" className="field-label">
            Email
          </label>
          <Input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(event) => updateValue("email", event.target.value)}
            aria-invalid={Boolean(errors.email)}
            required
          />
          {errors.email ? <p className="field-error">{errors.email}</p> : null}
        </div>

        <div className="space-y-2">
          <label htmlFor="contact-phone" className="field-label">
            Phone
          </label>
          <Input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(event) => updateValue("phone", event.target.value)}
            aria-invalid={Boolean(errors.phone)}
            required
          />
          {errors.phone ? <p className="field-error">{errors.phone}</p> : null}
        </div>

        <div className="space-y-2">
          <label htmlFor="contact-type" className="field-label">
            Project type
          </label>
          <select
            id="contact-type"
            name="projectType"
            value={values.projectType}
            onChange={(event) => updateValue("projectType", event.target.value as ContactValues["projectType"])}
            className="form-select"
          >
            <option value="new-home">Custom new home</option>
            <option value="renovation">Major renovation</option>
            <option value="kitchen-bathroom">Kitchen or bathroom</option>
            <option value="other">Other</option>
          </select>
          {errors.projectType ? <p className="field-error">{errors.projectType}</p> : null}
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="contact-budget" className="field-label">
          Budget range
        </label>
        <select
          id="contact-budget"
          name="budget"
          value={values.budget}
          onChange={(event) => updateValue("budget", event.target.value)}
          className="form-select"
        >
          <option>$250k - $500k</option>
          <option>$500k - $1m</option>
          <option>$1m - $2m</option>
          <option>$2m+</option>
        </select>
        {errors.budget ? <p className="field-error">{errors.budget}</p> : null}
      </div>

      <div className="space-y-2">
        <label htmlFor="contact-message" className="field-label">
          Tell us about the project
        </label>
        <Textarea
          id="contact-message"
          name="message"
          value={values.message}
          onChange={(event) => updateValue("message", event.target.value)}
          placeholder="Share site details, timeline goals, and what outcomes matter most."
          aria-invalid={Boolean(errors.message)}
          required
        />
        {errors.message ? <p className="field-error">{errors.message}</p> : null}
      </div>

      <Button type="submit" size="lg" disabled={status === "loading"}>
        {status === "loading" ? "Submitting..." : "Submit Enquiry"}
      </Button>

      <div id="contact-form-status" aria-live="polite" className="space-y-2">
        {status === "success" ? (
          <p className="text-sm text-[var(--color-success)]">
            Enquiry captured. Endpoint is currently a stub and needs backend integration.
          </p>
        ) : null}
        {status === "error" && hasErrors ? (
          <p className="text-sm text-[var(--color-danger)]">Please correct the highlighted fields and try again.</p>
        ) : null}
        {formError ? <p className="field-error">{formError}</p> : null}
      </div>
    </form>
  );
}
