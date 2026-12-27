"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * Lightweight scroll-reveal wrapper powered by IntersectionObserver + CSS transitions.
 * Flips a data attribute directly on the DOM node to avoid React re-renders during scroll.
 * Children passed from Server Components continue to render on the server.
 */
export function RevealOnScroll({
  as: Component = "div",
  delay = 0,
  direction = "up",
  once = false,
  threshold = 0.,
  className,
  style,
  children,
  ...props
}) {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      element.dataset.revealState = "visible";
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.dataset.revealState = "visible";
            if (once) {
              observer.unobserve(entry.target);
            }
          } else if (!once) {
            entry.target.dataset.revealState = "hidden";
          }
        }
      },
      {
        threshold,
        rootMargin: "0px 0px -36px 0px",
      }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [once, threshold]);

  return (
    <Component
      ref={ref}
      data-reveal-direction={direction}
      data-reveal-state="hidden"
      className={cn("reveal-on-scroll", className)}
      style={{
        "--reveal-delay": `${delay}ms`,
        ...style,
      }}
      {...props}
    >
      {children}
    </Component>
  );
}
