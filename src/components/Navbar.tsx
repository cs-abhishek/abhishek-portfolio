"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Command, FileText, Menu, X } from "lucide-react";
import { NAV_ITEMS, SITE_CONFIG } from "@/data/portfolio";

interface NavbarProps {
  onOpenCommand: () => void;
  onOpenResume: () => void;
}

export function Navbar({ onOpenCommand, onOpenResume }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4">
      <div className="mx-auto max-w-7xl">
        <nav
          aria-label="Primary navigation"
          className="glass-nav flex items-center justify-between rounded-full px-3.5 py-2 sm:px-5 sm:py-2.5"
        >
          {/* Brand mark */}
          <a
            href="#top"
            className="flex items-center gap-2.5 rounded-full px-1 py-0.5 text-sm font-semibold tracking-tight text-[#F1F5F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-cyan-400/35 bg-gradient-to-br from-cyan-500/25 via-indigo-500/20 to-emerald-500/20 font-display text-xs font-bold text-cyan-200 shadow-[0_0_16px_rgba(56,189,248,0.25)]">
              AK
            </span>
            <span className="font-mono text-xs tracking-[0.14em] text-slate-200">
              {SITE_CONFIG.brand}
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-white/6 hover:text-[#F1F5F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            {/* Availability status badge */}
            <div className="hidden items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-300 xl:flex">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="whitespace-nowrap">Open to 2027 Roles</span>
            </div>

            {/* Cmd+K pill */}
            <button
              type="button"
              onClick={onOpenCommand}
              aria-label="Open command palette"
              className="hidden items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1.5 font-mono text-[11px] text-slate-300 transition-colors hover:border-cyan-400/35 hover:bg-cyan-400/10 hover:text-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 sm:flex"
            >
              <Command className="h-3 w-3 text-cyan-300" />
              <span>K</span>
            </button>

            {/* Resume CTA */}
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/35 bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 px-3 py-1.5 text-xs font-medium text-[#F1F5F9] shadow-[0_0_18px_rgba(56,189,248,0.16)] transition-all hover:border-cyan-300/60 hover:from-cyan-500/30 hover:to-indigo-500/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
            >
              <FileText className="h-3.5 w-3.5 text-cyan-300" />
              <span>Resume</span>
            </button>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-200 transition-colors hover:bg-white/10 lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile menu sheet */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.18 }}
              className="glass-nav mt-2 rounded-2xl p-3 lg:hidden"
            >
              <div className="mb-2 flex items-center justify-between border-b border-white/10 px-2 pb-2">
                <div className="flex items-center gap-2 text-xs text-emerald-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34D399]" />
                  <span>Open to 2027 Internships &amp; FTE</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenCommand();
                  }}
                  className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[10px] text-cyan-300"
                >
                  Search
                </button>
              </div>
              <div className="grid grid-cols-2 gap-1">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl px-3 py-2 text-sm font-medium text-slate-200 transition-colors hover:bg-white/10 hover:text-cyan-200"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
