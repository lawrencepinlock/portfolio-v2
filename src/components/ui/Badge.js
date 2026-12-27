import { cn } from "@/lib/utils";

const VARIANTS = {
  default: "bg-surface-elevated text-fg-secondary border-line",
  backend: "bg-accent-soft text-accent-cyan border-accent-border",
  api: "bg-sky-500/10 text-sky-700 border-sky-600/30 dark:text-sky-300 dark:border-sky-400/30",
  frontend:
    "bg-indigo-500/10 text-indigo-700 border-indigo-600/30 dark:text-indigo-300 dark:border-indigo-400/30",
  tool: "bg-surface-elevated text-fg-muted border-line",
  status: "bg-status-ok/10 text-status-ok border-status-ok/30",
};

/**
 * Compact monospace badge used for tech stack tags, protocols, and status pills.
 */
export function Badge({
  variant = "default",
  dot = false,
  className,
  children,
  ...props
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-xs font-medium tracking-tight transition-colors",
        VARIANTS[variant] ?? VARIANTS.default,
        className
      )}
      {...props}
    >
      {dot && (
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 rounded-full bg-status-ok animate-status-pulse"
        />
      )}
      {children}
    </span>
  );
}
