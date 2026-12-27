"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Command, Menu, X } from "lucide-react";
import { CommandPalette } from "@/components/interactive/CommandPalette";
import { ThemeToggle } from "@/components/interactive/ThemeToggle";
import { ResumeButton } from "@/components/ui/ResumeButton";
import { cn } from "@/lib/utils";

/**
 * Sticky, responsive, keyboard-accessible navigation bar.
 * Includes active section indicator transitions and Cmd/Ctrl+K CommandPalette.
 */
export function Navbar({
  brand,
  items = [],
  resume,
  projects = [],
  socials = [],
  email,
}) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [activeId, setActiveId] = useState("");
  const [scrolled, setScrolled] = useState(false);

  // Subtle surface elevation once the visitor scrolls past the top edge.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track the currently visible section on the home page with IntersectionObserver.
  useEffect(() => {
    if (pathname !== "/" || items.length === 0) {
      return;
    }

    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    if (sections.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -60% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname, items]);

  // Global Cmd+K / Ctrl+K shortcut for CommandPalette.
  useEffect(() => {
    const onGlobalKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setMenuOpen(false);
        setPaletteOpen((prev) => !prev);
      }
    };

    window.addEventListener("keydown", onGlobalKeyDown);
    return () => window.removeEventListener("keydown", onGlobalKeyDown);
  }, []);

  // Allow keyboard users to dismiss the mobile navigation menu with Escape.
  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const handleLinkClick = (id) => {
    setMenuOpen(false);
    if (pathname === "/" && id) {
      setActiveId(id);
    }
  };

  const currentActiveId = pathname === "/" ? activeId : "";

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-colors duration-200",
        scrolled || menuOpen
          ? "border-line bg-canvas/90 backdrop-blur-md"
          : "border-transparent bg-canvas/70 backdrop-blur-sm"
      )}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 sm:px-8"
      >
        <Link
          href="/"
          onClick={() => handleLinkClick("")}
          className="font-mono text-sm font-semibold tracking-tight text-fg transition-colors hover:text-accent-cyan"
        >
          {brand}
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-1 md:flex">
          <ul className="flex items-center gap-1">
            {items.map((item) => {
              const isActive = currentActiveId === item.id;
              return (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    onClick={() => handleLinkClick(item.id)}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "relative rounded-md px-3 py-2 font-mono text-xs transition-all duration-200",
                      isActive
                        ? "bg-accent-soft text-accent-cyan"
                        : "text-fg-secondary hover:bg-fg/5 hover:text-fg"
                    )}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-x-3 bottom-0.5 h-0.5 rounded-full bg-accent-cyan transition-all duration-200",
                        isActive ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
                      )}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="ml-2 flex items-center gap-2 border-l border-line pl-3">
            <ThemeToggle />

            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open command palette (Ctrl+K)"
              className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-md border border-line bg-surface px-2.5 font-mono text-[11px] text-fg-secondary transition-colors hover:border-accent-border hover:text-fg"
            >
              <Command className="h-3 w-3 text-accent-cyan" aria-hidden="true" />
              <kbd className="text-[10px]">K</kbd>
            </button>

            {resume?.available && (
              <ResumeButton resume={resume} variant="terminal" size="sm" />
            )}
          </div>
        </div>

        {/* Mobile actions */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle className="h-9 w-9" />

          <button
            type="button"
            onClick={() => setPaletteOpen(true)}
            aria-label="Open command palette"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-line text-fg-secondary transition-colors hover:border-line-strong hover:text-fg"
          >
            <Command className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-line text-fg-secondary transition-colors hover:border-line-strong hover:text-fg"
          >
            {menuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-line bg-canvas/95 backdrop-blur-md md:hidden"
        >
          <ul className="mx-auto flex max-w-6xl flex-col gap-1 px-6 py-4 sm:px-8">
            {items.map((item) => {
              const isActive = currentActiveId === item.id;
              return (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    onClick={() => handleLinkClick(item.id)}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "block rounded-md px-3 py-2.5 font-mono text-sm transition-colors",
                      isActive
                        ? "bg-accent-soft text-accent-cyan"
                        : "text-fg-secondary hover:bg-fg/5 hover:text-fg"
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}

            {resume?.available && (
              <li className="mt-2 border-t border-line pt-3">
                <ResumeButton
                  resume={resume}
                  variant="terminal"
                  size="md"
                  className="w-full"
                />
              </li>
            )}
          </ul>
        </div>
      )}

      {paletteOpen && (
        <CommandPalette
          onClose={() => setPaletteOpen(false)}
          navItems={items}
          projects={projects}
          socials={socials}
          email={email}
          resume={resume}
        />
      )}
    </header>
  );
}
