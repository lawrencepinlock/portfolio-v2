import { FileDown } from "lucide-react";
import { Button } from "@/components/ui/Button";

/**
 * Prepared resume download button.
 * Intentionally renders nothing while `resume.available` is false so the UI
 * never exposes a broken /Lawrence-Pinlac-Resume.pdf link before the PDF exists.
 */
export function ResumeButton({
  resume,
  variant = "secondary",
  size = "sm",
  className,
}) {
  if (!resume?.available || !resume?.href) {
    return null;
  }

  return (
    <Button
      href={resume.href}
      external={false}
      download
      variant={variant}
      size={size}
      className={className}
    >
      <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
      <span>{resume.label || "Download Resume"}</span>
    </Button>
  );
}
