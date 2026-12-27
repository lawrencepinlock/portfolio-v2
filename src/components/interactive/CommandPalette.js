"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  Check,
  Copy,
  FileDown,
  FolderGit2,
  Hash,
  Search,
} from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Lightweight Cmd+K / Ctrl+K command palette with zero external dependencies.
 * Supports keyboard navigation (ArrowUp/ArrowDown/Enter/Escape) and quick actions.
 */
export function CommandPalette({
  onClose,
  navItems = [],
  projects = [],
  socials = [],
  email,
  resume,
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef(null);

  const commands = useMemo(() => {
    const items = [];

    for (const nav of navItems) {
      items.push({
        id: `nav-${nav.id}`,
        group: "Sections",
        label: `Go to ${nav.label}`,
        hint: nav.href,
        icon: Hash,
        action: () => {
          onClose();
          router.push(nav.href);
        },
      });
    }

    for (const project of projects) {
      items.push({
        id: `proj-${project.slug}`,
        group: "Case Studies",
        label: project.title,
        hint: project.subtitle,
        icon: FolderGit2,
        action: () => {
          onClose();
          router.push(`/projects/${project.slug}`);
        },
      });
    }

    if (email) {
      items.push({
        id: "action-copy-email",
        group: "Actions",
        label: copied ? "Email Copied!" : "Copy Email Address",
        hint: email,
        icon: copied ? Check : Copy,
        action: async () => {
          try {
            if (navigator?.clipboard?.writeText) {
              await navigator.clipboard.writeText(email);
            }
            setCopied(true);
            setTimeout(() => {
              setCopied(false);
              onClose();
            }, 650);
          } catch {
            onClose();
          }
        },
      });
    }

    if (resume?.available && resume?.href) {
      items.push({
        id: "action-resume",
        group: "Actions",
        label: resume.label || "Download Resume",
        hint: "PDF",
        icon: FileDown,
        action: () => {
          onClose();
          const link = document.createElement("a");
          link.href = resume.href;
          link.download = "";
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        },
      });
    }

    for (const social of socials) {
      items.push({
        id: `social-${social.id}`,
        group: "External",
        label: `Open ${social.label}`,
        hint: social.handle,
        icon: ArrowUpRight,
        action: () => {
          onClose();
          window.open(social.href, "_blank", "noopener,noreferrer");
        },
      });
    }

    return items;
  }, [navItems, projects, socials, email, resume, copied, onClose, router]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (cmd) =>
        cmd.label.toLowerCase().includes(q) ||
        cmd.group.toLowerCase().includes(q) ||
        (cmd.hint && cmd.hint.toLowerCase().includes(q))
    );
  }, [commands, query]);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  const safeIndex =
    filtered.length === 0 ? 0 : Math.min(selectedIndex, filtered.length - 1);

  const handleKeyDown = (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      onClose();
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      if (filtered.length > 0) {
        setSelectedIndex((prev) => (prev + 1) % filtered.length);
      }
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (filtered.length > 0) {
        setSelectedIndex(
          (prev) => (prev - 1 + filtered.length) % filtered.length
        );
      }
    } else if (event.key === "Enter" && filtered[safeIndex]) {
      event.preventDefault();
      filtered[safeIndex].action();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-[12vh] backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        onClick={(event) => event.stopPropagation()}
        onKeyDown={handleKeyDown}
        className="animate-filter-in w-full max-w-lg overflow-hidden rounded-xl border border-line-strong bg-surface shadow-[var(--shadow-terminal)]"
      >
        <div className="flex items-center gap-3 border-b border-line px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-accent-cyan" aria-hidden="true" />
          <label htmlFor="command-palette-input" className="sr-only">
            Search sections, projects, and actions
          </label>
          <input
            ref={inputRef}
            id="command-palette-input"
            type="text"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Jump to section, project, or action..."
            className="min-w-0 flex-1 bg-transparent font-mono text-xs text-fg placeholder:text-fg-muted focus:outline-none sm:text-sm"
          />
          <kbd className="rounded border border-line bg-surface-elevated px-1.5 py-0.5 font-mono text-[10px] text-fg-muted">
            ESC
          </kbd>
        </div>

        <ul
          role="listbox"
          aria-label="Available commands"
          className="max-h-80 overflow-y-auto p-2"
        >
          {filtered.length === 0 ? (
            <li className="px-3 py-6 text-center font-mono text-xs text-fg-muted">
              No matching commands found.
            </li>
          ) : (
            filtered.map((cmd, idx) => {
              const Icon = cmd.icon;
              const isSelected = idx === safeIndex;

              return (
                <li key={cmd.id} role="option" aria-selected={isSelected}>
                  <button
                    type="button"
                    onMouseEnter={() => setSelectedIndex(idx)}
                    onClick={cmd.action}
                    className={cn(
                      "flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left transition-colors",
                      isSelected
                        ? "bg-accent-soft text-fg"
                        : "text-fg-secondary hover:bg-white/5"
                    )}
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <Icon
                        className={cn(
                          "h-4 w-4 shrink-0",
                          isSelected ? "text-accent-cyan" : "text-fg-muted"
                        )}
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-xs font-medium text-fg sm:text-sm">
                          {cmd.label}
                        </p>
                        {cmd.hint && (
                          <p className="truncate font-mono text-[11px] text-fg-muted">
                            {cmd.hint}
                          </p>
                        )}
                      </div>
                    </div>
                    <span className="shrink-0 font-mono text-[10px] tracking-wider text-fg-muted uppercase">
                      {cmd.group}
                    </span>
                  </button>
                </li>
              );
            })
          )}
        </ul>
      </div>
    </div>
  );
}
