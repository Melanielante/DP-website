"use server";

import { deliver } from "@/lib/deliver";
import { EMAIL_RE, contactTopics, feedbackTypes, field, type FormState } from "@/lib/forms";

const NOT_CONFIGURED =
  "Our online form isn't connected yet, so your message was not sent. Please try again soon.";
const FAILED = "Something went wrong and your message was not sent. Please try again.";

export async function submitContact(_prev: FormState, data: FormData): Promise<FormState> {
  // Honeypot: real people never fill this hidden field.
  if (field(data, "website")) return { status: "success", message: "Thank you, your message has been sent." };

  const values = {
    name: field(data, "name", 200),
    email: field(data, "email", 200),
    organisation: field(data, "organisation", 200),
    topic: field(data, "topic", 100),
    message: field(data, "message", 5000),
  };

  const errors: Record<string, string> = {};
  if (!values.name) errors.name = "Please enter your name.";
  if (!EMAIL_RE.test(values.email)) errors.email = "Please enter a valid email address.";
  if (!contactTopics.includes(values.topic as (typeof contactTopics)[number])) errors.topic = "Please choose a topic.";
  if (values.message.length < 10) errors.message = "Please write a short message (at least 10 characters).";
  if (data.get("consent") !== "on") errors.consent = "Please confirm we may use your details to reply.";

  // Echo consent so the checkbox stays ticked if the form is shown again.
  const echo = { ...values, consent: data.get("consent") === "on" ? "on" : "" };

  if (Object.keys(errors).length) {
    return { status: "error", message: "Please check the highlighted fields.", errors, values: echo };
  }

  const result = await deliver({ kind: "contact", ...values });
  if (!result.ok) {
    return { status: "error", message: result.reason === "not-configured" ? NOT_CONFIGURED : FAILED, values: echo };
  }
  return { status: "success", message: "Thank you, your message has been sent. We'll get back to you soon." };
}

export async function subscribeNewsletter(_prev: FormState, data: FormData): Promise<FormState> {
  if (field(data, "website")) return { status: "success", message: "Thank you for subscribing." };
  const email = field(data, "email", 200);
  if (!EMAIL_RE.test(email)) {
    return { status: "error", message: "Please enter a valid email address.", errors: { email: "invalid" }, values: { email } };
  }
  const result = await deliver({ kind: "newsletter", email });
  if (!result.ok) {
    return {
      status: "error",
      message: result.reason === "not-configured" ? "Newsletter sign-up opens soon. Please check back." : FAILED,
      values: { email },
    };
  }
  return { status: "success", message: "Thank you for subscribing." };
}

export async function submitFeedback(_prev: FormState, data: FormData): Promise<FormState> {
  if (field(data, "website")) return { status: "success", message: "Thank you. Your report has been received." };

  const anonymous = data.get("anonymous") === "on";
  const values = {
    type: field(data, "type", 50),
    name: anonymous ? "" : field(data, "name", 200),
    contact: anonymous ? "" : field(data, "contact", 200),
    location: field(data, "location", 300),
    details: field(data, "details", 8000),
  };

  const errors: Record<string, string> = {};
  if (!feedbackTypes.some((t) => t.value === values.type)) errors.type = "Please choose what this is about.";
  if (values.details.length < 10) errors.details = "Please describe what happened (at least 10 characters).";

  if (Object.keys(errors).length) {
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      errors,
      values: { ...values, anonymous: anonymous ? "on" : "" },
    };
  }

  const result = await deliver({ kind: "feedback", anonymous, ...values });
  if (!result.ok) {
    return {
      status: "error",
      message: result.reason === "not-configured" ? NOT_CONFIGURED : FAILED,
      values: { ...values, anonymous: anonymous ? "on" : "" },
    };
  }
  return {
    status: "success",
    message: anonymous
      ? "Thank you. Your report has been received. Because you chose to stay anonymous, we won't be able to contact you about it."
      : "Thank you. Your report has been received and will be handled confidentially.",
  };
}

export async function requestPlan(_prev: FormState, data: FormData): Promise<FormState> {
  if (field(data, "website")) return { status: "success", message: "Thank you, your request has been sent." };

  const values = {
    name: field(data, "name", 200),
    email: field(data, "email", 200),
    organisation: field(data, "organisation", 200),
    purpose: field(data, "purpose", 1000),
  };
  const errors: Record<string, string> = {};
  if (!values.name) errors.name = "Please enter your name.";
  if (!EMAIL_RE.test(values.email)) errors.email = "Please enter a valid email address.";
  if (data.get("consent") !== "on") errors.consent = "Please confirm we may use your details to send the plan.";

  const echo = { ...values, consent: data.get("consent") === "on" ? "on" : "" };
  if (Object.keys(errors).length) {
    return { status: "error", message: "Please check the highlighted fields.", errors, values: echo };
  }

  const result = await deliver({ kind: "plan-request", ...values });
  if (!result.ok) {
    return { status: "error", message: result.reason === "not-configured" ? NOT_CONFIGURED : FAILED, values: echo };
  }
  return {
    status: "success",
    message: "Thank you. Your request has been sent, and we'll email you a copy of the Strategic Plan soon.",
  };
}
