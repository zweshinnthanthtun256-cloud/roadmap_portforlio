import { NextResponse } from "next/server";
import {
  buildEmailHtml,
  buildMessageBody,
  getContactEmailConfig,
  type ContactMessage,
} from "@/lib/contact";
import { contactFormSchema, getFieldErrors } from "@/lib/validation";

export const runtime = "nodejs";

const RESEND_ENDPOINT = "https://api.resend.com/emails";

/** Best-effort in-memory rate limit. Adequate for a single portfolio inbox; not a distributed limiter. */
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const requestLog = new Map<string, number[]>();

function isRateLimited(key: string): { limited: boolean; retryAfterSeconds: number } {
  const now = Date.now();
  const recent = (requestLog.get(key) ?? []).filter((time) => now - time < RATE_LIMIT_WINDOW_MS);

  if (requestLog.size > 500) {
    for (const [entryKey, times] of requestLog) {
      if (times.every((time) => now - time >= RATE_LIMIT_WINDOW_MS)) {
        requestLog.delete(entryKey);
      }
    }
  }

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = recent[0] ?? now;
    return {
      limited: true,
      retryAfterSeconds: Math.max(1, Math.ceil((RATE_LIMIT_WINDOW_MS - (now - oldest)) / 1000)),
    };
  }

  recent.push(now);
  requestLog.set(key, recent);
  return { limited: false, retryAfterSeconds: 0 };
}

function getClientKey(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const firstHop = forwardedFor?.split(",")[0]?.trim();
  return firstHop || request.headers.get("x-real-ip")?.trim() || "unknown";
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, code: "INVALID_JSON", message: "The request body must be valid JSON." },
      { status: 400 },
    );
  }

  // Honeypot: real visitors never fill this field. Pretend success so bots learn
  // nothing, but send no email and consume no rate-limit allowance.
  const honeypot =
    typeof body === "object" && body !== null && "website" in body
      ? (body as { website?: unknown }).website
      : undefined;
  if (typeof honeypot === "string" && honeypot.trim().length > 0) {
    return NextResponse.json({ ok: true, delivery: "ignored" });
  }

  const parsed = contactFormSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        message: "Please review the highlighted fields and try again.",
        fieldErrors: getFieldErrors(parsed.error),
      },
      { status: 422 },
    );
  }

  const values = parsed.data;

  const rateLimit = isRateLimited(getClientKey(request));
  if (rateLimit.limited) {
    return NextResponse.json(
      {
        ok: false,
        code: "RATE_LIMITED",
        message: "Too many messages in a short time. Please try again later or email directly.",
      },
      { status: 429, headers: { "Retry-After": String(rateLimit.retryAfterSeconds) } },
    );
  }

  const config = getContactEmailConfig();
  if (!config) {
    return NextResponse.json(
      {
        ok: false,
        code: "EMAIL_NOT_CONFIGURED",
        message:
          "Email delivery is not configured on this deployment. Please email directly instead.",
      },
      { status: 503 },
    );
  }

  const payload: ContactMessage = {
    name: values.name,
    email: values.email,
    subject: values.subject,
    message: values.message,
  };

  try {
    const response = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${config.apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: config.from,
        to: [config.to],
        reply_to: payload.email,
        subject: `[Portfolio] ${payload.subject}`,
        text: buildMessageBody(payload),
        html: buildEmailHtml(payload),
      }),
    });

    if (!response.ok) {
      console.error("[contact] Resend request failed:", response.status, await response.text());
      return NextResponse.json(
        {
          ok: false,
          code: "DELIVERY_FAILED",
          message: "The message could not be delivered right now. Please email directly instead.",
        },
        { status: 502 },
      );
    }
  } catch (error) {
    console.error("[contact] Resend request threw:", error);
    return NextResponse.json(
      {
        ok: false,
        code: "DELIVERY_FAILED",
        message: "The message could not be delivered right now. Please email directly instead.",
      },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true, delivery: "email" });
}

export function GET() {
  return NextResponse.json(
    { ok: false, code: "METHOD_NOT_ALLOWED", message: "Use POST to submit the contact form." },
    { status: 405, headers: { Allow: "POST" } },
  );
}
