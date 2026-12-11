"use client";

import Link from "next/link";
import { useActionState } from "react";
import { requestPlan } from "@/app/actions";
import { initialFormState } from "@/lib/forms";
import { Field, FormMessage, Honeypot, describedBy, inputClass } from "./Field";

/** Request a copy of the full Strategic Plan; the request is emailed to the organisation's inbox. */
export default function PlanRequestForm() {
  const [state, action, pending] = useActionState(requestPlan, initialFormState);
  const e = state.errors ?? {};
  const v = state.values ?? {};

  if (state.status === "success") {
    return <FormMessage status="success" message={state.message} />;
  }

  return (
    <form key={JSON.stringify(v)} action={action} noValidate className="relative space-y-5">
      <Honeypot />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="plan-name" label="Your name" error={e.name}>
          <input id="plan-name" name="name" autoComplete="name" required defaultValue={v.name} className={inputClass} {...describedBy("plan-name", { error: e.name })} />
        </Field>
        <Field id="plan-email" label="Email address" hint="We'll send the plan here." error={e.email}>
          <input id="plan-email" name="email" type="email" autoComplete="email" required defaultValue={v.email} className={inputClass} {...describedBy("plan-email", { error: e.email, hint: "We'll send the plan here." })} />
        </Field>
      </div>
      <Field id="plan-organisation" label="Organisation" optional>
        <input id="plan-organisation" name="organisation" autoComplete="organization" defaultValue={v.organisation} className={inputClass} />
      </Field>
      <Field id="plan-purpose" label="How will you use the plan?" optional>
        <textarea id="plan-purpose" name="purpose" rows={3} defaultValue={v.purpose} className={inputClass} />
      </Field>
      <div>
        <label className="flex items-start gap-3">
          <input
            type="checkbox"
            name="consent"
            defaultChecked={v.consent === "on"}
            className="mt-1 size-5 shrink-0 accent-teal"
            aria-invalid={e.consent ? true : undefined}
            aria-describedby={e.consent ? "plan-consent-error" : undefined}
          />
          <span className="text-ink-soft">
            I agree that Desert Pasture may use these details to send me the plan. See our{" "}
            <Link href="/privacy" className="font-bold text-teal underline underline-offset-2">privacy notice</Link>.
          </span>
        </label>
        {e.consent && <p id="plan-consent-error" className="mt-2 text-sm font-bold text-orange-deep">{e.consent}</p>}
      </div>
      <FormMessage status={state.status} message={state.message} />
      <button type="submit" disabled={pending} className="btn-primary disabled:opacity-60">
        {pending ? "Sending…" : "Request a copy"}
      </button>
    </form>
  );
}
