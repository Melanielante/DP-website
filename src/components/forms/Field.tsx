import type { ReactNode } from "react";

// Design: 46px tall, 9px radius, teal-tinted border on white.
export const inputClass =
  "mt-1.5 block min-h-[46px] w-full rounded-[9px] border border-teal/45 bg-white px-3 py-2 text-base text-ink placeholder:text-ink-soft/60 focus:border-teal focus:ring-2 focus:ring-teal/20 focus:outline-none aria-[invalid=true]:border-orange-deep";

/** Label + control + hint + error, wired up with aria attributes. */
export function Field({
  id,
  label,
  optional,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  hint?: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="block font-bold text-ink">
        {label}
        {optional && <span className="ml-1 font-normal text-ink-soft">(optional)</span>}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="mt-1 text-sm text-ink-soft">
          {hint}
        </p>
      )}
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm font-bold text-orange-deep">
          {error}
        </p>
      )}
    </div>
  );
}

/** aria props for a control inside <Field>. */
export function describedBy(id: string, { hint, error }: { hint?: string; error?: string }) {
  const ids = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ");
  return { "aria-describedby": ids || undefined, "aria-invalid": error ? true : undefined };
}

/** Status banner shown above the submit button. */
export function FormMessage({ status, message }: { status: string; message?: string }) {
  if (!message || status === "idle") return null;
  const ok = status === "success";
  return (
    <div
      role={ok ? "status" : "alert"}
      className={`rounded-xl border-l-4 p-4 ${ok ? "border-teal bg-teal-tint text-teal" : "border-orange-deep bg-orange-tint text-ink"}`}
    >
      <p className="font-bold">{message}</p>
    </div>
  );
}

/** Hidden spam trap. Bots fill it; people never see it. */
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label htmlFor="website">Leave this field empty</label>
      <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
    </div>
  );
}
