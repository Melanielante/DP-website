"use client";

import { useActionState, useState } from "react";
import { submitFeedback } from "@/app/actions";
import { feedbackTypes, initialFormState } from "@/lib/forms";
import { Field, FormMessage, Honeypot, describedBy, inputClass } from "./Field";

export default function FeedbackForm() {
  const [state, action, pending] = useActionState(submitFeedback, initialFormState);
  const e = state.errors ?? {};
  const v = state.values ?? {};
  const [anonymous, setAnonymous] = useState(false);

  if (state.status === "success") {
    return <FormMessage status="success" message={state.message} />;
  }

  return (
    // Remount with echoed values after each response so <select> keeps its value (see ContactForm).
    <form key={JSON.stringify(v)} action={action} noValidate className="relative space-y-6">
      <Honeypot />

      <Field id="type" label="What would you like to tell us about?" error={e.type}>
        <select id="type" name="type" required defaultValue={v.type ?? ""} className={inputClass} {...describedBy("type", { error: e.type })}>
          <option value="" disabled>Choose one</option>
          {feedbackTypes.map((t) => (
            <option key={t.value} value={t.value}>{t.label}</option>
          ))}
        </select>
      </Field>

      <Field
        id="details"
        label="What happened?"
        hint="Include what happened, when and where, and who was involved if you know. Share only what you are comfortable sharing."
        error={e.details}
      >
        <textarea id="details" name="details" rows={7} required defaultValue={v.details} className={inputClass} {...describedBy("details", { hint: "x", error: e.details })} />
      </Field>

      <Field id="location" label="Location or programme" optional hint="For example, the county, community or programme involved.">
        <input id="location" name="location" defaultValue={v.location} className={inputClass} {...describedBy("location", { hint: "x" })} />
      </Field>

      <fieldset className="rounded-card border border-line bg-surface p-5 md:p-6">
        <legend className="px-2 font-bold text-ink">Your details</legend>
        <label className="flex items-start gap-3">
          <input
            type="checkbox"
            name="anonymous"
            checked={anonymous}
            onChange={(ev) => setAnonymous(ev.target.checked)}
            className="mt-1 size-5 shrink-0 accent-teal"
          />
          <span>
            <span className="font-bold text-ink">I want to stay anonymous</span>
            <span className="block text-sm text-ink-soft">
              We will take your report seriously, but we won&rsquo;t be able to contact you for more information
              or tell you the outcome.
            </span>
          </span>
        </label>

        {!anonymous && (
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <Field id="fb-name" label="Your name" optional>
              <input id="fb-name" name="name" autoComplete="name" defaultValue={v.name} className={inputClass} />
            </Field>
            <Field id="fb-contact" label="Phone or email" optional hint="So we can follow up with you.">
              <input id="fb-contact" name="contact" defaultValue={v.contact} className={inputClass} {...describedBy("fb-contact", { hint: "x" })} />
            </Field>
          </div>
        )}
      </fieldset>

      <FormMessage status={state.status} message={state.message} />
      <button type="submit" disabled={pending} className="btn-primary disabled:opacity-60">
        {pending ? "Sending…" : "Submit confidentially"}
      </button>
    </form>
  );
}
