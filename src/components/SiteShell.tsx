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
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { Command, Copy, FileText, Menu, X } from "lucide-react";
import { NAV_ITEMS, SITE_CONFIG, type LensId } from "@/data/portfolio";
import { copyToClipboard } from "@/lib/utils";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { CommandPalette } from "./CommandPalette";
import { ResumeModal } from "./ResumeModal";
import { Toast } from "./Toast";

interface SiteShellContextValue {
  hasPortrait: boolean;
  hasResume: boolean;
  activeLens: LensId;
  setGlobalLens: (lens: LensId) => void;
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
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  const [activeLens, setActiveLens] = useState<LensId>("all");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Sync dynamic lens CSS custom properties on <html>
  const setGlobalLens = useCallback((lens: LensId) => {
    setActiveLens(lens);
    if (typeof document !== "undefined") {
      document.documentElement.setAttribute("data-lens", lens);
    }
  }, []);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.setAttribute("data-lens", activeLens);
    }
  }, [activeLens]);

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
        activeLens,
        setGlobalLens,
        openCommand: () => setCommandOpen(true),
        openResume: () => setResumeOpen(true),
        copyText,
      }}
    >
      {/* Razor-thin 2px prismatic scroll progress hairline */}
      <motion.div
        aria-hidden="true"
        className="fixed left-0 right-0 top-0 z-50 h-[2px] origin-left"
        style={{
          scaleX: reduceMotion ? scrollYProgress : scaleX,
          background:
            "linear-gradient(90deg, var(--lens-from), var(--lens-mid), var(--lens-to))",
        }}
      />

      <div className="flex min-h-screen flex-col text-[#0F172A]">
        {/* Sticky translucent acrylic header (64px) */}
        <header
          className={`sticky top-0 z-40 h-16 transition-all duration-200 ${
            scrolled
              ? "border-b border-slate-900/8 bg-white/78 backdrop-blur-xl"
              : "border-b border-transparent bg-[#F8F8FA]/65 backdrop-blur-md"
          }`}
        >
          <div className="mx-auto flex h-full max-w-[1140px] items-center justify-between px-4 sm:px-6">
            {/* Left: prismatic AK mark + email copy pill */}
            <div className="flex items-center gap-3">
              <Link
                href="/"
                aria-label="Abhishek Kumar home"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-bold tracking-tight text-white shadow-[0_6px_18px_-6px_var(--lens-shadow)] transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900/20"
                style={{
                  background:
                    "linear-gradient(135deg, #0F172A 0%, #1E293B 55%, var(--lens-from) 150%)",
                }}
              >
                AK
              </Link>
              <button
                type="button"
                onClick={() => copyText(SITE_CONFIG.email, "Copied ak2952001@gmail.com")}
                title="Copy email address"
                className="hidden items-center gap-1.5 rounded-full border border-slate-900/8 bg-white/80 px-3 py-1 font-mono text-[11px] text-[#475569] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-md transition-colors hover:border-slate-900/20 hover:text-[#0F172A] sm:inline-flex"
              >
                <Copy className="h-3 w-3 text-[#64748B]" />
                <span>{SITE_CONFIG.email}</span>
              </button>
            </div>

            {/* Center: desktop route links */}
            <nav
              aria-label="Main navigation"
              className="hidden items-center gap-1 rounded-full border border-white/80 bg-white/65 px-1.5 py-1 shadow-[0_2px_10px_rgba(15,23,42,0.04)] backdrop-blur-md md:flex"
            >
              {NAV_ITEMS.map((item) => {
                const active = isActiveHref(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative rounded-full px-3.5 py-1 text-[13px] transition-colors ${
                      active
                        ? "font-semibold text-[#0F172A]"
                        : "font-medium text-[#64748B] hover:text-[#0F172A]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: "spring", stiffness: 440, damping: 32 }}
                        className="absolute inset-0 rounded-full border border-slate-900/6 bg-white shadow-[0_2px_8px_rgba(15,23,42,0.06)]"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-1.5">
                      {active && (
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: "var(--lens-from)" }}
                        />
                      )}
                      {item.label}
                    </span>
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
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-slate-900/8 bg-white/80 px-2.5 font-mono text-[11px] text-[#475569] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-md transition-colors hover:border-slate-900/20 hover:text-[#0F172A]"
              >
                <Command className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">K</span>
              </button>

              <button
                type="button"
                onClick={() => setResumeOpen(true)}
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-slate-900/12 bg-white/90 px-3.5 text-xs font-semibold text-[#0F172A] shadow-[inset_0_1px_0_rgba(255,255,255,1),0_2px_8px_rgba(15,23,42,0.04)] backdrop-blur-md transition-all hover:border-slate-900/30 hover:bg-white"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>Resume</span>
              </button>

              <button
                type="button"
                onClick={() => setMobileOpen((v) => !v)}
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-900/10 bg-white/85 text-[#0F172A] md:hidden"
              >
                {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {/* Mobile dropdown */}
          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.16 }}
                className="border-b border-slate-900/8 bg-white/92 px-4 pb-4 pt-2 backdrop-blur-xl md:hidden"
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
                            ? "bg-[#0F172A] font-semibold text-white"
                            : "border border-slate-900/8 bg-white font-medium text-[#475569]"
                        }`}
                      >
                        <span>{item.label}</span>
                        {active && (
                          <span
                            className="h-1.5 w-1.5 rounded-full"
                            style={{ backgroundColor: "var(--lens-from)" }}
                          />
                        )}
                      </Link>
                    );
                  })}
                </div>
                <button
                  type="button"
                  onClick={() => copyText(SITE_CONFIG.email, "Copied ak2952001@gmail.com")}
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-900/8 bg-slate-50 px-3 py-2 font-mono text-xs text-[#475569]"
                >
                  <Copy className="h-3.5 w-3.5" />
                  <span>{SITE_CONFIG.email}</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </header>

        {/* Main route content */}
        <main className="mx-auto w-full max-w-[1140px] flex-1 px-4 pb-20 pt-8 sm:px-6 sm:pt-12">
          {children}
        </main>

        {/* Clean frosted footer */}
        <footer className="border-t border-slate-900/8 bg-white/55 backdrop-blur-md">
          <div className="mx-auto flex max-w-[1140px] flex-col items-start justify-between gap-4 px-4 py-8 text-xs text-[#64748B] sm:flex-row sm:items-center sm:px-6">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="font-semibold text-[#0F172A]">{SITE_CONFIG.name}</span>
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
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#0F172A]"
              >
                <GithubIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
              <a
                href={SITE_CONFIG.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#0F172A]"
              >
                <LinkedinIcon className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
              </a>
              <button
                type="button"
                onClick={() => setCommandOpen(true)}
                className="font-mono text-[11px] transition-colors hover:text-[#0F172A]"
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
