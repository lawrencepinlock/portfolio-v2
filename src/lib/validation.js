import { z } from "zod";

/**
 * Shared Zod v4 validation schema for contact submissions.
 * Used identically on the server (POST /api/contact) and client (ContactForm).
 */
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { error: "Please enter at least 2 characters for your name." })
    .max(100, { error: "Name must be 100 characters or fewer." }),
  email: z
    .string()
    .trim()
    .min(1, { error: "Please enter your email address." })
    .max(254, { error: "Email address is too long." })
    .pipe(z.email({ error: "Please enter a valid email address." })),
  message: z
    .string()
    .trim()
    .min(10, { error: "Please enter a message of at least 10 characters." })
    .max(2000, { error: "Message must be 2,000 characters or fewer." }),
  // Honeypot field: hidden from human visitors; bots often populate it.
  website: z.string().max(200).optional().default(""),
});

/**
 * Converts a ZodError into a flat { [fieldName]: firstErrorMessage } map.
 */
export function formatZodErrors(zodError) {
  const fieldErrors = {};

  for (const issue of zodError.issues) {
    const field = issue.path[0];
    if (typeof field === "string" && !fieldErrors[field]) {
      fieldErrors[field] = issue.message;
    }
  }

  return fieldErrors;
}
