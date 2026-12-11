"use client";

import { useState } from "react";

/** Small "Copy" button for numbers people would otherwise retype (paybill, account numbers). */
export default function CopyButton({ value, label, light = false }: { value: string; label: string; light?: boolean }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        } catch {
          /* clipboard unavailable (e.g. insecure context): the number stays visible to copy manually */
        }
      }}
      aria-label={`Copy ${label}`}
      className={`ml-2 inline-flex min-h-8 items-center rounded-full px-3 text-xs font-extrabold transition-colors ${
        light ? "bg-white/15 text-white hover:bg-white/25" : "bg-sage text-teal-dark hover:bg-teal-tint"
      }`}
    >
      <span aria-live="polite">{copied ? "Copied ✓" : "Copy"}</span>
    </button>
  );
}
