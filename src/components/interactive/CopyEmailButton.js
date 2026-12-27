"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Copies an email address to the clipboard with visual and screen-reader feedback.
 * Falls back to a temporary textarea + execCommand when navigator.clipboard is unavailable.
 */
export function CopyEmailButton({ email, className }) {
  const [status, setStatus] = useState("idle"); // "idle" | "copied" | "error"
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const scheduleReset = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    timerRef.current = setTimeout(() => setStatus("idle"), 2000);
  };

  const handleCopy = async () => {
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
        setStatus("copied");
        scheduleReset();
        return;
      }

      // Graceful fallback for older browsers or restricted clipboard contexts.
      const textarea = document.createElement("textarea");
      textarea.value = email;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      const succeeded = document.execCommand("copy");
      document.body.removeChild(textarea);

      setStatus(succeeded ? "copied" : "error");
      scheduleReset();
    } catch {
      setStatus("error");
      scheduleReset();
    }
  };

  return (
    <span className="inline-flex items-center gap-2">
      <button
        type="button"
        onClick={handleCopy}
        aria-label={
          status === "copied"
            ? "Email address copied"
            : `Copy email address ${email}`
        }
        className={cn(
          "inline-flex cursor-pointer items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-[11px] font-medium transition-colors",
          status === "copied"
            ? "border-status-ok/40 bg-status-ok/10 text-status-ok"
            : status === "error"
              ? "border-status-err/40 bg-status-err/10 text-status-err"
              : "border-line bg-surface-elevated text-fg-secondary hover:border-accent-border hover:text-fg",
          className
        )}
      >
        {status === "copied" ? (
          <>
            <Check className="h-3 w-3" aria-hidden="true" />
            <span>Copied</span>
          </>
        ) : status === "error" ? (
          <span>Copy unavailable</span>
        ) : (
          <>
            <Copy className="h-3 w-3" aria-hidden="true" />
            <span>Copy</span>
          </>
        )}
      </button>

      <span className="sr-only" aria-live="polite">
        {status === "copied"
          ? `${email} copied to clipboard.`
          : status === "error"
            ? "Clipboard unavailable. Please copy the email manually."
            : ""}
      </span>
    </span>
  );
}
