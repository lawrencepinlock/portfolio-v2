import { cn } from "@/lib/utils";

/**
 * Consistent section header with monospace index, Geist display heading,
 * optional description, and optional right-aligned action slot.
 */
export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  action,
  className,
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between",
        className
      )}
    >
      <div className="max-w-2xl">
        {(index || eyebrow) && (
          <p className="mb-2.5 flex items-center gap-2 font-mono text-xs tracking-wider text-accent-cyan uppercase">
            {index && <span className="text-fg-muted">{index}</span>}
            {index && eyebrow && (
              <span aria-hidden="true" className="text-line-strong">
                /
              </span>
            )}
            {eyebrow && <span>{eyebrow}</span>}
          </p>
        )}
        <h2 className="text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
          {title}
        </h2>
        {description && (
          <p className="mt-2.5 text-sm leading-relaxed text-fg-secondary sm:text-base">
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
