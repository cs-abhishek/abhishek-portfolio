"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, ExternalLink, FileText, Info, Loader2, X } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
  hasResume?: boolean;
}

export function ResumeModal({ open, onClose, hasResume = false }: ResumeModalProps) {
  const [status, setStatus] = useState<"checking" | "ready" | "missing">(
    hasResume ? "ready" : "missing"
  );

  useEffect(() => {
    if (!open) return;
    setStatus(hasResume ? "ready" : "missing");

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose, hasResume]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Resume preview"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-[82vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#080C18]/95 shadow-[0_32px_90px_rgba(0,0,0,0.9)] backdrop-blur-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5">
              <div className="flex items-center gap-2.5">
                <FileText className="h-4 w-4 text-cyan-300" />
                <div>
                  <div className="text-sm font-semibold text-[#F1F5F9]">
                    Abhishek Kumar — Resume
                  </div>
                  <div className="font-mono text-[11px] text-slate-400">
                    {SITE_CONFIG.resumePath}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {status === "ready" && (
                  <>
                    <a
                      href={SITE_CONFIG.resumePath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hidden items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:bg-white/10 sm:inline-flex"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Open Tab
                    </a>
                    <a
                      href={SITE_CONFIG.resumePath}
                      download="Abhishek_Kumar_Resume.pdf"
                      className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/40 bg-cyan-500/20 px-3.5 py-1.5 text-xs font-semibold text-cyan-100 transition-colors hover:bg-cyan-500/30"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Download PDF
                    </a>
                  </>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume modal"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-slate-300 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="relative flex-1 bg-[#050811]">
              {status === "checking" && (
                <div className="flex h-full items-center justify-center gap-2 text-slate-400">
                  <Loader2 className="h-4 w-4 animate-spin text-cyan-400" />
                  <span className="font-mono text-xs">Checking resume PDF…</span>
                </div>
              )}

              {status === "ready" && (
                <iframe
                  src={`${SITE_CONFIG.resumePath}#view=FitH`}
                  title="Abhishek Kumar Resume PDF"
                  className="h-full w-full border-0"
                />
              )}

              {status === "missing" && (
                <div className="flex h-full flex-col items-center justify-center p-8 text-center">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-500/10 text-cyan-300">
                    <Info className="h-7 w-7" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#F1F5F9]">
                    Resume PDF Ready Slot
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-300">
                    Drop your latest PDF file at{" "}
                    <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-cyan-200">
                      /public/resume/Abhishek_Kumar_Resume.pdf
                    </code>{" "}
                    and this preview + download modal will automatically display and serve it.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={SITE_CONFIG.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-cyan-400/40 bg-cyan-500/20 px-4 py-2 text-xs font-semibold text-cyan-100 hover:bg-cyan-500/30"
                    >
                      View LinkedIn Profile
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={`mailto:${SITE_CONFIG.email}?subject=Resume%20Request%20-%20Abhishek%20Kumar`}
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-200 hover:bg-white/10"
                    >
                      Request Resume via Email
                    </a>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
