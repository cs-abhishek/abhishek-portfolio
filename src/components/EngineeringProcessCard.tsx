"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ENGINEERING_STEPS } from "@/data/portfolio";

interface EngineeringProcessCardProps {
  compact?: boolean;
}

export function EngineeringProcessCard({ compact = false }: EngineeringProcessCardProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const active = ENGINEERING_STEPS[activeIndex];

  return (
    <div className="bento-card flex h-full flex-col justify-between p-6">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#71717A]">
            How I Engineer
          </span>
          <span className="font-mono text-[11px] text-[#F26419] tabular-nums">
            Step {active.num} / 05
          </span>
        </div>

        {/* Interactive step pills */}
        <div
          role="tablist"
          aria-label="Engineering workflow steps"
          className="mt-4 flex flex-wrap gap-1.5"
        >
          {ENGINEERING_STEPS.map((step, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={step.num}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                className={`relative rounded-full px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]/25 ${
                  isActive
                    ? "text-white"
                    : "border border-[#E9E9E6] bg-[#F7F7F5] text-[#4B5563] hover:border-[#D6D6D1] hover:text-[#111111]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId={compact ? "eng-step-pill-home" : "eng-step-pill-exp"}
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#111111]"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  <span className="font-mono text-[10px] opacity-70 tabular-nums">
                    {step.num}
                  </span>
                  <span>{step.label}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active step copy */}
      <div className="mt-5 min-h-[86px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.num}
            initial={reduceMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
          >
            <h3 className="text-base font-semibold tracking-tight text-[#111111]">
              {active.title}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#4B5563]">
              {active.description}
            </p>
            <div className="mt-3 font-mono text-[11px] text-[#71717A]">
              {active.artifacts}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
