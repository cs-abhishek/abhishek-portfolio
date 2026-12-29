"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="pointer-events-none fixed bottom-6 left-1/2 z-[120] -translate-x-1/2"
    >
      <AnimatePresence>
        {message && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-2 rounded-full border border-[#27272A]/10 bg-[#111111] px-4 py-2 text-xs font-medium text-white shadow-[0_12px_32px_rgba(17,17,17,0.18)]"
          >
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#16A34A] text-white">
              <Check className="h-2.5 w-2.5 stroke-[3]" />
            </span>
            <span>{message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
