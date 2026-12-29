"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Code2,
  Copy,
  ExternalLink,
  FileText,
  Layers,
  Mail,
  Phone,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import {
  LENS_OPTIONS,
  NAV_ITEMS,
  PROJECTS,
  SITE_CONFIG,
  type LensId,
  type ProjectItem,
} from "@/data/portfolio";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectLens: (lens: LensId) => void;
  onOpenProject: (project: ProjectItem) => void;
  onCopy: (text: string, label: string) => void;
  onOpenResume: () => void;
  activeLens: LensId;
}

interface CommandItem {
  id: string;
  group: string;
  label: string;
  meta: string;
  icon: "nav" | "lens" | "project" | "copy" | "link" | "resume";
  action: () => void;
}

export function CommandPalette({
  open,
  onClose,
  onSelectLens,
  onOpenProject,
  onCopy,
  onOpenResume,
  activeLens,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const commands = useMemo<CommandItem[]>(() => {
    const items: CommandItem[] = [];

    LENS_OPTIONS.forEach((lens) => {
      items.push({
        id: `lens-${lens.id}`,
        group: "Switch Recruiter Lens",
        label: lens.label,
        meta: activeLens === lens.id ? "Active" : `?lens=${lens.id}`,
        icon: "lens",
        action: () => {
          onSelectLens(lens.id);
          onClose();
        },
      });
    });

    NAV_ITEMS.forEach((nav) => {
      items.push({
        id: `nav-${nav.href}`,
        group: "Jump to Section",
        label: nav.label,
        meta: nav.href,
        icon: "nav",
        action: () => {
          const el = document.querySelector(nav.href);
          if (el) el.scrollIntoView({ behavior: "smooth" });
          onClose();
        },
      });
    });

    PROJECTS.forEach((proj) => {
      items.push({
        id: `proj-${proj.id}`,
        group: "Open Project Case Study",
        label: proj.title,
        meta: proj.status,
        icon: "project",
        action: () => {
          onOpenProject(proj);
          onClose();
        },
      });
    });

    items.push(
      {
        id: "act-resume",
        group: "Quick Actions",
        label: "Preview / Download Resume",
        meta: "PDF",
        icon: "resume",
        action: () => {
          onOpenResume();
          onClose();
        },
      },
      {
        id: "act-email",
        group: "Quick Actions",
        label: "Copy Email Address",
        meta: SITE_CONFIG.email,
        icon: "copy",
        action: () => {
          onCopy(SITE_CONFIG.email, "Email copied to clipboard");
          onClose();
        },
      },
      {
        id: "act-phone",
        group: "Quick Actions",
        label: "Copy Phone Number",
        meta: SITE_CONFIG.phone,
        icon: "copy",
        action: () => {
          onCopy(SITE_CONFIG.phone, "Phone number copied to clipboard");
          onClose();
        },
      },
      {
        id: "act-github",
        group: "External Profiles",
        label: "Open GitHub (cs-abhishek)",
        meta: "github.com",
        icon: "link",
        action: () => {
          window.open(SITE_CONFIG.github, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "act-linkedin",
        group: "External Profiles",
        label: "Open LinkedIn (csabhii)",
        meta: "linkedin.com",
        icon: "link",
        action: () => {
          window.open(SITE_CONFIG.linkedin, "_blank", "noopener,noreferrer");
          onClose();
        },
      }
    );

    return items;
  }, [activeLens, onClose, onCopy, onOpenProject, onOpenResume, onSelectLens]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.meta.toLowerCase().includes(q) ||
        c.group.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    const timer = setTimeout(() => inputRef.current?.focus(), 40);
    return () => clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((i) =>
          filtered.length ? (i - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].action();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, filtered, onClose, open]);

  const renderIcon = (icon: CommandItem["icon"], id: string) => {
    if (id === "act-email") return <Mail className="h-4 w-4 text-cyan-300" />;
    if (id === "act-phone") return <Phone className="h-4 w-4 text-emerald-300" />;
    switch (icon) {
      case "lens":
        return <Sparkles className="h-4 w-4 text-indigo-300" />;
      case "project":
        return <Layers className="h-4 w-4 text-cyan-300" />;
      case "copy":
        return <Copy className="h-4 w-4 text-emerald-300" />;
      case "resume":
        return <FileText className="h-4 w-4 text-cyan-300" />;
      case "link":
        return <ExternalLink className="h-4 w-4 text-slate-300" />;
      default:
        return <Code2 className="h-4 w-4 text-slate-300" />;
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-[100] flex items-start justify-center bg-black/70 px-4 pt-[10vh] backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/15 bg-[#090D1A]/92 shadow-[0_32px_90px_-12px_rgba(0,0,0,0.9),0_0_50px_rgba(56,189,248,0.12)] backdrop-blur-2xl"
          >
            {/* Input row */}
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-cyan-300" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to project, switch lens, copy contact, open resume…"
                className="w-full bg-transparent text-sm text-[#F1F5F9] placeholder:text-slate-500 focus:outline-none"
                aria-label="Search commands"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="rounded-lg border border-white/10 p-1 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-[55vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-sm text-slate-400">
                  No matching commands for &ldquo;{query}&rdquo;.
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const showGroup = idx === 0 || filtered[idx - 1].group !== item.group;
                  const active = idx === activeIndex;
                  return (
                    <div key={item.id}>
                      {showGroup && (
                        <div className="px-3 pb-1 pt-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500">
                          {item.group}
                        </div>
                      )}
                      <button
                        type="button"
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={item.action}
                        className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                          active
                            ? "bg-cyan-500/14 text-[#F1F5F9] ring-1 ring-cyan-400/30"
                            : "text-slate-300 hover:bg-white/5"
                        }`}
                      >
                        <span className="flex min-w-0 items-center gap-3">
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04]">
                            {renderIcon(item.icon, item.id)}
                          </span>
                          <span className="truncate text-sm font-medium">{item.label}</span>
                        </span>
                        <span className="flex shrink-0 items-center gap-2 font-mono text-[11px] text-slate-400">
                          <span className="hidden sm:inline">{item.meta}</span>
                          {active && <ArrowRight className="h-3.5 w-3.5 text-cyan-300" />}
                        </span>
                      </button>
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer hint */}
            <div className="flex items-center justify-between border-t border-white/10 bg-white/[0.02] px-4 py-2 font-mono text-[10px] text-slate-500">
              <span>↑↓ Navigate · ↵ Execute · ESC Close</span>
              <span className="text-cyan-400/80">AK // QUICK LAUNCH</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
