"use client";

import { useState, type MouseEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BookOpen, ChevronRight, Disc3 } from "lucide-react";
import { BOOK_ITEM, MUSIC_FAVORITES } from "@/data/portfolio";
import { PrismCard } from "./PrismCard";

function AlbumArt({ tone }: { tone: "cosmic" | "crimson" | "amber" }) {
  if (tone === "cosmic") {
    return (
      <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="albCosmic" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1E1B4B" />
            <stop offset="55%" stopColor="#4338CA" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>
        </defs>
        <rect width="100" height="100" fill="url(#albCosmic)" />
        <circle cx="62" cy="36" r="24" fill="#FDE68A" fillOpacity="0.28" />
        <circle cx="52" cy="48" r="18" fill="none" stroke="#FCD34D" strokeWidth="1.5" strokeOpacity="0.85" />
        <ellipse cx="52" cy="48" rx="34" ry="10" fill="none" stroke="#FFFFFF" strokeWidth="1.2" strokeOpacity="0.7" transform="rotate(-24 52 48)" />
        <circle cx="24" cy="22" r="2" fill="#FFFFFF" />
        <circle cx="78" cy="70" r="1.5" fill="#FDE68A" />
      </svg>
    );
  }
  if (tone === "crimson") {
    return (
      <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="albCrimson" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#881337" />
            <stop offset="50%" stopColor="#E11D48" />
            <stop offset="100%" stopColor="#6D28D9" />
          </linearGradient>
        </defs>
        <rect width="100" height="100" fill="url(#albCrimson)" />
        <path d="M50 18 L56 44 L82 50 L56 56 L50 82 L44 56 L18 50 L44 44 Z" fill="#FFFFFF" fillOpacity="0.9" />
        <circle cx="50" cy="50" r="28" fill="none" stroke="#FDA4AF" strokeWidth="1.4" strokeOpacity="0.65" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="albAmber" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0F172A" />
          <stop offset="58%" stopColor="#78350F" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
      </defs>
      <rect width="100" height="100" fill="url(#albAmber)" />
      <circle cx="50" cy="50" r="26" fill="none" stroke="#FBBF24" strokeWidth="2" strokeOpacity="0.8" />
      <circle cx="50" cy="50" r="16" fill="none" stroke="#FEF3C7" strokeWidth="1.2" strokeOpacity="0.7" />
      <line x1="20" y1="50" x2="80" y2="50" stroke="#FDE68A" strokeWidth="1" strokeOpacity="0.6" />
      <line x1="50" y1="20" x2="50" y2="80" stroke="#FDE68A" strokeWidth="1" strokeOpacity="0.6" />
    </svg>
  );
}

export function MusicCard() {
  const [activeIdx, setActiveIdx] = useState(0);
  const reduceMotion = useReducedMotion();
  const active = MUSIC_FAVORITES[activeIdx];
  const next = () => setActiveIdx((i) => (i + 1) % MUSIC_FAVORITES.length);

  return (
    <PrismCard tint={active.accentTo} className="h-full p-5 sm:p-6">
      <div className="flex h-full flex-col justify-between">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#64748B]">
            On Repeat
          </span>
          {/* Animated 5-bar chromatic audio equalizer */}
          <div className="flex h-4 items-end gap-[2.5px]" aria-label="Audio equalizer">
            {[0, 0.22, 0.1, 0.35, 0.18].map((delay, i) => (
              <span
                key={i}
                className="eq-bar w-[2.5px] rounded-full"
                style={{
                  height: `${10 + (i % 3) * 3}px`,
                  animationDelay: `${delay}s`,
                  animationDuration: `${0.7 + (i % 3) * 0.2}s`,
                  background: `linear-gradient(to top, ${active.accentFrom}, ${active.accentTo})`,
                }}
              />
            ))}
          </div>
        </div>

        {/* Fanned 3-card album cover stack + spinning vinyl record */}
        <button
          type="button"
          onClick={next}
          aria-label={`Cycle track (currently ${active.title})`}
          className="group relative my-4 flex h-24 w-full items-center justify-center focus-visible:outline-none"
        >
          {/* Vinyl peeking out from active cover */}
          <div
            aria-hidden="true"
            className="vinyl-spin absolute right-[calc(50%-56px)] flex h-[72px] w-[72px] items-center justify-center rounded-full bg-[radial-gradient(circle_at_center,#1E293B_0%,#020617_34%,#1E293B_37%,#020617_48%,#1E293B_51%,#020617_72%)] shadow-[0_8px_20px_rgba(15,23,42,0.28)]"
          >
            <div
              className="h-6 w-6 rounded-full"
              style={{
                background: `linear-gradient(135deg, ${active.accentFrom}, ${active.accentTo})`,
              }}
            />
            <div className="absolute h-1.5 w-1.5 rounded-full bg-white" />
          </div>

          {/* Fanned sleeves */}
          {MUSIC_FAVORITES.map((track, idx) => {
            const rel = (idx - activeIdx + MUSIC_FAVORITES.length) % MUSIC_FAVORITES.length;
            const translateX = rel === 0 ? -18 : rel === 1 ? -34 : -4;
            const rotate = rel === 0 ? -2 : rel === 1 ? -11 : 7;
            const scale = rel === 0 ? 1 : 0.88;
            const zIndex = rel === 0 ? 30 : rel === 1 ? 20 : 10;

            return (
              <motion.div
                key={track.title}
                animate={{ x: translateX, rotate, scale, opacity: rel === 0 ? 1 : 0.86 }}
                transition={{ type: "spring", stiffness: 320, damping: 26 }}
                style={{ zIndex }}
                className="absolute h-20 w-20 overflow-hidden rounded-xl border-2 border-white shadow-[0_12px_26px_rgba(15,23,42,0.22)]"
              >
                <AlbumArt tone={track.tone} />
              </motion.div>
            );
          })}
        </button>

        {/* Track meta & click hint */}
        <div className="flex items-end justify-between gap-2">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.title}
              initial={reduceMotion ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.16 }}
              className="min-w-0"
            >
              <div className="truncate text-sm font-bold text-[#0F172A]">{active.title}</div>
              <div className="truncate text-xs text-[#64748B]">{active.artist}</div>
              <span
                className="mt-1.5 inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[10px] font-medium text-white"
                style={{
                  background: `linear-gradient(90deg, ${active.accentFrom}, ${active.accentTo})`,
                }}
              >
                <Disc3 className="h-2.5 w-2.5" />
                {active.tag} · {active.duration}
              </span>
            </motion.div>
          </AnimatePresence>

          <button
            type="button"
            onClick={next}
            title="Next track"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-900/10 bg-white/90 text-[#0F172A] shadow-sm transition-all hover:scale-105 hover:bg-[#0F172A] hover:text-white"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </PrismCard>
  );
}

export function BookshelfCard() {
  const [tilt, setTilt] = useState({ rx: 4, ry: -12 });
  const reduceMotion = useReducedMotion();

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 16, ry: -10 + x * 24 });
  };

  return (
    <PrismCard tint="#F26419" className="h-full p-5 sm:p-6">
      <div
        className="flex h-full flex-col justify-between"
        onMouseMove={handleMove}
        onMouseLeave={() => setTilt({ rx: 4, ry: -12 })}
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#64748B]">
            On the Bookshelf
          </span>
          <BookOpen className="h-4 w-4 text-[#F26419]" />
        </div>

        <div className="relative my-4 flex items-center gap-5">
          {/* Warm peach/orange studio spotlight behind book */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-2 top-1/2 h-24 w-24 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,107,53,0.34)_0%,rgba(253,186,116,0.18)_50%,transparent_75%)] blur-lg"
          />

          {/* 3D perspective hardcover book */}
          <div style={{ perspective: "700px" }} className="relative shrink-0">
            <motion.div
              animate={{
                rotateX: reduceMotion ? 0 : tilt.rx,
                rotateY: reduceMotion ? -8 : tilt.ry,
              }}
              transition={{ type: "spring", stiffness: 220, damping: 20 }}
              style={{ transformStyle: "preserve-3d" }}
              className="group relative flex h-[108px] w-[76px] flex-col justify-between overflow-hidden rounded-r-[7px] rounded-l-[3px] bg-[linear-gradient(155deg,#1E293B_0%,#0F172A_60%,#111827_100%)] p-2.5 shadow-[10px_14px_24px_rgba(15,23,42,0.22),-3px_0_0_#F26419]"
            >
              {/* Glossy sheen sweep */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(125deg,rgba(255,255,255,0.26)_0%,transparent_38%,transparent_100%)]"
              />
              {/* Orange spine stripe */}
              <span className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-[#FF8C42] to-[#F26419]" />

              <span className="relative pl-1.5 font-mono text-[7px] uppercase tracking-[0.16em] text-orange-300">
                Biography
              </span>
              <div className="relative pl-1.5">
                <div className="text-[12px] font-bold leading-[1.08] tracking-tight text-white">
                  Steve
                  <br />
                  Jobs
                </div>
                <div className="mt-1 font-mono text-[6.5px] text-slate-300">W. Isaacson</div>
              </div>
            </motion.div>
          </div>

          <div className="min-w-0">
            <div className="text-base font-bold tracking-tight text-[#0F172A]">
              {BOOK_ITEM.title}
            </div>
            <div className="text-xs font-medium text-[#64748B]">{BOOK_ITEM.author}</div>
            <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#475569]">
              {BOOK_ITEM.note}
            </p>
          </div>
        </div>

        <div className="inline-flex w-fit items-center gap-1.5 rounded-full border border-orange-500/20 bg-orange-50/85 px-2.5 py-1 font-mono text-[10px] text-orange-800">
          <span className="h-1.5 w-1.5 rounded-full bg-[#F26419]" />
          <span>Currently exploring: {BOOK_ITEM.exploring.join(" · ")}</span>
        </div>
      </div>
    </PrismCard>
  );
}
