import { z } from "zod";

/**
 * Shared contact-form validation schema.
 * Used on the client for instant feedback and again on the server —
 * never trust client-side validation alone.
 */
export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(80, "Name must be 80 characters or fewer."),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .max(254, "Email is too long.")
    .regex(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, "Please enter a valid email address."),
  subject: z
    .string()
    .trim()
    .min(3, "Please add a short subject.")
    .max(120, "Subject must be 120 characters or fewer."),
  message: z
    .string()
    .trim()
    .min(20, "Please write at least 20 characters so I can respond usefully.")
    .max(5000, "Message must be 5,000 characters or fewer."),
  /** Honeypot field — real visitors never fill this in. */
  website: z.string().max(0, "Spam detected.").optional(),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

export type ContactFieldErrors = Partial<Record<keyof ContactFormValues, string>>;

/** Convert a Zod error into a field-keyed error map suitable for form state. */
export function getFieldErrors(error: z.ZodError<ContactFormValues>): ContactFieldErrors {
  const errors: ContactFieldErrors = {};
  for (const issue of error.issues) {
    const field = issue.path[0];
    if (typeof field === "string" && !(field in errors)) {
      errors[field as keyof ContactFormValues] = issue.message;
    }
  }
  return errors;
}
