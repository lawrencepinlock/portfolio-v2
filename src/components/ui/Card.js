import { cn } from "@/lib/utils";

/**
 * Shared dark surface container.
 * Use variant="terminal" with `title` for CLI / API contract windows.
 */
export function Card({
  as: Component = "div",
  variant = "default",
  interactive = false,
  title,
  headerRight,
  className,
  children,
  ...props
}) {
  const isTerminal = variant === "terminal";

  return (
    <Component
      className={cn(
        "rounded-xl border border-line bg-surface shadow-[var(--shadow-card)]",
        variant === "elevated" && "bg-surface-elevated border-line-strong",
        isTerminal && "overflow-hidden shadow-[var(--shadow-terminal)]",
        interactive &&
          "transition-colors duration-200 hover:border-accent-border hover:bg-surface-elevated/70",
        className
      )}
      {...props}
    >
      {isTerminal && (
        <div className="flex items-center justify-between border-b border-line bg-surface-elevated/90 px-4 py-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]/90" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]/90" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]/90" />
          </div>
          {title && (
            <span className="font-mono text-xs text-fg-muted">{title}</span>
          )}
          <div className="min-w-[2.75rem] text-right">{headerRight}</div>
        </div>
      )}
      {children}
    </Component>
  );
}
