"use client";

import React, { useEffect, useState, useCallback, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { personalData } from "@/data/personal";
import {
  Home,
  FolderGit2,
  User,
  Cpu,
  Briefcase,
  GraduationCap,
  Award,
  Download,
  Mail,
  Search,
  X,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";

interface Command {
  id: string;
  label: string;
  description?: string;
  icon: React.ReactNode;
  action: () => void;
  group: string;
}

export const CommandPalette: React.FC = () => {
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const navigate = useCallback((id: string) => {
    setOpen(false);
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
  }, []);

  const commands: Command[] = [
    { id: "go-home",        label: "Home",              icon: <Home className="w-4 h-4" />,         action: () => navigate("hero"),         group: "Navigation" },
    { id: "go-projects",    label: "Projects",     icon: <FolderGit2 className="w-4 h-4" />,   action: () => navigate("projects"),     group: "Navigation" },
    { id: "go-skills",      label: "Skills", icon: <Cpu className="w-4 h-4" />,          action: () => navigate("skills"),       group: "Navigation" },
    { id: "go-about",       label: "About Me",          icon: <User className="w-4 h-4" />,         action: () => navigate("about"),        group: "Navigation" },
    { id: "go-experience",  label: "Training",        icon: <Briefcase className="w-4 h-4" />,    action: () => navigate("experience"),   group: "Navigation" },
    { id: "go-education",   label: "Education",         icon: <GraduationCap className="w-4 h-4" />,action: () => navigate("education"),    group: "Navigation" },
    { id: "go-credentials", label: "Credentials", icon: <Award className="w-4 h-4" />, action: () => navigate("certifications"), group: "Navigation" },
    { id: "go-contact",     label: "Contact",           icon: <Mail className="w-4 h-4" />,         action: () => navigate("contact"),      group: "Navigation" },
    {
      id: "dl-resume",
      label: "Download Resume",
      description: "PDF Curriculum Vitae",
      icon: <Download className="w-4 h-4" />,
      action: () => { setOpen(false); const a = document.createElement("a"); a.href = personalData.resumeUrl; a.download = "Rishabh_Jain_Resume.pdf"; a.click(); },
      group: "Actions",
    },
    {
      id: "open-github",
      label: "GitHub Profile",
      description: personalData.github,
      icon: <GithubIcon className="w-4 h-4" />,
      action: () => { setOpen(false); window.open(personalData.github, "_blank"); },
      group: "Links",
    },
    {
      id: "open-linkedin",
      label: "LinkedIn Profile",
      description: personalData.linkedin,
      icon: <LinkedinIcon className="w-4 h-4" />,
      action: () => { setOpen(false); window.open(personalData.linkedin, "_blank"); },
      group: "Links",
    },
  ];

  const filtered = query
    ? commands.filter(
        (c) =>
          c.label.toLowerCase().includes(query.toLowerCase()) ||
          c.description?.toLowerCase().includes(query.toLowerCase()) ||
          c.group.toLowerCase().includes(query.toLowerCase())
      )
    : commands;

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        if (!open && document.querySelector('[aria-modal="true"]')) return;
        setSelected(0);
        setOpen((v) => !v);
        setQuery("");
      }
      if (e.key === "Escape") setOpen(false);
    };
    const openFromControl = () => {
      setOpen(true);
      setQuery("");
      setSelected(0);
    };
    window.addEventListener("keydown", handler);
    window.addEventListener("open-command-palette", openFromControl);
    return () => {
      window.removeEventListener("keydown", handler);
      window.removeEventListener("open-command-palette", openFromControl);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    previousFocus.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 50);

    const handleDialogKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        "button, input, [href], [tabindex]:not([tabindex='-1'])"
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleDialogKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", handleDialogKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus.current?.focus({ preventScroll: true });
    };
  }, [open]);

  // Reset the selection whenever the query changes. Doing this in the event
  // handler (rather than an effect) avoids the cascading-render warning.
  const handleQueryChange = (value: string) => {
    setQuery(value);
    setSelected(0);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelected((s) => Math.max(0, Math.min(s + 1, filtered.length - 1)));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelected((s) => Math.max(s - 1, 0));
    } else if (e.key === "Enter") {
      filtered[selected]?.action();
    }
  };

  useEffect(() => {
    if (open) dialogRef.current?.querySelector('[data-selected="true"]')?.scrollIntoView({ block: "nearest", behavior: "instant" });
  }, [selected, query, open]);

  const groups = [...new Set(filtered.map((c) => c.group))];

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[200] bg-black/75"
          />

          {/* Palette */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.98, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, scale: 0.98, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-[min(12dvh,6rem)] max-h-[84dvh] overflow-y-auto left-1/2 -translate-x-1/2 z-[201] w-[92vw] max-w-lg"
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            ref={dialogRef}
            onKeyDown={handleKeyDown}
          >
            <div className="rounded-2xl bg-[var(--bg-card)] border border-[var(--border-default)] shadow-[0_24px_70px_rgba(0,0,0,0.85)] overflow-hidden font-sans">
              {/* Search input */}
              <div className="flex items-center gap-3 px-5 py-4 border-b border-[var(--border-subtle)]">
                <Search className="w-4 h-4 text-[var(--text-accent)] shrink-0" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => handleQueryChange(e.target.value)}
                  placeholder="Search or jump to."
                  aria-label="Search portfolio" className="min-w-0 flex-1 bg-transparent text-base text-[var(--text-primary)] font-medium placeholder:text-[var(--text-muted)] outline-none"
                />
                <button type="button" onClick={() => setOpen(false)} aria-label="Close command palette" className="flex min-h-11 min-w-11 items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer transition-colors">
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Commands list */}
              <div className="max-h-[50vh] overflow-y-auto py-2">
                {filtered.length === 0 && (
                  <p className="text-center text-[var(--text-muted)] text-xs py-8">No results found</p>
                )}
                {groups.map((group) => (
                  <div key={group}>
                    <p className="px-5 pt-3 pb-1 text-[10px] font-mono font-semibold uppercase tracking-widest text-[var(--text-accent)]">
                      {group}
                    </p>
                    {filtered
                      .filter((c) => c.group === group)
                      .map((cmd) => {
                        const idx = filtered.findIndex((c) => c.id === cmd.id);
                        return (
                          <button
                            key={cmd.id}
                            data-selected={selected === idx}
                            onClick={cmd.action}
                            onMouseEnter={() => setSelected(idx)}
                            className={`w-full min-h-11 flex items-center gap-3 px-5 py-3 text-left transition-colors cursor-pointer ${
                              selected === idx
                                ? "bg-[var(--accent-primary-muted)] text-[var(--text-accent)] border-l-2 border-[var(--accent-primary)]"
                                : "text-[var(--text-secondary)] hover:bg-[var(--accent-muted)] border-l-2 border-transparent"
                            }`}
                          >
                            <span className="shrink-0">
                              {cmd.icon}
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="text-xs font-semibold uppercase tracking-wide">{cmd.label}</span>
                              {cmd.description && (
                                <span className={`block break-words text-[10px] ${selected === idx ? "text-[var(--text-accent)]/70" : "text-[var(--text-muted)]"}`}>
                                  {cmd.description}
                                </span>
                              )}
                            </span>
                            {selected === idx && (
                              <span className="text-[10px] font-mono text-[var(--text-accent)]">?</span>
                            )}
                          </button>
                        );
                      })}
                  </div>
                ))}
              </div>

              {/* Footer hint */}
              <div className="flex items-center justify-between px-5 py-2.5 border-t border-[var(--border-subtle)] text-[10px] font-mono text-[var(--text-muted)] bg-[var(--bg-primary)]/40">
                <span> navigate � ? select � esc close</span>
                <span>?K</span>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
