"use client";

import { useState } from "react";

import { Button, ButtonArrow } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input, Textarea } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { useToast } from "@/components/ui/toast";

type Errors = Partial<Record<"name" | "message", string>>;

/**
 * Enquiry form. There is no server inbox, so submitting opens the visitor's
 * email app with a message addressed to Dhruv and filled in from the form.
 */
export function EnquiryForm({ email, services }: { email?: string; services: string[] }) {
  const toast = useToast();
  const [errors, setErrors] = useState<Errors>({});
  const disabled = !email;

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email) return;
    const form = e.currentTarget;
    const data = new FormData(form);
    const get = (k: string) => String(data.get(k) ?? "").trim();

    const next: Errors = {};
    if (!get("name")) next.name = "Please add your name.";
    if (get("message").length < 10) next.message = "A line or two about the project, please.";
    setErrors(next);
    if (Object.keys(next).length) {
      form.querySelector<HTMLElement>(`#${Object.keys(next)[0]}`)?.focus();
      return;
    }

    const type = get("type");
    const details = [
      `Name: ${get("name")}`,
      type ? `Project type: ${type}` : "",
      get("date") ? `Date: ${get("date")}` : "",
      get("location") ? `Location: ${get("location")}` : "",
    ].filter(Boolean);
    const subject = `Project enquiry${type ? ` — ${type}` : ""}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent([...details, "", get("message")].join("\n"))}`;

    toast.add({
      title: "Opening your email app",
      description: `Your message to ${email} is ready to send.`,
    });
  }

  const describedBy = (k: keyof Errors) => (errors[k] ? `${k}-message` : undefined);

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-x-8 gap-y-9 sm:grid-cols-2">
      <Field label="Your name" htmlFor="name" error={errors.name}>
        <Input
          id="name"
          name="name"
          autoComplete="name"
          required
          disabled={disabled}
          aria-invalid={!!errors.name}
          aria-describedby={describedBy("name")}
        />
      </Field>

      <Field label="Type of project" htmlFor="type">
        <Select id="type" name="type" defaultValue="" disabled={disabled}>
          <option value="">Choose one</option>
          {services.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
          <option value="Something else">Something else</option>
        </Select>
      </Field>

      <Field label="Date" htmlFor="date" optional>
        <Input id="date" name="date" placeholder="e.g. 14 Feb, or flexible" disabled={disabled} />
      </Field>

      <Field label="Location" htmlFor="location" optional>
        <Input id="location" name="location" placeholder="City" autoComplete="address-level2" disabled={disabled} />
      </Field>

      <Field label="About the project" htmlFor="message" error={errors.message} className="sm:col-span-2">
        <Textarea
          id="message"
          name="message"
          rows={4}
          placeholder="What you’re making and where it will be posted"
          required
          disabled={disabled}
          aria-invalid={!!errors.message}
          aria-describedby={describedBy("message")}
        />
      </Field>

      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" size="lg" disabled={disabled} className="justify-between sm:justify-center">
          Send enquiry
          <ButtonArrow />
        </Button>
        <p className="text-sm text-muted-foreground">
          {disabled ? "Online enquiries open soon." : "Opens your email app with everything filled in."}
        </p>
      </div>
    </form>
  );
}
