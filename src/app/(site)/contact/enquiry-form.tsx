"use client";

import { useState } from "react";

import { cn } from "@/lib/utils";

const field =
  "peer w-full border-0 border-b border-border bg-transparent px-0 pt-2 pb-3 text-lg outline-none transition-colors placeholder:text-muted-foreground/50 focus:border-foreground";

function Field({
  label,
  htmlFor,
  optional,
  className,
  children,
}: {
  label: string;
  htmlFor: string;
  optional?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="label flex justify-between text-muted-foreground">
        {label}
        {optional && <span className="normal-case tracking-normal opacity-70">Optional</span>}
      </label>
      {children}
    </div>
  );
}

/**
 * Enquiry form. There is no server inbox, so submitting opens the visitor's
 * email app with a message addressed to Dhruv and filled in from the form.
 */
export function EnquiryForm({ email, services }: { email?: string; services: string[] }) {
  const [sent, setSent] = useState(false);
  const disabled = !email;

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email) return;
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const type = get("type");
    const details = [
      `Name: ${get("name")}`,
      type ? `Project type: ${type}` : "",
      get("date") ? `Date: ${get("date")}` : "",
      get("location") ? `Location: ${get("location")}` : "",
    ].filter(Boolean);
    const lines = [...details, "", get("message")];
    const subject = `Project enquiry${type ? ` — ${type}` : ""}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-x-8 gap-y-9 sm:grid-cols-2">
      <Field label="Your name" htmlFor="name">
        <input id="name" name="name" required autoComplete="name" className={field} disabled={disabled} />
      </Field>

      <Field label="Type of project" htmlFor="type">
        <select id="type" name="type" defaultValue="" className={cn(field, "cursor-pointer")} disabled={disabled}>
          <option value="">Choose one</option>
          {services.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
          <option value="Something else">Something else</option>
        </select>
      </Field>

      <Field label="Date" htmlFor="date" optional>
        <input id="date" name="date" placeholder="e.g. 14 Feb, or flexible" className={field} disabled={disabled} />
      </Field>

      <Field label="Location" htmlFor="location" optional>
        <input id="location" name="location" placeholder="City" className={field} disabled={disabled} />
      </Field>

      <Field label="About the project" htmlFor="message" className="sm:col-span-2">
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          placeholder="What you’re making and where it will be posted"
          className={cn(field, "resize-none")}
          disabled={disabled}
        />
      </Field>

      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={disabled}
          className="group inline-flex h-14 items-center justify-between gap-6 bg-foreground px-7 text-sm font-medium tracking-wide text-background transition-colors hover:bg-foreground/85 disabled:cursor-not-allowed disabled:opacity-40 sm:justify-start"
        >
          Send enquiry
          <span aria-hidden className="transition-transform duration-500 ease-editorial group-hover:translate-x-1">
            →
          </span>
        </button>
        <p className="text-sm text-muted-foreground" aria-live="polite">
          {disabled
            ? "Online enquiries open soon."
            : sent
              ? "Your email app should open with the message ready to send."
              : "Opens your email app with everything filled in."}
        </p>
      </div>
    </form>
  );
}
