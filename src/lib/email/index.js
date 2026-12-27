import { profile } from "@/data/profile";

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function getResendConfig() {
  const apiKey = process.env.RESEND_API_KEY?.trim() || "";
  const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim() || "";
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || profile.email;

  return {
    apiKey,
    fromEmail,
    toEmail,
    configured: Boolean(apiKey && fromEmail && toEmail),
  };
}

/**
 * Indicates whether a server-side email provider is configured.
 * Reads server-only environment variables — never import this in Client Components.
 */
export function isEmailProviderConfigured() {
  return getResendConfig().configured;
}

/**
 * Dispatches a contact message via the active email provider (Resend REST API).
 * Returns `{ ok: true, id }` ONLY after the provider accepts the request.
 */
export async function sendContactEmail({ name, email, message }) {
  const config = getResendConfig();

  if (!config.configured) {
    return {
      ok: false,
      code: "PROVIDER_NOT_CONFIGURED",
      error: "Email delivery provider is not configured.",
    };
  }

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message).replaceAll("\n", "<br />");

  const textBody = [
    "New portfolio contact message",
    "-----------------------------",
    `Name:  ${name}`,
    `Email: ${email}`,
    "",
    message,
  ].join("\n");

  const htmlBody = `
    <div style="font-family: ui-sans-serif, system-ui, sans-serif; color: #18181b; line-height: 1.6;">
      <h2 style="margin: 0 0 12px;">New portfolio contact message</h2>
      <p style="margin: 0 0 4px;"><strong>Name:</strong> ${safeName}</p>
      <p style="margin: 0 0 16px;"><strong>Email:</strong> ${safeEmail}</p>
      <div style="padding: 12px 16px; border: 1px solid #e4e4e7; border-radius: 8px; background: #fafafa;">
        ${safeMessage}
      </div>
    </div>
  `.trim();

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${config.apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: config.fromEmail,
        to: [config.toEmail],
        reply_to: email,
        subject: `Portfolio Inquiry from ${name}`,
        text: textBody,
        html: htmlBody,
      }),
      cache: "no-store",
    });

    const data = await response.json().catch(() => null);

    if (!response.ok || !data?.id) {
      console.error(
        "[contact-email] Provider rejected request:",
        response.status,
        data?.name || "unknown_error"
      );
      return {
        ok: false,
        code: "PROVIDER_ERROR",
        error: "Email provider rejected the message.",
      };
    }

    return { ok: true, id: data.id };
  } catch (error) {
    console.error("[contact-email] Provider request failed:", error?.message);
    return {
      ok: false,
      code: "PROVIDER_ERROR",
      error: "Unable to reach email provider.",
    };
  }
}
