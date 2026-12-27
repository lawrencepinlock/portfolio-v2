"use client";

import { useRef, useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { contactSchema, formatZodErrors } from "@/lib/validation";

const INITIAL_VALUES = {
  name: "",
  email: "",
  message: "",
  website: "", // Honeypot field — stays empty for human visitors
};

/**
 * Accessible contact form backed by POST /api/contact.
 * Shares contactSchema with the server, blocks duplicate submissions,
 * and surfaces honest unavailable/error feedback if email delivery is unset.
 */
export function ContactForm({ fallbackEmail }) {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [fieldErrors, setFieldErrors] = useState({});
  const [status, setStatus] = useState("idle"); // "idle" | "submitting" | "success" | "unavailable" | "error"
  const [feedback, setFeedback] = useState("");
  const submittingRef = useRef(false);

  const isSubmitting = status === "submitting";

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));

    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }

    if (status === "error" || status === "success" || status === "unavailable") {
      setStatus("idle");
      setFeedback("");
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    // Synchronous ref guard prevents rapid double-clicks from firing two requests.
    if (submittingRef.current) {
      return;
    }

    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      setFieldErrors(formatZodErrors(parsed.error));
      setStatus("error");
      setFeedback("Please review the highlighted fields and try again.");
      return;
    }

    submittingRef.current = true;
    setStatus("submitting");
    setFieldErrors({});
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(parsed.data),
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok) {
        setStatus("success");
        setFeedback(
          data.message || "Your message has been sent. Thank you for reaching out!"
        );
        setValues(INITIAL_VALUES);
        return;
      }

      if (response.status === 400 && data.fieldErrors) {
        setFieldErrors(data.fieldErrors);
      }

      if (response.status === 503 || data.code === "PROVIDER_NOT_CONFIGURED") {
        setStatus("unavailable");
        setFeedback(
          data.error ||
            `Email delivery is currently unavailable. Please email ${fallbackEmail} directly.`
        );
        return;
      }

      setStatus("error");
      setFeedback(
        data.error ||
          `Unable to send your message right now. Please email ${fallbackEmail} directly.`
      );
    } catch {
      setStatus("error");
      setFeedback(
        `Network error while sending your message. Please try again or email ${fallbackEmail} directly.`
      );
    } finally {
      submittingRef.current = false;
    }
  };

  const inputBaseClass =
    "w-full rounded-lg border bg-canvas px-3.5 py-2.5 text-sm text-fg placeholder:text-fg-muted transition-colors focus:border-accent-cyan focus:outline-none disabled:opacity-60";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {/* Visually hidden honeypot field */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          value={values.website}
          onChange={handleChange}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="contact-name"
          className="block font-mono text-xs font-medium text-fg-secondary"
        >
          Name
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          required
          autoComplete="name"
          disabled={isSubmitting}
          value={values.name}
          onChange={handleChange}
          placeholder="Your name"
          aria-invalid={Boolean(fieldErrors.name)}
          aria-describedby={fieldErrors.name ? "contact-name-error" : undefined}
          className={cn(
            inputBaseClass,
            fieldErrors.name ? "border-status-err" : "border-line"
          )}
        />
        {fieldErrors.name && (
          <p
            id="contact-name-error"
            role="alert"
            className="text-xs text-status-err"
          >
            {fieldErrors.name}
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="contact-email"
          className="block font-mono text-xs font-medium text-fg-secondary"
        >
          Email
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          disabled={isSubmitting}
          value={values.email}
          onChange={handleChange}
          placeholder="you@example.com"
          aria-invalid={Boolean(fieldErrors.email)}
          aria-describedby={
            fieldErrors.email ? "contact-email-error" : undefined
          }
          className={cn(
            inputBaseClass,
            fieldErrors.email ? "border-status-err" : "border-line"
          )}
        />
        {fieldErrors.email && (
          <p
            id="contact-email-error"
            role="alert"
            className="text-xs text-status-err"
          >
            {fieldErrors.email}
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <label
            htmlFor="contact-message"
            className="block font-mono text-xs font-medium text-fg-secondary"
          >
            Message
          </label>
          <span className="font-mono text-[11px] text-fg-muted">
            {values.message.length}/2000
          </span>
        </div>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          disabled={isSubmitting}
          value={values.message}
          onChange={handleChange}
          placeholder="Tell me about the role, API integration, or project you'd like to discuss..."
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={
            fieldErrors.message ? "contact-message-error" : undefined
          }
          className={cn(
            inputBaseClass,
            "resize-y",
            fieldErrors.message ? "border-status-err" : "border-line"
          )}
        />
        {fieldErrors.message && (
          <p
            id="contact-message-error"
            role="alert"
            className="text-xs text-status-err"
          >
            {fieldErrors.message}
          </p>
        )}
      </div>

      {/* Status feedback banner */}
      {feedback && (
        <div
          role={status === "success" ? "status" : "alert"}
          aria-live="polite"
          className={cn(
            "flex items-start gap-2.5 rounded-lg border px-3.5 py-3 text-xs leading-relaxed",
            status === "success" &&
              "border-status-ok/35 bg-status-ok/10 text-status-ok",
            status === "unavailable" &&
              "border-status-warn/35 bg-status-warn/10 text-status-warn",
            status === "error" &&
              "border-status-err/35 bg-status-err/10 text-status-err"
          )}
        >
          {status === "success" ? (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          ) : (
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          )}
          <span>{feedback}</span>
        </div>
      )}

      <Button
        type="submit"
        variant="primary"
        size="md"
        disabled={isSubmitting}
        className="w-full"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>Sending...</span>
          </>
        ) : (
          <>
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>Send Message</span>
          </>
        )}
      </Button>
    </form>
  );
}
