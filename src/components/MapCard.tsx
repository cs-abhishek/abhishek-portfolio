"use client";

import { useEffect, useState } from "react";
import { PrismCard } from "./PrismCard";

export function MapCard() {
  const [istTime, setIstTime] = useState<string>("IST");

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
        setIstTime(`${formatted} IST`);
      } catch {
        setIstTime("GMT+5:30 IST");
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  return (
    <PrismCard tint="#0EA5E9" className="relative h-full min-h-[240px]">
      <div className="relative flex h-full min-h-[240px] flex-col justify-between overflow-hidden rounded-[26px] p-5">
        {/* Stylized futuristic pastel cartographic SVG */}
        <svg
          aria-hidden="true"
          viewBox="0 0 360 240"
          className="pointer-events-none absolute inset-0 h-full w-full"
          preserveAspectRatio="xMidYMid slice"
        >
          <rect width="360" height="240" fill="#F1F5F9" />

          {/* Soft emerald green belts */}
          <path d="M12 18 L112 14 L126 78 L18 92 Z" fill="#D1FAE5" />
          <path d="M236 124 L346 112 L352 212 L248 224 Z" fill="#D1FAE5" fillOpacity="0.82" />
          <circle cx="176" cy="118" r="28" fill="#E0F2FE" fillOpacity="0.9" />

          {/* Soft sky-blue river / water body */}
          <path
            d="M-12 212 Q 72 172, 138 196 T 372 152 L372 248 L-12 248 Z"
            fill="#BAE6FD"
            fillOpacity="0.6"
          />

          {/* Clean white arterial highways */}
          <g fill="none" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round">
            <path d="M-10 164 Q 112 128, 176 118 T 375 80" />
            <path d="M128 -10 Q 154 72, 176 118 T 222 248" />
            <path d="M-10 74 L 370 150" />
          </g>

          {/* Subtle street grid */}
          <g fill="none" stroke="#CBD5E1" strokeWidth="1" strokeOpacity="0.7">
            <path d="M44 -10 L76 248" />
            <path d="M92 -10 L132 248" />
            <path d="M254 -10 L214 248" />
            <path d="M310 -10 L276 248" />
            <path d="M-10 40 L370 48" />
            <path d="M-10 118 L370 112" />
            <path d="M-10 192 L370 184" />
          </g>

          {/* Dashed expressway route */}
          <path
            d="M-10 164 Q 112 128, 176 118 T 375 80"
            fill="none"
            stroke="#0EA5E9"
            strokeWidth="1.5"
            strokeDasharray="4 5"
            strokeOpacity="0.55"
          />

          <text
            x="24"
            y="58"
            fontSize="8"
            fontFamily="monospace"
            fill="#047857"
            letterSpacing="1.2"
            fontWeight="600"
          >
            KNOWLEDGE PARK
          </text>
          <text
            x="234"
            y="148"
            fontSize="8"
            fontFamily="monospace"
            fill="#0369A1"
            letterSpacing="1.2"
            fontWeight="600"
          >
            NOIDA EXPWY
          </text>

          {/* Pulsing concentric radar rings over Greater Noida */}
          <g transform="translate(176, 118)">
            <circle r="20" fill="#0EA5E9" fillOpacity="0.16" className="radar-ring" />
            <circle
              r="20"
              fill="#F26419"
              fillOpacity="0.16"
              className="radar-ring"
              style={{ animationDelay: "1.4s" }}
            />
            <circle r="11" fill="#F26419" fillOpacity="0.22" />
            <circle r="5.5" fill="#F26419" stroke="#FFFFFF" strokeWidth="2.2" />
          </g>
        </svg>

        {/* Top badges: coords + live IST clock */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/90 bg-white/88 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#0F172A] shadow-sm backdrop-blur-md tabular-nums">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            {istTime}
          </span>
          <span className="rounded-full border border-white/90 bg-white/88 px-2.5 py-1 font-mono text-[10px] text-[#475569] shadow-sm backdrop-blur-md tabular-nums">
            28.47° N, 77.50° E
          </span>
        </div>

        {/* Bottom city plate */}
        <div className="relative z-10 inline-flex w-fit flex-col rounded-2xl border border-white/90 bg-white/90 px-3.5 py-2 shadow-[0_8px_20px_rgba(15,23,42,0.08)] backdrop-blur-md">
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#0F172A]">
            Greater Noida
          </span>
          <span className="text-[11px] text-[#475569]">Uttar Pradesh, India</span>
        </div>
      </div>
    </PrismCard>
  );
}
