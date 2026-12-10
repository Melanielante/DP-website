"use client";

import Link from "next/link";
import { useActionState } from "react";
import { submitContact } from "@/app/actions";
import { contactTopics, initialFormState } from "@/lib/forms";
import { Field, FormMessage, Honeypot, describedBy, inputClass } from "./Field";

export default function ContactForm({ defaultTopic }: { defaultTopic?: (typeof contactTopics)[number] } = {}) {
  const [state, action, pending] = useActionState(submitContact, initialFormState);
  const e = state.errors ?? {};
  const v = state.values ?? (defaultTopic ? { topic: defaultTopic } : {});

  if (state.status === "success") {
    return <FormMessage status="success" message={state.message} />;
  }

  return (
    // Remount with the echoed values after each server response: React 19 resets forms after an
    // action, which would otherwise clear <select> and checkbox fields.
    <form key={JSON.stringify(v)} action={action} noValidate className="relative space-y-6">
      <Honeypot />
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="name" label="Your name" error={e.name}>
          <input id="name" name="name" autoComplete="name" required defaultValue={v.name} className={inputClass} {...describedBy("name", { error: e.name })} />
        </Field>
        <Field id="email" label="Email address" error={e.email}>
          <input id="email" name="email" type="email" autoComplete="email" required defaultValue={v.email} className={inputClass} {...describedBy("email", { error: e.email })} />
        </Field>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="organisation" label="Organisation" optional>
          <input id="organisation" name="organisation" autoComplete="organization" defaultValue={v.organisation} className={inputClass} />
        </Field>
        <Field id="topic" label="What is this about?" error={e.topic}>
          <select id="topic" name="topic" required defaultValue={v.topic ?? ""} className={inputClass} {...describedBy("topic", { error: e.topic })}>
            <option value="" disabled>Choose a topic</option>
            {contactTopics.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </Field>
      </div>
      <Field id="message" label="Message" error={e.message}>
        <textarea id="message" name="message" rows={6} required defaultValue={v.message} className={inputClass} {...describedBy("message", { error: e.message })} />
      </Field>
      <div>
        <label className="flex items-start gap-3">
          <input
            type="checkbox"
            name="consent"
            defaultChecked={v.consent === "on"}
            className="mt-1 size-5 shrink-0 accent-teal"
            aria-invalid={e.consent ? true : undefined}
            aria-describedby={e.consent ? "consent-error" : undefined}
          />
          <span className="text-ink-soft">
            I agree that Desert Pasture may use these details to reply to my message. See our{" "}
            <Link href="/privacy" className="font-bold text-teal underline underline-offset-2">privacy notice</Link>.
          </span>
        </label>
        {e.consent && <p id="consent-error" className="mt-2 text-sm font-bold text-orange-deep">{e.consent}</p>}
      </div>
      <FormMessage status={state.status} message={state.message} />
      <button type="submit" disabled={pending} className="btn-primary disabled:opacity-60">
        {pending ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
