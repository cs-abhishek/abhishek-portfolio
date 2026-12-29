"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Compass,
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
} from "@/data/portfolio";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onCopy: (text: string, label: string) => void;
  onOpenResume: () => void;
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
  onCopy,
  onOpenResume,
}: CommandPaletteProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const commands = useMemo<CommandItem[]>(() => {
    const items: CommandItem[] = [];

    NAV_ITEMS.forEach((nav) => {
      items.push({
        id: `nav-${nav.href}`,
        group: "Pages",
        label: nav.label,
        meta: nav.href,
        icon: "nav",
        action: () => {
          router.push(nav.href);
          onClose();
        },
      });
    });

    LENS_OPTIONS.forEach((lens) => {
      items.push({
        id: `lens-${lens.id}`,
        group: "Role Lenses",
        label: `Work — ${lens.label}`,
        meta: lens.id === "all" ? "/work" : `/work?lens=${lens.id}`,
        icon: "lens",
        action: () => {
          router.push(lens.id === "all" ? "/work" : `/work?lens=${lens.id}`);
          onClose();
        },
      });
    });

    PROJECTS.forEach((proj) => {
      items.push({
        id: `proj-${proj.id}`,
        group: "Case Studies",
        label: proj.title,
        meta: proj.status,
        icon: "project",
        action: () => {
          router.push(`/work/${proj.id}`);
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
  }, [onClose, onCopy, onOpenResume, router]);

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

  // Split reset/focus effect from keyboard listener so typing never clears query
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
    if (id === "act-email") return <Mail className="h-4 w-4 text-[#4B5563]" />;
    if (id === "act-phone") return <Phone className="h-4 w-4 text-[#4B5563]" />;
    switch (icon) {
      case "lens":
        return <Sparkles className="h-4 w-4 text-[#F26419]" />;
      case "project":
        return <Layers className="h-4 w-4 text-[#111111]" />;
      case "copy":
        return <Copy className="h-4 w-4 text-[#4B5563]" />;
      case "resume":
        return <FileText className="h-4 w-4 text-[#111111]" />;
      case "link":
        return <ExternalLink className="h-4 w-4 text-[#71717A]" />;
      default:
        return <Compass className="h-4 w-4 text-[#4B5563]" />;
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.14 }}
          className="fixed inset-0 z-[100] flex items-start justify-center bg-[#111111]/25 px-4 pt-[11vh] backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 400, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-3xl border border-[#E5E5E0] bg-white/95 shadow-[0_24px_80px_rgba(17,17,17,0.16)] backdrop-blur-xl"
          >
            {/* Input row */}
            <div className="flex items-center gap-3 border-b border-[#E9E9E6] px-5 py-4">
              <Search className="h-4 w-4 shrink-0 text-[#71717A]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search pages, case studies, lenses, or actions…"
                className="w-full bg-transparent text-sm text-[#111111] placeholder:text-[#9A9AA0] focus:outline-none"
                aria-label="Search commands"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="rounded-lg border border-[#E9E9E6] p-1 text-[#71717A] transition-colors hover:bg-[#F7F7F5] hover:text-[#111111]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-[54vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-sm text-[#71717A]">
                  No results for &ldquo;{query}&rdquo;.
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const showGroup = idx === 0 || filtered[idx - 1].group !== item.group;
                  const active = idx === activeIndex;
                  return (
                    <div key={item.id}>
                      {showGroup && (
                        <div className="px-3 pb-1 pt-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#9A9AA0]">
                          {item.group}
                        </div>
                      )}
                      <button
                        type="button"
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={item.action}
                        className={`flex w-full items-center justify-between gap-3 rounded-2xl px-3 py-2.5 text-left transition-colors ${
                          active
                            ? "bg-[#F4F4F2] text-[#111111]"
                            : "text-[#4B5563] hover:bg-[#F7F7F5]"
                        }`}
                      >
                        <span className="flex min-w-0 items-center gap-3">
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl border border-[#E9E9E6] bg-white">
                            {renderIcon(item.icon, item.id)}
                          </span>
                          <span className="truncate text-sm font-medium">{item.label}</span>
                        </span>
                        <span className="flex shrink-0 items-center gap-2 font-mono text-[11px] text-[#71717A]">
                          <span className="hidden sm:inline">{item.meta}</span>
                          {active && <ArrowRight className="h-3.5 w-3.5 text-[#F26419]" />}
                        </span>
                      </button>
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between border-t border-[#E9E9E6] bg-[#F7F7F5] px-5 py-2.5 font-mono text-[10px] text-[#71717A]">
              <span>↑↓ Navigate · ↵ Open · ESC Close</span>
              <span className="font-medium text-[#111111]">Abhishek Kumar</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
