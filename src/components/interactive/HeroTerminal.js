"use client";

import { useRef, useState } from "react";
import { Terminal } from "lucide-react";
import { Card } from "@/components/ui/Card";

const QUICK_COMMANDS = [
  "help",
  "whoami",
  "skills",
  "experience",
  "projects",
  "contact",
  "clear",
];

function buildInitialHistory(profile) {
  return [
    {
      id: "init-1",
      command: "whoami",
      lines: [
        `${profile.name} — ${profile.role}`,
        "REST APIs · gRPC microservices · Financial platforms",
      ],
    },
    {
      id: "init-2",
      command: "help",
      lines: [
        "Available commands: whoami, skills, experience, projects, contact, clear",
        "Click a shortcut below or type a command and press Enter.",
      ],
    },
  ];
}

function runCommand(rawInput, { profile, skillCategories, experiences, projects }) {
  const cmd = rawInput.trim().toLowerCase();

  switch (cmd) {
    case "help":
      return [
        "whoami      — role and core specialization",
        "skills      — backend, API, frontend & tools",
        "experience  — work history timeline",
        "projects    — portfolio repositories & case studies",
        "contact     — email, location, and profile links",
        "clear       — reset terminal output",
      ];
    case "whoami":
      return [
        `${profile.name} — ${profile.role}`,
        `Location: ${profile.location}`,
        profile.shortBio,
      ];
    case "skills":
    case "stack":
      return skillCategories.map(
        (cat) => `${cat.title}: ${cat.skills.join(", ")}`
      );
    case "experience":
    case "exp":
      return experiences.map(
        (item) => `${item.period}  |  ${item.role} @ ${item.company}`
      );
    case "projects":
      return projects.map(
        (proj) => `${proj.index}  ${proj.title} — ${proj.type} (/projects/${proj.slug})`
      );
    case "contact":
      return [
        `Email:    ${profile.email}`,
        `Location: ${profile.location}`,
        ...profile.socials.map((s) => `${s.label}: ${s.href}`),
      ];
    default:
      return [
        `Command not found: "${cmd}". Type "help" to see available commands.`,
      ];
  }
}

/**
 * Lightweight, keyboard-accessible interactive hero terminal.
 * Supports clickable quick commands (mobile-friendly), text input,
 * and Up/Down command history.
 */
export function HeroTerminal({
  profile,
  skillCategories = [],
  experiences = [],
  projects = [],
}) {
  const [history, setHistory] = useState(() => buildInitialHistory(profile));
  const [input, setInput] = useState("");
  const [pastCommands, setPastCommands] = useState(["whoami", "help"]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const counterRef = useRef(0);
  const outputRef = useRef(null);

  const execute = (rawCommand) => {
    const trimmed = rawCommand.trim();
    if (!trimmed) return;

    if (trimmed.toLowerCase() === "clear") {
      setHistory([]);
      setInput("");
      setHistoryIndex(-1);
      return;
    }

    const lines = runCommand(trimmed, {
      profile,
      skillCategories,
      experiences,
      projects,
    });

    counterRef.current += 1;
    const entry = {
      id: `cmd-${counterRef.current}`,
      command: trimmed,
      lines,
    };

    setHistory((prev) => [...prev.slice(-5), entry]);
    setPastCommands((prev) => [trimmed, ...prev.slice(0, 14)]);
    setInput("");
    setHistoryIndex(-1);

    requestAnimationFrame(() => {
      if (outputRef.current) {
        outputRef.current.scrollTop = outputRef.current.scrollHeight;
      }
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    execute(input);
  };

  const handleKeyDown = (event) => {
    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (pastCommands.length === 0) return;
      const nextIndex = Math.min(historyIndex + 1, pastCommands.length - 1);
      setHistoryIndex(nextIndex);
      setInput(pastCommands[nextIndex]);
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInput("");
        return;
      }
      const nextIndex = historyIndex - 1;
      setHistoryIndex(nextIndex);
      setInput(pastCommands[nextIndex]);
    }
  };

  return (
    <Card
      variant="terminal"
      title="lawrence@dev:~"
      headerRight={
        <Terminal
          className="ml-auto h-3.5 w-3.5 text-fg-muted"
          aria-hidden="true"
        />
      }
    >
      <div className="flex flex-col font-mono text-xs leading-relaxed">
        {/* Scrollable output log */}
        <div
          ref={outputRef}
          aria-live="polite"
          className="max-h-60 min-h-[13.5rem] space-y-3 overflow-y-auto p-5 sm:p-6"
        >
          {history.length === 0 ? (
            <p className="text-fg-muted">
              Terminal cleared. Type &quot;help&quot; or select a command below.
            </p>
          ) : (
            history.map((entry) => (
              <div key={entry.id} className="space-y-1">
                <p className="text-fg-muted">
                  <span className="text-accent-cyan">~</span>{" "}
                  <span className="text-status-ok">$</span>{" "}
                  <span className="text-fg">{entry.command}</span>
                </p>
                <div className="space-y-0.5 pl-4 text-fg-secondary">
                  {entry.lines.map((line, i) => (
                    <p key={`${entry.id}-${i}`} className="break-words">
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Interactive prompt input */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 border-t border-line bg-surface-elevated/40 px-5 py-3"
        >
          <label htmlFor="hero-terminal-input" className="sr-only">
            Enter a terminal command
          </label>
          <span aria-hidden="true" className="flex shrink-0 items-center gap-1">
            <span className="text-accent-cyan">~</span>{" "}
            <span className="text-status-ok">$</span>
            {input.length === 0 && (
              <span className="animate-cursor-blink inline-block h-3.5 w-1.5 bg-accent-cyan/90 align-middle" />
            )}
          </span>
          <input
            id="hero-terminal-input"
            type="text"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="type a command (e.g. skills)"
            autoComplete="off"
            spellCheck={false}
            className="min-w-0 flex-1 bg-transparent text-xs text-fg placeholder:text-fg-muted focus:outline-none"
          />
          <button
            type="submit"
            className="shrink-0 cursor-pointer rounded border border-line bg-surface px-2 py-0.5 text-[10px] text-fg-secondary transition-colors hover:border-accent-border hover:text-fg"
          >
            Run
          </button>
        </form>

        {/* Mobile-friendly quick command shortcuts */}
        <div
          aria-label="Quick terminal commands"
          className="flex flex-wrap gap-1.5 border-t border-line px-5 py-3"
        >
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => execute(cmd)}
              className="cursor-pointer rounded border border-line bg-canvas/60 px-2 py-1 text-[11px] text-fg-secondary transition-colors hover:border-accent-border hover:text-accent-cyan"
            >
              {cmd}
            </button>
          ))}
        </div>
      </div>
    </Card>
  );
}
