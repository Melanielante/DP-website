"use client";

import { useActionState } from "react";
import { subscribeNewsletter } from "@/app/actions";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { initialFormState } from "@/lib/forms";
import { Honeypot } from "./Field";

/** Footer newsletter sign-up (design). Sits on dark green. */
export default function NewsletterForm() {
  const [state, action, pending] = useActionState(subscribeNewsletter, initialFormState);
  const ok = state.status === "success";
  return (
    <form action={action} noValidate className="relative mt-3">
      <Honeypot />
      <label htmlFor="newsletter-email" className="text-sm font-bold text-white">
        Newsletter
      </label>
      <div className="mt-2 flex max-w-sm items-center overflow-hidden rounded-xl bg-white">
        <input
          key={JSON.stringify(state.values)}
          id="newsletter-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="Your email address"
          defaultValue={state.values?.email}
          aria-invalid={state.errors?.email ? true : undefined}
          aria-describedby="newsletter-status"
          className="min-h-[46px] min-w-0 flex-1 px-3 text-sm text-ink placeholder:text-ink-soft/70 focus:outline-none"
        />
        <button
          type="submit"
          disabled={pending}
          aria-label="Subscribe to the newsletter"
          className="grid min-h-[46px] w-[49px] place-items-center bg-orange text-button-ink transition-colors hover:bg-orange-hover disabled:opacity-60"
        >
          <ArrowRightIcon className="size-[18px]" />
        </button>
      </div>
      <p id="newsletter-status" role={ok ? "status" : state.status === "error" ? "alert" : undefined} className="mt-2 text-sm text-white/80">
        {state.message ?? "News and updates from our programmes."}
      </p>
    </form>
  );
}
