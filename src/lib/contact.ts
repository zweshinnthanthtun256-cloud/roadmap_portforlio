import { siteConfig } from "@/lib/site";

/**
 * Contact-form email configuration.
 *
 * Email delivery through Resend is only enabled when all three environment
 * variables are present. Otherwise the form composes a mailto: message in the
 * visitor's own email client, so no submission is ever silently lost.
 */
export type ContactEmailConfig = {
  apiKey: string;
  to: string;
  from: string;
};

export function getContactEmailConfig(): ContactEmailConfig | null {
  const apiKey = process.env.RESEND_API_KEY?.trim() ?? "";
  const to = process.env.CONTACT_TO_EMAIL?.trim() || siteConfig.email;
  const from = process.env.CONTACT_FROM_EMAIL?.trim() ?? "";

  if (!apiKey || !to || !from) return null;
  return { apiKey, to, from };
}

export function isContactEmailConfigured(): boolean {
  return getContactEmailConfig() !== null;
}

export type ContactMessage = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

/** Build a plain-text message body used for both email delivery and mailto fallback. */
export function buildMessageBody(values: ContactMessage): string {
  return [
    `Name: ${values.name}`,
    `Email: ${values.email}`,
    "",
    values.message,
    "",
    "—",
    "Sent from the contact form on ZSTH Engineering.",
  ].join("\n");
}

/** Build a mailto: URL with the composed message, used when email delivery is not configured. */
export function buildMailtoUrl(values: ContactMessage, to: string = siteConfig.email): string {
  const params = new URLSearchParams({
    subject: `[Portfolio] ${values.subject}`,
    body: buildMessageBody(values),
  });
  return `mailto:${to}?${params.toString()}`;
}

/** Escape user-provided text before inserting it into the HTML email body. */
export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Render the email body sent through Resend. */
export function buildEmailHtml(values: ContactMessage): string {
  const safeName = escapeHtml(values.name);
  const safeEmail = escapeHtml(values.email);
  const safeSubject = escapeHtml(values.subject);
  const safeMessage = escapeHtml(values.message).replace(/\r?\n/g, "<br />");

  return `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; line-height: 1.6; color: #0f172a;">
      <h2 style="margin: 0 0 16px; font-size: 18px;">New portfolio message: ${safeSubject}</h2>
      <p style="margin: 0 0 4px;"><strong>From:</strong> ${safeName} &lt;${safeEmail}&gt;</p>
      <p style="margin: 0 0 16px;"><strong>Reply to:</strong> <a href="mailto:${safeEmail}">${safeEmail}</a></p>
      <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 16px 0;" />
      <p style="margin: 0; white-space: normal;">${safeMessage}</p>
    </div>
  `.trim();
}
