"use client";

import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  Check,
  Loader2,
  Mail,
  Send,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";
import { buildMailtoUrl, buildMessageBody } from "@/lib/contact";
import { siteConfig } from "@/lib/site";
import {
  contactFormSchema,
  getFieldErrors,
  type ContactFieldErrors,
  type ContactFormValues,
} from "@/lib/validation";

type Status = "idle" | "submitting" | "success" | "mailto" | "error";
type FieldName = "name" | "email" | "subject" | "message";

const initialValues: ContactFormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
  website: "",
};

const fieldSchemas = {
  name: contactFormSchema.shape.name,
  email: contactFormSchema.shape.email,
  subject: contactFormSchema.shape.subject,
  message: contactFormSchema.shape.message,
} as const;

const MESSAGE_MAX = 5000;

export function ContactForm({ emailDelivery }: { emailDelivery: boolean }) {
  const [values, setValues] = useState<ContactFormValues>(initialValues);
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [composed, setComposed] = useState<{ mailto: string; body: string } | null>(null);
  const [copied, setCopied] = useState(false);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const subjectRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  function updateField(field: keyof ContactFormValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    if (field !== "website" && errors[field]) {
      setErrors((current) => ({ ...current, [field]: undefined }));
    }
    if (status === "error") {
      setStatus("idle");
      setServerMessage("");
    }
  }

  function handleChange(field: keyof ContactFormValues) {
    return (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      updateField(field, event.target.value);
    };
  }

  function handleBlur(field: FieldName) {
    const result = fieldSchemas[field].safeParse(values[field]);
    setErrors((current) => ({
      ...current,
      [field]: result.success ? undefined : result.error.issues[0]?.message,
    }));
  }

  function focusFirstError(nextErrors: ContactFieldErrors) {
    if (nextErrors.name) nameRef.current?.focus();
    else if (nextErrors.email) emailRef.current?.focus();
    else if (nextErrors.subject) subjectRef.current?.focus();
    else if (nextErrors.message) messageRef.current?.focus();
  }

  function enterMailtoFallback(payload: ContactFormValues, reason: string) {
    const message = {
      name: payload.name,
      email: payload.email,
      subject: payload.subject,
      message: payload.message,
    };
    const mailto = buildMailtoUrl(message);
    const body = buildMessageBody(message);
    setComposed({ mailto, body });
    setStatus("mailto");
    setServerMessage(reason);
    setCopied(false);

    // Open the visitor's email client with the message pre-filled.
    window.location.href = mailto;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    // Honeypot filled: silently treat as success and never send.
    if ((values.website ?? "").trim().length > 0) {
      setStatus("success");
      return;
    }

    const parsed = contactFormSchema.safeParse(values);
    if (!parsed.success) {
      const nextErrors = getFieldErrors(parsed.error);
      setErrors(nextErrors);
      setStatus("idle");
      setServerMessage("Please fix the highlighted fields and try again.");
      focusFirstError(nextErrors);
      return;
    }

    if (!emailDelivery) {
      enterMailtoFallback(parsed.data, "");
      return;
    }

    setStatus("submitting");
    setServerMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const data = (await response.json().catch(() => null)) as
        | {
            ok?: boolean;
            code?: string;
            message?: string;
            fieldErrors?: ContactFieldErrors;
          }
        | null;

      if (response.ok && data?.ok) {
        setStatus("success");
        setValues(initialValues);
        setErrors({});
        setServerMessage("");
        return;
      }

      if (response.status === 422 && data?.fieldErrors) {
        const nextErrors = data.fieldErrors;
        setErrors(nextErrors);
        setStatus("error");
        setServerMessage(data.message ?? "Please review the highlighted fields and try again.");
        focusFirstError(nextErrors);
        return;
      }

      if (data?.code === "EMAIL_NOT_CONFIGURED") {
        enterMailtoFallback(parsed.data, "");
        return;
      }

      setStatus("error");
      setServerMessage(
        data?.message ??
          `Something went wrong while sending your message. Please email ${siteConfig.email} directly.`,
      );
    } catch {
      setStatus("error");
      setServerMessage(
        `The message could not be sent — please check your connection or email ${siteConfig.email} directly.`,
      );
    }
  }

  async function copyComposed() {
    if (!composed) return;
    try {
      await navigator.clipboard.writeText(composed.body);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="flex flex-col items-start rounded-2xl border border-success/30 bg-success/[0.06] p-6 sm:p-8"
      >
        <span className="flex size-11 items-center justify-center rounded-xl border border-success/30 bg-success/10 text-success">
          <CheckCircle2 aria-hidden="true" className="size-5" />
        </span>
        <h2 className="mt-4 text-xl font-semibold tracking-tight">Message sent.</h2>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
          Thank you for reaching out. Your message has been delivered and I&apos;ll reply to the
          email address you provided.
        </p>
        <Button
          type="button"
          variant="outline"
          className="mt-5"
          onClick={() => {
            setStatus("idle");
            setServerMessage("");
          }}
        >
          Send another message
        </Button>
      </div>
    );
  }

  if (status === "mailto" && composed) {
    return (
      <div
        role="status"
        className="rounded-2xl border border-accent-2/30 bg-accent-2/[0.05] p-6 sm:p-8"
      >
        <span className="flex size-11 items-center justify-center rounded-xl border border-accent-2/30 bg-accent-2/10 text-accent-2">
          <Mail aria-hidden="true" className="size-5" />
        </span>
        <h2 className="mt-4 text-xl font-semibold tracking-tight">One last step — press send.</h2>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
          {serverMessage ||
            "This deployment does not have automatic email delivery configured, so your email app should have opened with the message already prepared. If nothing opened, use the button below."}
        </p>

        <div className="mt-5 flex flex-wrap gap-3">
          <Button asChild variant="brand">
            <a href={composed.mailto}>
              <Mail aria-hidden="true" />
              Open email app
            </a>
          </Button>
          <Button type="button" variant="outline" onClick={copyComposed}>
            {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
            {copied ? "Copied message" : "Copy message"}
          </Button>
          <Button
            type="button"
            variant="ghost"
            onClick={() => {
              setStatus("idle");
              setServerMessage("");
            }}
          >
            Edit message
          </Button>
        </div>

        <p className="mt-5 border-t border-border/70 pt-4 text-xs leading-relaxed text-subtle">
          Prefer to write from your own inbox? Email{" "}
          <a
            href={`mailto:${siteConfig.email}`}
            className="font-medium text-accent underline underline-offset-4"
          >
            {siteConfig.email}
          </a>
          .{" "}
          <span role="status" aria-live="polite">
            {copied ? "The full message was copied to your clipboard." : ""}
          </span>
        </p>
      </div>
    );
  }

  const busy = status === "submitting";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5" aria-describedby="contact-form-note">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="contact-name">
            Name <span className="text-accent-2">*</span>
          </Label>
          <Input
            ref={nameRef}
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={values.name}
            onChange={handleChange("name")}
            onBlur={() => handleBlur("name")}
            aria-invalid={errors.name ? "true" : undefined}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            placeholder="Your full name"
            className="mt-2"
            disabled={busy}
          />
          {errors.name ? (
            <p id="contact-name-error" className="mt-1.5 text-xs text-rose-500 dark:text-rose-400">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <Label htmlFor="contact-email">
            Email <span className="text-accent-2">*</span>
          </Label>
          <Input
            ref={emailRef}
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            required
            value={values.email}
            onChange={handleChange("email")}
            onBlur={() => handleBlur("email")}
            aria-invalid={errors.email ? "true" : undefined}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            placeholder="you@company.com"
            className="mt-2"
            disabled={busy}
          />
          {errors.email ? (
            <p id="contact-email-error" className="mt-1.5 text-xs text-rose-500 dark:text-rose-400">
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <Label htmlFor="contact-subject">
          Subject <span className="text-accent-2">*</span>
        </Label>
        <Input
          ref={subjectRef}
          id="contact-subject"
          name="subject"
          type="text"
          required
          value={values.subject}
          onChange={handleChange("subject")}
          onBlur={() => handleBlur("subject")}
          aria-invalid={errors.subject ? "true" : undefined}
          aria-describedby={errors.subject ? "contact-subject-error" : undefined}
          placeholder="Role opportunity, project enquiry, or a question"
          className="mt-2"
          disabled={busy}
        />
        {errors.subject ? (
          <p id="contact-subject-error" className="mt-1.5 text-xs text-rose-500 dark:text-rose-400">
            {errors.subject}
          </p>
        ) : null}
      </div>

      <div>
        <div className="flex items-center justify-between gap-3">
          <Label htmlFor="contact-message">
            Message <span className="text-accent-2">*</span>
          </Label>
          <span
            id="contact-message-count"
            className="font-mono text-[11px] text-subtle"
            aria-live="off"
          >
            {values.message.length} / {MESSAGE_MAX}
          </span>
        </div>
        <Textarea
          ref={messageRef}
          id="contact-message"
          name="message"
          required
          rows={7}
          value={values.message}
          onChange={handleChange("message")}
          onBlur={() => handleBlur("message")}
          maxLength={MESSAGE_MAX}
          aria-invalid={errors.message ? "true" : undefined}
          aria-describedby={
            errors.message
              ? "contact-message-error contact-message-count"
              : "contact-message-count contact-message-hint"
          }
          placeholder="Tell me a little about the role, team or problem you have in mind."
          className="mt-2 min-h-44"
          disabled={busy}
        />
        {errors.message ? (
          <p id="contact-message-error" className="mt-1.5 text-xs text-rose-500 dark:text-rose-400">
            {errors.message}
          </p>
        ) : (
          <p id="contact-message-hint" className="mt-1.5 text-xs text-subtle">
            At least 20 characters. A few sentences about the context help me reply usefully.
          </p>
        )}
      </div>

      {/* Honeypot field — hidden from people and assistive technology. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website ?? ""}
          onChange={handleChange("website")}
        />
      </div>

      {status === "error" && serverMessage ? (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/[0.07] px-4 py-3 text-sm leading-relaxed text-foreground"
        >
          <AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-rose-500 dark:text-rose-400" />
          <p>{serverMessage}</p>
        </div>
      ) : null}

      <div className="flex flex-col gap-4 border-t border-border/70 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p id="contact-form-note" className="max-w-sm text-xs leading-relaxed text-subtle">
          {emailDelivery
            ? "Your details are only used to reply to this message. No newsletters, no sharing."
            : "This deployment composes the message in your own email app — nothing is stored on this site."}
        </p>
        <Button type="submit" variant="brand" size="lg" disabled={busy} className="sm:min-w-44">
          {busy ? (
            <>
              <Loader2 aria-hidden="true" className="animate-spin" />
              Sending…
            </>
          ) : (
            <>
              <Send aria-hidden="true" />
              Send message
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
