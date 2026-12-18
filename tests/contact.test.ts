import { describe, expect, it } from "vitest";
import {
  buildEmailHtml,
  buildMailtoUrl,
  buildMessageBody,
  escapeHtml,
  getContactEmailConfig,
  isContactEmailConfigured,
} from "@/lib/contact";
import {
  contactFormSchema,
  getFieldErrors,
  type ContactFormValues,
} from "@/lib/validation";

const validValues: ContactFormValues = {
  name: "Ada Lovelace",
  email: "ada@example.com",
  subject: "Full-stack role opportunity",
  message: "Hello! I would love to talk about a remote full-stack role on our team.",
  website: "",
};

describe("contactFormSchema", () => {
  it("accepts a well-formed message", () => {
    const result = contactFormSchema.safeParse(validValues);
    expect(result.success).toBe(true);
  });

  it("normalises and trims fields", () => {
    const result = contactFormSchema.parse({
      ...validValues,
      name: "  Ada Lovelace  ",
      email: "  ADA@Example.com ",
      subject: "  Role opportunity  ",
      message: `  ${validValues.message}  `,
    });

    expect(result.name).toBe("Ada Lovelace");
    expect(result.email).toBe("ada@example.com");
    expect(result.subject).toBe("Role opportunity");
    expect(result.message).toBe(validValues.message);
  });

  it("rejects an invalid email address", () => {
    const result = contactFormSchema.safeParse({ ...validValues, email: "not-an-email" });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(getFieldErrors(result.error).email).toMatch(/valid email/i);
    }
  });

  it("rejects a too-short name and subject", () => {
    const result = contactFormSchema.safeParse({ ...validValues, name: "A", subject: "Hi" });
    expect(result.success).toBe(false);
    if (!result.success) {
      const errors = getFieldErrors(result.error);
      expect(errors.name).toBeDefined();
      expect(errors.subject).toBeDefined();
    }
  });

  it("rejects a message shorter than 20 characters", () => {
    const result = contactFormSchema.safeParse({ ...validValues, message: "Too short" });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(getFieldErrors(result.error).message).toMatch(/at least 20/i);
    }
  });

  it("rejects a message over 5000 characters", () => {
    const result = contactFormSchema.safeParse({ ...validValues, message: "a".repeat(5001) });
    expect(result.success).toBe(false);
  });

  it("rejects a filled honeypot", () => {
    const result = contactFormSchema.safeParse({ ...validValues, website: "https://spam.example" });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(getFieldErrors(result.error).website).toBeDefined();
    }
  });

  it("collects the first error per field only", () => {
    const result = contactFormSchema.safeParse({
      name: "",
      email: "bad",
      subject: "",
      message: "short",
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      const errors = getFieldErrors(result.error);
      expect(Object.keys(errors).sort()).toEqual(["email", "message", "name", "subject"]);
    }
  });
});

describe("contact helpers", () => {
  it("builds a prefilled mailto URL with encoded content", () => {
    const url = buildMailtoUrl(
      { name: "Ada", email: "ada@example.com", subject: "Hello there", message: "Line one & line two" },
      "inbox@example.com",
    );

    expect(url.startsWith("mailto:inbox@example.com?")).toBe(true);
    const params = new URLSearchParams(url.split("?")[1]);
    expect(params.get("subject")).toBe("[Portfolio] Hello there");
    expect(params.get("body")).toContain("Name: Ada");
    expect(params.get("body")).toContain("Line one & line two");
  });

  it("includes name, email and message in the plain-text body", () => {
    const body = buildMessageBody(validValues);
    expect(body).toContain(`Name: ${validValues.name}`);
    expect(body).toContain(`Email: ${validValues.email}`);
    expect(body).toContain(validValues.message);
  });

  it("escapes HTML special characters", () => {
    expect(escapeHtml(`<script>alert("x")</script> & 'quoted'`)).toBe(
      "&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt; &amp; &#39;quoted&#39;",
    );
  });

  it("renders HTML email content without injecting raw markup", () => {
    const html = buildEmailHtml({
      ...validValues,
      name: "<b>Ada</b>",
      message: "First line\nSecond line <script>alert(1)</script>",
    });

    expect(html).not.toContain("<b>Ada</b>");
    expect(html).not.toContain("<script>");
    expect(html).toContain("&lt;b&gt;Ada&lt;/b&gt;");
    expect(html).toContain("First line<br />Second line");
  });
});

describe("contact email configuration", () => {
  it("is disabled when environment variables are absent", () => {
    const previous = {
      key: process.env.RESEND_API_KEY,
      to: process.env.CONTACT_TO_EMAIL,
      from: process.env.CONTACT_FROM_EMAIL,
    };

    delete process.env.RESEND_API_KEY;
    delete process.env.CONTACT_TO_EMAIL;
    delete process.env.CONTACT_FROM_EMAIL;

    try {
      expect(getContactEmailConfig()).toBeNull();
      expect(isContactEmailConfigured()).toBe(false);
    } finally {
      if (previous.key !== undefined) process.env.RESEND_API_KEY = previous.key;
      if (previous.to !== undefined) process.env.CONTACT_TO_EMAIL = previous.to;
      if (previous.from !== undefined) process.env.CONTACT_FROM_EMAIL = previous.from;
    }
  });

  it("is enabled only when API key, sender and recipient are all present", () => {
    const previous = {
      key: process.env.RESEND_API_KEY,
      to: process.env.CONTACT_TO_EMAIL,
      from: process.env.CONTACT_FROM_EMAIL,
    };

    process.env.RESEND_API_KEY = "re_test_key";
    process.env.CONTACT_FROM_EMAIL = "Portfolio <contact@example.com>";
    delete process.env.CONTACT_TO_EMAIL;

    try {
      // Recipient falls back to the site owner's address.
      expect(getContactEmailConfig()).toEqual({
        apiKey: "re_test_key",
        to: "zweshinnthanthtun256@gmail.com",
        from: "Portfolio <contact@example.com>",
      });

      delete process.env.RESEND_API_KEY;
      expect(getContactEmailConfig()).toBeNull();
    } finally {
      if (previous.key === undefined) delete process.env.RESEND_API_KEY;
      else process.env.RESEND_API_KEY = previous.key;
      if (previous.to === undefined) delete process.env.CONTACT_TO_EMAIL;
      else process.env.CONTACT_TO_EMAIL = previous.to;
      if (previous.from === undefined) delete process.env.CONTACT_FROM_EMAIL;
      else process.env.CONTACT_FROM_EMAIL = previous.from;
    }
  });
});
