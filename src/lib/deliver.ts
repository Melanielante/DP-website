import "server-only";
import nodemailer, { type Transporter } from "nodemailer";
import { feedbackTypes } from "@/lib/forms";
import { site } from "@/lib/site";

// Single place where form submissions leave the site: each one is emailed to the organisation's inbox.
//
// Configure on the server (e.g. in .env.local or the VPS environment — never commit these):
//   SMTP_HOST=mail.example.com   SMTP_PORT=465 (SSL) or 587 (STARTTLS)
//   SMTP_USER=info@desertpasture.org   SMTP_PASS=<app password>
//   MAIL_TO=info@desertpasture.org      (optional; defaults to the site contact email)
//   MAIL_FROM="Desert Pasture website <info@desertpasture.org>"   (optional; defaults to SMTP_USER)
//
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
  | { kind: "newsletter"; email: string }
  | { kind: "plan-request"; name: string; email: string; organisation: string; purpose: string };

export type DeliveryResult = { ok: true } | { ok: false; reason: "not-configured" | "failed" };

let transporter: Transporter | null = null;

function getTransport(): Transporter | null {
  const host = process.env.SMTP_HOST;
  if (!host) return null;
  if (!transporter) {
    const port = Number(process.env.SMTP_PORT || 465);
    transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS ?? "" } : undefined,
      connectionTimeout: 15_000,
      greetingTimeout: 15_000,
      socketTimeout: 20_000,
    });
  }
  return transporter;
}

/** Keep user text out of header lines (no CR/LF) and short. */
const oneLine = (s: string, max = 120) => s.replace(/[\r\n]+/g, " ").trim().slice(0, max);

function compose(s: Submission): { subject: string; text: string; replyTo?: string; senderName?: string } {
  switch (s.kind) {
    case "contact":
      return {
        subject: `Website message: ${oneLine(s.topic)} from ${oneLine(s.name, 80)}`,
        replyTo: s.email,
        senderName: s.name,
        text: [
          `Name: ${s.name}`,
          `Email: ${s.email}`,
          `Organisation: ${s.organisation || "-"}`,
          `Topic: ${s.topic}`,
          "",
          s.message,
        ].join("\n"),
      };
    case "feedback": {
      const label = feedbackTypes.find((t) => t.value === s.type)?.label ?? s.type;
      const urgent = s.type === "safeguarding" || s.type === "fraud";
      return {
        subject: `${urgent ? "URGENT: " : ""}${oneLine(label)}${s.anonymous ? " (anonymous)" : ""} — website report`,
        replyTo: !s.anonymous && s.contact.includes("@") ? s.contact : undefined,
        senderName: s.anonymous ? "Anonymous" : s.name || undefined,
        text: [
          "CONFIDENTIAL: submitted through the website Feedback and Report a Concern form.",
          "Safeguarding, abuse, fraud and serious misconduct must follow the specialised procedure.",
          "",
          `Type: ${label}`,
          `Anonymous: ${s.anonymous ? "yes" : "no"}`,
          ...(s.anonymous ? [] : [`Name: ${s.name || "-"}`, `Contact: ${s.contact || "-"}`]),
          `Location: ${s.location || "-"}`,
          "",
          s.details,
        ].join("\n"),
      };
    }
    case "newsletter":
      return {
        subject: `New newsletter subscriber: ${oneLine(s.email)}`,
        replyTo: s.email,
        senderName: s.email,
        text: `${s.email} subscribed to the Desert Pasture newsletter through the website.\n\nAdd this address to the newsletter mailing list.`,
      };
    case "plan-request":
      return {
        subject: `Strategic Plan 2027–2031 copy requested by ${oneLine(s.name, 80)}`,
        replyTo: s.email,
        senderName: s.name,
        text: [
          "Someone requested a copy of the Strategic Plan 2027–2031 through the website.",
          "",
          `Name: ${s.name}`,
          `Email: ${s.email}`,
          `Organisation: ${s.organisation || "-"}`,
          "",
          `How they'll use it: ${s.purpose || "-"}`,
        ].join("\n"),
      };
  }
}

export async function deliver(submission: Submission): Promise<DeliveryResult> {
  const transport = getTransport();
  if (!transport) return { ok: false, reason: "not-configured" };

  const to = process.env.MAIL_TO || site.contact.email;
  const from = process.env.MAIL_FROM || process.env.SMTP_USER || to;
  if (!to || !from) return { ok: false, reason: "not-configured" };

  const { subject, text, replyTo, senderName } = compose(submission);
  // Mail can only be sent from our own address, so show the person in the sender name
  // ("Jane Wanjiku via Desert Pasture website") and route replies to them with Reply-To.
  const fromAddress = from.match(/<([^>]+)>/)?.[1] ?? from;
  const fromName = senderName ? `${oneLine(senderName, 60)} via Desert Pasture website` : "Desert Pasture website";
  try {
    await transport.sendMail({ from: { name: fromName, address: fromAddress }, to, subject, text, replyTo });
    return { ok: true };
  } catch (err) {
    // Log only the failure type, never the submission.
    console.error("Form delivery failed:", err instanceof Error ? err.name + ": " + err.message.slice(0, 200) : "unknown");
    return { ok: false, reason: "failed" };
  }
}
