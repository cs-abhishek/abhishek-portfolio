"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, ExternalLink, FileText, Info, X } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
  hasResume?: boolean;
}

export function ResumeModal({ open, onClose, hasResume = false }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.14 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#111111]/30 p-4 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Resume preview"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ type: "spring", stiffness: 360, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-[82vh] w-full max-w-4xl flex-col overflow-hidden rounded-[24px] border border-[#E5E5E0] bg-white shadow-[0_24px_80px_rgba(17,17,17,0.16)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-4 border-b border-[#E9E9E6] px-5 py-3.5">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#F4F4F2] text-[#111111]">
                  <FileText className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-sm font-semibold text-[#111111]">
                    Abhishek Kumar — Resume
                  </div>
                  <div className="font-mono text-[11px] text-[#71717A]">
                    {SITE_CONFIG.resumePath}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {hasResume && (
                  <>
                    <a
                      href={SITE_CONFIG.resumePath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hidden items-center gap-1.5 rounded-full border border-[#E5E5E0] bg-white px-3 py-1.5 text-xs font-medium text-[#111111] transition-colors hover:bg-[#F7F7F5] sm:inline-flex"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Open Tab
                    </a>
                    <a
                      href={SITE_CONFIG.resumePath}
                      download="Abhishek_Kumar_Resume.pdf"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#111111] px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#27272A]"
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
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#E9E9E6] bg-white text-[#4B5563] transition-colors hover:bg-[#F7F7F5] hover:text-[#111111]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="relative flex-1 bg-[#F7F7F5]">
              {hasResume ? (
                <iframe
                  src={`${SITE_CONFIG.resumePath}#view=FitH`}
                  title="Abhishek Kumar Resume PDF"
                  className="h-full w-full border-0"
                />
              ) : (
                <div className="flex h-full flex-col items-center justify-center p-8 text-center">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#E9E9E6] bg-white text-[#F26419]">
                    <Info className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold tracking-tight text-[#111111]">
                    Resume PDF slot is ready
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-[#4B5563]">
                    Place your latest PDF at{" "}
                    <code className="rounded-md bg-[#EAEAE5] px-1.5 py-0.5 font-mono text-xs text-[#111111]">
                      /public/resume/Abhishek_Kumar_Resume.pdf
                    </code>{" "}
                    and this modal will preview and serve it automatically.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={SITE_CONFIG.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#111111] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#27272A]"
                    >
                      View LinkedIn
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={`mailto:${SITE_CONFIG.email}?subject=Resume%20Request%20-%20Abhishek%20Kumar`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#D6D6D1] bg-white px-4 py-2 text-xs font-medium text-[#111111] transition-colors hover:bg-[#F0F0ED]"
                    >
                      Request via Email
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
