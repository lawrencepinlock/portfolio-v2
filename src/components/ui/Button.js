import Link from "next/link";
import { cn } from "@/lib/utils";

const VARIANTS = {
  primary:
    "bg-accent text-white hover:bg-accent-hover border border-accent/60 shadow-[0_1px_0_0_rgba(255,255,255,0.16)_inset]",
  secondary:
    "bg-surface-elevated text-fg border border-line-strong hover:border-accent-border hover:bg-surface-elevated/80",
  ghost:
    "bg-transparent text-fg-secondary border border-transparent hover:text-fg hover:bg-white/5",
  terminal:
    "bg-accent-soft text-accent-cyan border border-accent-border font-mono hover:bg-accent/20 hover:text-fg",
};

const SIZES = {
  sm: "h-9 px-3.5 text-xs gap-1.5",
  md: "h-10 px-4.5 text-sm gap-2",
  lg: "h-11 px-6 text-sm gap-2",
};

/**
 * Shared Button/Link primitive.
 * Automatically renders <Link> for internal routes, <a> for external or hash links,
 * and <button> when no `href` is provided.
 */
export function Button({
  variant = "primary",
  size = "md",
  href,
  external,
  type = "button",
  className,
  children,
  ...props
}) {
  const classes = cn(
    "inline-flex items-center justify-center rounded-lg font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer disabled:pointer-events-none disabled:opacity-50",
    VARIANTS[variant] ?? VARIANTS.primary,
    SIZES[size] ?? SIZES.md,
    className
  );

  if (href) {
    const isExternal = external ?? /^https?:\/\//i.test(href);
    const isInternalRoute = href.startsWith("/") && !href.startsWith("//");

    if (isInternalRoute && !isExternal) {
      return (
        <Link href={href} className={classes} {...props}>
          {children}
        </Link>
      );
    }

    return (
      <a
        href={href}
        className={classes}
        {...(isExternal
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
