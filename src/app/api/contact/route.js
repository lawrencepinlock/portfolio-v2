import { NextResponse } from "next/server";
import { profile } from "@/data/profile";
import {
  isEmailProviderConfigured,
  sendContactEmail,
} from "@/lib/email";
import { checkContactRateLimit } from "@/lib/rateLimit";
import { contactSchema, formatZodErrors } from "@/lib/validation";

const MAX_BODY_BYTES = 16 * 1024; // 16 KB

/**
 * POST /api/contact
 *
 * Processing pipeline:
 * 1. Enforce JSON Content-Type and max payload size.
 * 2. Check optional distributed rate limit (Upstash Redis).
 * 3. Validate fields with Zod.
 * 4. Reject honeypot-populated spam submissions without calling the provider.
 * 5. Return 503 explicitly if no email provider is configured.
 * 6. Dispatch via provider abstraction; return 200 only on provider acceptance.
 */
export async function POST(request) {
  const contentType = request.headers.get("content-type") || "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return NextResponse.json(
      { error: "Request must use Content-Type: application/json." },
      { status: 415 }
    );
  }

  let rawBody = "";
  try {
    rawBody = await request.text();
  } catch {
    return NextResponse.json(
      { error: "Unable to read request body." },
      { status: 400 }
    );
  }

  if (Buffer.byteLength(rawBody, "utf8") > MAX_BODY_BYTES) {
    return NextResponse.json(
      { error: "Request payload is too large." },
      { status: 413 }
    );
  }

  let payload;
  try {
    payload = JSON.parse(rawBody);
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  // Optional serverless-safe rate limiting (Upstash Redis REST).
  const rateLimit = await checkContactRateLimit(request);
  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        error: "Too many messages sent. Please wait before trying again.",
        code: "RATE_LIMITED",
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(rateLimit.retryAfterSeconds),
        },
      }
    );
  }

  // Server-side validation.
  const parsed = contactSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Please fix the highlighted fields and try again.",
        code: "VALIDATION_ERROR",
        fieldErrors: formatZodErrors(parsed.error),
      },
      { status: 400 }
    );
  }

  // Honeypot check: reject silently without calling the email provider or faking success.
  if (parsed.data.website && parsed.data.website.trim().length > 0) {
    return NextResponse.json(
      {
        error: "Unable to process submission.",
        code: "SPAM_DETECTED",
      },
      { status: 400 }
    );
  }

  // Never report success when email delivery is not configured.
  if (!isEmailProviderConfigured()) {
    return NextResponse.json(
      {
        error: `Email delivery is currently unavailable. Please contact me directly at ${profile.email}.`,
        code: "PROVIDER_NOT_CONFIGURED",
      },
      { status: 503 }
    );
  }

  const result = await sendContactEmail({
    name: parsed.data.name,
    email: parsed.data.email,
    message: parsed.data.message,
  });

  if (!result.ok) {
    const isUnconfigured = result.code === "PROVIDER_NOT_CONFIGURED";
    return NextResponse.json(
      {
        error: isUnconfigured
          ? `Email delivery is currently unavailable. Please contact me directly at ${profile.email}.`
          : `Unable to send your message right now. Please try again later or email ${profile.email} directly.`,
        code: result.code,
      },
      { status: isUnconfigured ? 503 : 502 }
    );
  }

  return NextResponse.json(
    {
      status: "sent",
      message: "Your message has been sent. Thank you for reaching out!",
    },
    { status: 200 }
  );
}
