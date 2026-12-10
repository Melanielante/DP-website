import "server-only";

// Single place where form submissions leave the site.
// STEP 6 TODO: connect a delivery method (e.g. transactional email or a form service).
// Until then this reports "not configured" so nothing is silently lost.
// Never log submission contents: feedback may include safeguarding reports and personal data.

export type Submission =
  | { kind: "contact"; name: string; email: string; organisation: string; topic: string; message: string }
  | {
      kind: "feedback";
      type: string;
      anonymous: boolean;
      name: string;
      contact: string;
      location: string;
      details: string;
    }
  | { kind: "newsletter"; email: string };

export type DeliveryResult = { ok: true } | { ok: false; reason: "not-configured" | "failed" };

export async function deliver(submission: Submission): Promise<DeliveryResult> {
  void submission; // will be sent once a delivery method is configured
  return { ok: false, reason: "not-configured" };
}
