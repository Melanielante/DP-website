// Shared form types and validation helpers (used by server actions and client forms).

export type FormState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Record<string, string>;
  /** Echo of submitted values so fields keep their content after a validation error. */
  values?: Record<string, string>;
};

export const initialFormState: FormState = { status: "idle" };

export const contactTopics = [
  "Partnership",
  "Volunteering",
  "Supporting our work",
  "Media enquiry",
  "General question",
] as const;

export const feedbackTypes = [
  { value: "feedback", label: "Feedback or suggestion" },
  { value: "complaint", label: "Complaint about a programme or service" },
  { value: "safeguarding", label: "Safeguarding concern (abuse, exploitation or harassment)" },
  { value: "fraud", label: "Fraud, corruption or misconduct" },
] as const;

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Read a trimmed string field, capped to a sensible length. */
export function field(data: FormData, name: string, max = 5000): string {
  const v = data.get(name);
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}
