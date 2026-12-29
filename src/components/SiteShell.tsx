"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Command, Copy, FileText, Menu, X } from "lucide-react";
import { NAV_ITEMS, SITE_CONFIG } from "@/data/portfolio";
import { copyToClipboard } from "@/lib/utils";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { CommandPalette } from "./CommandPalette";
import { ResumeModal } from "./ResumeModal";
import { Toast } from "./Toast";

interface SiteShellContextValue {
  hasPortrait: boolean;
  hasResume: boolean;
  openCommand: () => void;
  openResume: () => void;
  copyText: (text: string, label: string) => Promise<void>;
}

const SiteShellContext = createContext<SiteShellContextValue | null>(null);

export function useSiteShell() {
  const ctx = useContext(SiteShellContext);
  if (!ctx) {
    throw new Error("useSiteShell must be used within SiteShell");
  }
  return ctx;
}

export function SiteShell({
  children,
  hasPortrait,
  hasResume,
}: {
  children: ReactNode;
  hasPortrait: boolean;
  hasResume: boolean;
}) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? null : prev));
    }, 2400);
  }, []);

  const copyText = useCallback(
    async (text: string, label: string) => {
      const ok = await copyToClipboard(text);
      showToast(ok ? label : `Copy failed — ${text}`);
    },
    [showToast]
  );

  const isActiveHref = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <SiteShellContext.Provider
      value={{
        hasPortrait,
        hasResume,
        openCommand: () => setCommandOpen(true),
        openResume: () => setResumeOpen(true),
        copyText,
      }}
    >
      <div className="flex min-h-screen flex-col bg-[#F7F7F5] text-[#111111]">
        {/* Sticky minimal top header (64px) */}
        <header
          className={`sticky top-0 z-40 h-16 bg-[#F7F7F5]/85 backdrop-blur-md transition-colors ${
            scrolled ? "border-b border-[#E9E9E6]" : "border-b border-transparent"
          }`}
        >
          <div className="mx-auto flex h-full max-w-[1080px] items-center justify-between px-4 sm:px-6">
            {/* Left: minimal geometric AK mark + email copy pill */}
            <div className="flex items-center gap-3">
              <Link
                href="/"
                aria-label="Abhishek Kumar home"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#111111] text-xs font-bold tracking-tight text-white transition-colors hover:bg-[#27272A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]/30"
              >
                AK
              </Link>
              <button
                type="button"
                onClick={() => copyText(SITE_CONFIG.email, "Copied ak2952001@gmail.com")}
                title="Copy email address"
                className="hidden items-center gap-1.5 rounded-full border border-[#E9E9E6] bg-white px-3 py-1 font-mono text-[11px] text-[#4B5563] transition-colors hover:border-[#D6D6D1] hover:text-[#111111] sm:inline-flex"
              >
                <Copy className="h-3 w-3 text-[#71717A]" />
                <span>{SITE_CONFIG.email}</span>
              </button>
            </div>

            {/* Center: desktop route links */}
            <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
              {NAV_ITEMS.map((item) => {
                const active = isActiveHref(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative rounded-full px-3 py-1.5 text-[13px] transition-colors ${
                      active
                        ? "font-semibold text-[#111111]"
                        : "font-medium text-[#71717A] hover:text-[#111111]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && (
                      <motion.span
                        layoutId="nav-active-dot"
                        transition={{ type: "spring", stiffness: 450, damping: 32 }}
                        className="absolute bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#F26419]"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right: Cmd+K, Resume, Mobile menu */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setCommandOpen(true)}
                aria-label="Open command palette"
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#E9E9E6] bg-white px-2.5 font-mono text-[11px] text-[#4B5563] transition-colors hover:border-[#D6D6D1] hover:text-[#111111]"
              >
                <Command className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">K</span>
              </button>

              <button
                type="button"
                onClick={() => setResumeOpen(true)}
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#D6D6D1] bg-white px-3.5 text-xs font-medium text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#F0F0ED]"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>Resume</span>
              </button>

              <button
                type="button"
                onClick={() => setMobileOpen((v) => !v)}
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E9E9E6] bg-white text-[#111111] md:hidden"
              >
                {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {/* Mobile navigation dropdown */}
          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.16 }}
                className="border-b border-[#E9E9E6] bg-[#F7F7F5]/95 px-4 pb-4 pt-2 backdrop-blur-md md:hidden"
              >
                <div className="grid grid-cols-2 gap-1.5">
                  {NAV_ITEMS.map((item) => {
                    const active = isActiveHref(item.href);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm ${
                          active
                            ? "bg-[#111111] font-semibold text-white"
                            : "border border-[#E9E9E6] bg-white font-medium text-[#4B5563]"
                        }`}
                      >
                        <span>{item.label}</span>
                        {active && <span className="h-1.5 w-1.5 rounded-full bg-[#F26419]" />}
                      </Link>
                    );
                  })}
                </div>
                <button
                  type="button"
                  onClick={() => copyText(SITE_CONFIG.email, "Copied ak2952001@gmail.com")}
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-[#E9E9E6] bg-white px-3 py-2 font-mono text-xs text-[#4B5563]"
                >
                  <Copy className="h-3.5 w-3.5" />
                  <span>{SITE_CONFIG.email}</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </header>

        {/* Main route content */}
        <main className="mx-auto w-full max-w-[1080px] flex-1 px-4 pb-20 pt-8 sm:px-6 sm:pt-12">
          {children}
        </main>

        {/* Clean editorial footer */}
        <footer className="border-t border-[#E9E9E6] bg-[#F7F7F5]">
          <div className="mx-auto flex max-w-[1080px] flex-col items-start justify-between gap-4 px-4 py-8 text-xs text-[#71717A] sm:flex-row sm:items-center sm:px-6">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="font-semibold text-[#111111]">{SITE_CONFIG.name}</span>
              <span>·</span>
              <span>Greater Noida, India</span>
              <span>·</span>
              <span>© 2026</span>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={SITE_CONFIG.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#111111]"
              >
                <GithubIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
              <a
                href={SITE_CONFIG.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#111111]"
              >
                <LinkedinIcon className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
              </a>
              <button
                type="button"
                onClick={() => setCommandOpen(true)}
                className="font-mono text-[11px] transition-colors hover:text-[#111111]"
              >
                ⌘K Search
              </button>
            </div>
          </div>
        </footer>
      </div>

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onCopy={copyText}
        onOpenResume={() => setResumeOpen(true)}
      />
      <ResumeModal
        open={resumeOpen}
        onClose={() => setResumeOpen(false)}
        hasResume={hasResume}
      />
      <Toast message={toastMsg} />
    </SiteShellContext.Provider>
  );
}
