"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ENGINEERING_STEPS } from "@/data/portfolio";
import { PrismCard } from "./PrismCard";

const STEP_COLORS = [
  { from: "#2563EB", to: "#06B6D4", soft: "#EFF6FF", text: "#1D4ED8" }, // 01 Discover
  { from: "#7C3AED", to: "#6366F1", soft: "#F5F3FF", text: "#6D28D9" }, // 02 Architect
  { from: "#F26419", to: "#F59E0B", soft: "#FFF7ED", text: "#C2410C" }, // 03 Build
  { from: "#0EA5E9", to: "#14B8A6", soft: "#F0FDFA", text: "#0F766E" }, // 04 Verify
  { from: "#059669", to: "#10B981", soft: "#ECFDF5", text: "#047857" }, // 05 Ship
];

interface EngineeringProcessCardProps {
  compact?: boolean;
}

export function EngineeringProcessCard({ compact = false }: EngineeringProcessCardProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const active = ENGINEERING_STEPS[activeIndex];
  const color = STEP_COLORS[activeIndex];
  const progressPct = (activeIndex / (ENGINEERING_STEPS.length - 1)) * 100;

  return (
    <PrismCard tint={color.from} className="h-full p-5 sm:p-6">
      <div className="flex h-full flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#64748B]">
              How I Engineer
            </span>
            <span
              className="rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold tabular-nums"
              style={{ backgroundColor: color.soft, color: color.text }}
            >
              Step {active.num} / 05
            </span>
          </div>

          {/* Interactive animated 5-node signal flow track */}
          <div className="relative mt-5 px-2">
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200/80">
              <motion.div
                animate={{ width: `${progressPct}%` }}
                transition={{ type: "spring", stiffness: 280, damping: 30 }}
                className="h-full rounded-full"
                style={{
                  background: `linear-gradient(90deg, #2563EB, #7C3AED, #F26419, #0EA5E9, #059669)`,
                }}
              />
            </div>

            <div className="absolute inset-x-0 -top-1.5 flex justify-between px-1">
              {ENGINEERING_STEPS.map((step, idx) => {
                const done = idx <= activeIndex;
                const sc = STEP_COLORS[idx];
                return (
                  <button
                    key={step.num}
                    type="button"
                    aria-label={`Jump to step ${step.num} ${step.label}`}
                    onClick={() => setActiveIndex(idx)}
                    className="group relative flex h-4 w-4 items-center justify-center rounded-full border-2 border-white shadow-sm transition-transform hover:scale-125"
                    style={{
                      backgroundColor: done ? sc.from : "#CBD5E1",
                    }}
                  >
                    {idx === activeIndex && !reduceMotion && (
                      <span
                        className="absolute h-6 w-6 rounded-full opacity-35 radar-ring"
                        style={{ backgroundColor: sc.from }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Color-coded gradient step pills */}
          <div
            role="tablist"
            aria-label="Engineering workflow steps"
            className="mt-5 flex flex-wrap gap-1.5"
          >
            {ENGINEERING_STEPS.map((step, idx) => {
              const isActive = idx === activeIndex;
              const sc = STEP_COLORS[idx];
              return (
                <button
                  key={step.num}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className={`relative rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                    isActive
                      ? "text-white"
                      : "border border-slate-900/8 bg-white/75 text-[#475569] hover:border-slate-900/20 hover:text-[#0F172A]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId={compact ? "eng-step-pill-home" : "eng-step-pill-exp"}
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full shadow-sm"
                      style={{
                        background: `linear-gradient(120deg, ${sc.from}, ${sc.to})`,
                      }}
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    <span className="font-mono text-[10px] opacity-80 tabular-nums">
                      {step.num}
                    </span>
                    <span>{step.label}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Smooth slide-fade active step description */}
        <div className="mt-5 min-h-[82px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.num}
              initial={reduceMotion ? false : { opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, x: -8 }}
              transition={{ duration: 0.18 }}
            >
              <h3 className="text-base font-bold tracking-tight text-[#0F172A]">
                {active.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                {active.description}
              </p>
              <div className="mt-3 font-mono text-[11px]" style={{ color: color.text }}>
                {active.artifacts}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </PrismCard>
  );
}
