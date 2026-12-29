"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

interface MetricItem {
  value: string;
  target: number;
  suffix?: string;
  prefix?: string;
  label: string;
  color: string;
  tintBg: string;
  spark: string;
}

const TELEMETRY_METRICS: MetricItem[] = [
  {
    value: "512",
    target: 512,
    label: "Simulated Nodes",
    color: "#F26419",
    tintBg: "#FFF7ED",
    spark: "M2 18 L12 14 L22 15 L34 8 L46 10 L58 3",
  },
  {
    value: "1,256",
    target: 1256,
    label: "Network Links",
    color: "#2563EB",
    tintBg: "#EFF6FF",
    spark: "M2 17 L14 15 L24 10 L36 12 L48 6 L58 4",
  },
  {
    value: "400+",
    target: 400,
    suffix: "+",
    label: "DSA Solved",
    color: "#7C3AED",
    tintBg: "#F5F3FF",
    spark: "M2 18 L12 16 L24 11 L34 9 L46 5 L58 2",
  },
  {
    value: "30+",
    target: 30,
    suffix: "+",
    label: "Enterprise APIs",
    color: "#059669",
    tintBg: "#ECFDF5",
    spark: "M2 16 L14 12 L24 13 L36 8 L46 6 L58 4",
  },
  {
    value: "2",
    target: 2,
    label: "IEEE Manuscripts",
    color: "#0891B2",
    tintBg: "#ECFEFF",
    spark: "M2 16 L18 16 L28 9 L42 9 L58 3",
  },
  {
    value: "1st",
    target: 1,
    suffix: "st",
    label: "Technovation",
    color: "#D97706",
    tintBg: "#FFFBEB",
    spark: "M2 17 L16 14 L28 11 L40 7 L58 2",
  },
];

function CountValue({ item, start }: { item: MetricItem; start: boolean }) {
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(item.value);

  useEffect(() => {
    if (!start || reduceMotion) {
      setDisplay(item.value);
      return;
    }

    const duration = 900;
    const t0 = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      const cur = Math.max(0, Math.round(item.target * eased));
      const formatted = cur >= 1000 ? cur.toLocaleString("en-US") : String(cur);
      setDisplay(`${item.prefix ?? ""}${formatted}${item.suffix ?? ""}`);
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setDisplay(item.value);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [item.prefix, item.suffix, item.target, item.value, reduceMotion, start]);

  return <span className="tabular-nums">{display}</span>;
}

export function TelemetryStrip() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });

  return (
    <section
      ref={ref}
      aria-label="Live engineering telemetry metrics"
      className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"
    >
      {TELEMETRY_METRICS.map((item) => (
        <div
          key={item.label}
          className="flex flex-col justify-between gap-2 rounded-2xl border border-white/90 bg-white/75 p-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_8px_24px_-16px_rgba(15,23,42,0.14),0_0_0_1px_rgba(15,23,42,0.05)] backdrop-blur-xl transition-transform duration-200 hover:-translate-y-0.5"
        >
          <div className="flex items-center justify-between gap-2">
            <span
              className="inline-flex h-6 w-12 items-center justify-center rounded-lg px-1"
              style={{ backgroundColor: item.tintBg }}
            >
              <svg viewBox="0 0 60 20" className="h-3.5 w-10" aria-hidden="true">
                <path
                  d={item.spark}
                  fill="none"
                  stroke={item.color}
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: item.color }}
            />
          </div>

          <div>
            <div
              className="text-xl font-bold tracking-tight"
              style={{ color: "#0F172A" }}
            >
              <CountValue item={item} start={inView} />
            </div>
            <div className="font-mono text-[10px] text-[#64748B]">{item.label}</div>
          </div>
        </div>
      ))}
    </section>
  );
}
