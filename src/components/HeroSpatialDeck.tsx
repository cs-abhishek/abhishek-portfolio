"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Activity, Cloud, Cpu, Layers, Sparkles } from "lucide-react";

type DeckMode = "systems" | "cloud" | "product" | "ai";

interface ModeSpec {
  id: DeckMode;
  label: string;
  headline: string;
  badge: string;
  stats: { label: string; value: string }[];
  chips: { text: string; pos: string }[];
  primaryRgb: [number, number, number];
  secondaryRgb: [number, number, number];
  accentHex: string;
  softGradient: string;
}

const DECK_MODES: ModeSpec[] = [
  {
    id: "systems",
    label: "Systems",
    headline: "NetDiag-Sim · C++17 Core",
    badge: "LIVE · OSPF / ECMP",
    stats: [
      { label: "Nodes", value: "512" },
      { label: "Links", value: "1,256" },
      { label: "Export", value: "libpcap" },
    ],
    chips: [
      { text: "512 NODES · C++17", pos: "left-3 top-3" },
      { text: "RFC 1071 · .PCAP", pos: "right-3 bottom-3" },
    ],
    primaryRgb: [242, 100, 25],
    secondaryRgb: [217, 119, 6],
    accentHex: "#F26419",
    softGradient: "from-[#FFEDD5] via-[#FFF7ED] to-[#FEF3C7]",
  },
  {
    id: "cloud",
    label: "Cloud",
    headline: "HybridBridge · AWS VPC",
    badge: "LIVE · mTLS + K8s",
    stats: [
      { label: "VPC CIDR", value: "10.42/16" },
      { label: "PKI", value: "RSA-4096" },
      { label: "Runbooks", value: "RB-01..04" },
    ],
    chips: [
      { text: "AWS VPC · mTLS", pos: "left-3 top-3" },
      { text: "SHA-256 VERIFIED", pos: "right-3 bottom-3" },
    ],
    primaryRgb: [5, 150, 105],
    secondaryRgb: [14, 165, 233],
    accentHex: "#059669",
    softGradient: "from-[#D1FAE5] via-[#ECFEFF] to-[#E0F2FE]",
  },
  {
    id: "product",
    label: "Product",
    headline: "Enterprise Next.js & APIs",
    badge: "PRODUCTION · 30+ APIs",
    stats: [
      { label: "APIs", value: "30+" },
      { label: "DB Speed", value: "-20%" },
      { label: "Stack", value: "TS / React" },
    ],
    chips: [
      { text: "30+ APIs · -20% LATENCY", pos: "left-3 top-3" },
      { text: "NEXT.JS APP ROUTER", pos: "right-3 bottom-3" },
    ],
    primaryRgb: [37, 99, 235],
    secondaryRgb: [6, 182, 212],
    accentHex: "#2563EB",
    softGradient: "from-[#DBEAFE] via-[#F0F9FF] to-[#CFFAFE]",
  },
  {
    id: "ai",
    label: "AI",
    headline: "ARC Prize 2026 & RAG",
    badge: "RESEARCH · SANDBOX",
    stats: [
      { label: "Target", value: "IEEE/Scopus" },
      { label: "Vector DB", value: "Endee" },
      { label: "LLM", value: "Groq API" },
    ],
    chips: [
      { text: "ARC 2026 SYNTHESIS", pos: "left-3 top-3" },
      { text: "CRITIC-GUIDED LOOP", pos: "right-3 bottom-3" },
    ],
    primaryRgb: [124, 58, 237],
    secondaryRgb: [236, 72, 153],
    accentHex: "#7C3AED",
    softGradient: "from-[#EDE9FE] via-[#FAF5FF] to-[#FCE7F3]",
  },
];

function TelemetryCanvas({ mode }: { mode: ModeSpec }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const modeRef = useRef(mode);
  modeRef.current = mode;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width || 360;
      h = rect.height || 200;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    // Relative node layout
    const nodeDefs = [
      { x: 0.16, y: 0.56, r: 5 },
      { x: 0.34, y: 0.28, r: 6 },
      { x: 0.5, y: 0.5, r: 8.5 },
      { x: 0.36, y: 0.76, r: 5 },
      { x: 0.68, y: 0.3, r: 6 },
      { x: 0.72, y: 0.72, r: 5.5 },
      { x: 0.86, y: 0.48, r: 5 },
    ];
    const edges: [number, number][] = [
      [0, 1],
      [0, 3],
      [0, 2],
      [1, 2],
      [3, 2],
      [1, 4],
      [2, 4],
      [2, 5],
      [3, 5],
      [4, 6],
      [5, 6],
      [2, 6],
    ];

    let rafId = 0;
    const t0 = performance.now();

    const draw = (now: number) => {
      const t = prefersReduced ? 1.2 : (now - t0) * 0.001;
      const m = modeRef.current;
      const [r1, g1, b1] = m.primaryRgb;
      const [r2, g2, b2] = m.secondaryRgb;

      ctx.clearRect(0, 0, w, h);

      // Subtle grid lines
      ctx.strokeStyle = "rgba(15, 23, 42, 0.045)";
      ctx.lineWidth = 1;
      const step = 26;
      for (let x = step; x < w; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = step; y < h; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      const cx = w * 0.5;
      const cy = h * 0.5;

      // Soft orbiting ellipse ring around central hub
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.18 + Math.sin(t * 0.3) * 0.05);
      ctx.beginPath();
      ctx.ellipse(0, 0, Math.min(w, h) * 0.58, Math.min(w, h) * 0.28, 0, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${r1}, ${g1}, ${b1}, 0.22)`;
      ctx.lineWidth = 1.4;
      ctx.stroke();

      const satA = t * 0.75;
      const sx = Math.cos(satA) * Math.min(w, h) * 0.58;
      const sy = Math.sin(satA) * Math.min(w, h) * 0.28;
      ctx.beginPath();
      ctx.arc(sx, sy, 3.6, 0, Math.PI * 2);
      ctx.fillStyle = `rgb(${r2}, ${g2}, ${b2})`;
      ctx.fill();
      ctx.restore();

      const pts = nodeDefs.map((n, i) => ({
        x: n.x * w + Math.sin(t * 0.9 + i * 1.4) * 3.5,
        y: n.y * h + Math.cos(t * 0.8 + i * 1.1) * 3.5,
        r: n.r,
      }));

      // Curved luminous edges & animated packet sparks
      edges.forEach(([ai, bi], idx) => {
        const a = pts[ai];
        const b = pts[bi];
        const mx = (a.x + b.x) / 2;
        const my = (a.y + b.y) / 2 - (idx % 2 === 0 ? 12 : -12);

        const grad = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
        grad.addColorStop(0, `rgba(${r1}, ${g1}, ${b1}, 0.36)`);
        grad.addColorStop(1, `rgba(${r2}, ${g2}, ${b2}, 0.36)`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.quadraticCurveTo(mx, my, b.x, b.y);
        ctx.stroke();

        // Moving packet spark along quadratic curve
        if (!prefersReduced) {
          const u = ((t * (0.28 + (idx % 3) * 0.08) + idx * 0.21) % 1 + 1) % 1;
          const omt = 1 - u;
          const px = omt * omt * a.x + 2 * omt * u * mx + u * u * b.x;
          const py = omt * omt * a.y + 2 * omt * u * my + u * u * b.y;
          ctx.beginPath();
          ctx.arc(px, py, 2.8, 0, Math.PI * 2);
          ctx.fillStyle = idx % 2 === 0 ? `rgb(${r1},${g1},${b1})` : `rgb(${r2},${g2},${b2})`;
          ctx.fill();
        }
      });

      // Nodes with soft halo
      pts.forEach((p, idx) => {
        const col = idx === 2 || idx % 2 === 0 ? `${r1},${g1},${b1}` : `${r2},${g2},${b2}`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 2.1, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${col}, 0.14)`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "#FFFFFF";
        ctx.fill();
        ctx.strokeStyle = `rgb(${col})`;
        ctx.lineWidth = 2;
        ctx.stroke();

        if (idx === 2) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
          ctx.fillStyle = `rgb(${col})`;
          ctx.fill();
        }
      });

      if (!prefersReduced) {
        rafId = requestAnimationFrame(draw);
      }
    };

    if (prefersReduced) {
      draw(t0);
    } else {
      rafId = requestAnimationFrame(draw);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="h-full w-full" aria-hidden="true" />;
}

export function HeroSpatialDeck() {
  const [modeIndex, setModeIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (paused || reduceMotion) return;
    const id = setInterval(() => {
      setModeIndex((i) => (i + 1) % DECK_MODES.length);
    }, 5000);
    return () => clearInterval(id);
  }, [paused, reduceMotion]);

  const mode = DECK_MODES[modeIndex];

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 8, ry: x * 8 });
  };

  const modeIcon = (id: DeckMode) => {
    switch (id) {
      case "systems":
        return <Cpu className="h-3.5 w-3.5" />;
      case "cloud":
        return <Cloud className="h-3.5 w-3.5" />;
      case "product":
        return <Layers className="h-3.5 w-3.5" />;
      default:
        return <Sparkles className="h-3.5 w-3.5" />;
    }
  };

  return (
    <div
      className="relative mx-auto w-full max-w-[460px] select-none lg:max-w-none"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => {
        setPaused(false);
        setTilt({ rx: 0, ry: 0 });
      }}
      onMouseMove={handleMove}
    >
      {/* Luminous pastel halos peeking behind acrylic deck */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-6 -top-6 h-40 w-40 rounded-full blur-3xl transition-colors duration-700"
        style={{
          background: `rgba(${mode.primaryRgb.join(",")}, 0.28)`,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-6 -right-4 h-44 w-44 rounded-full blur-3xl transition-colors duration-700"
        style={{
          background: `rgba(${mode.secondaryRgb.join(",")}, 0.26)`,
        }}
      />

      {/* Tilting translucent acrylic prism card */}
      <motion.div
        animate={{
          rotateX: reduceMotion ? 0 : tilt.rx,
          rotateY: reduceMotion ? 0 : tilt.ry,
        }}
        transition={{ type: "spring", stiffness: 200, damping: 22 }}
        style={{ transformStyle: "preserve-3d" }}
        className="relative rounded-[28px] border border-white/90 bg-white/75 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,1),0_26px_60px_-24px_rgba(15,23,42,0.2),0_0_0_1px_rgba(15,23,42,0.06)] backdrop-blur-2xl sm:p-5"
      >
        {/* Top bar */}
        <div className="mb-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span
              className="flex h-7 w-7 items-center justify-center rounded-xl text-white shadow-sm transition-colors duration-500"
              style={{ backgroundColor: mode.accentHex }}
            >
              {modeIcon(mode.id)}
            </span>
            <div className="min-w-0">
              <AnimatePresence mode="wait">
                <motion.div
                  key={mode.id}
                  initial={reduceMotion ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                  className="truncate text-xs font-semibold text-[#0F172A]"
                >
                  {mode.headline}
                </motion.div>
              </AnimatePresence>
              <div className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-[#64748B]">
                {mode.badge}
              </div>
            </div>
          </div>

          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-50 px-2.5 py-1 font-mono text-[9.5px] font-medium text-emerald-700">
            <Activity className="h-3 w-3" />
            Live
          </span>
        </div>

        {/* Animated light-mode telemetry canvas */}
        <div
          className={`relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/80 bg-gradient-to-br ${mode.softGradient} shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] transition-all duration-500`}
        >
          <TelemetryCanvas mode={mode} />

          {/* Floating crisp telemetry micro-chips */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${mode.id}-chips`}
              initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.22 }}
              className="pointer-events-none"
            >
              {mode.chips.map((chip) => (
                <span
                  key={chip.text}
                  className={`absolute ${chip.pos} rounded-full border border-white/90 bg-white/88 px-2.5 py-1 font-mono text-[9.5px] font-semibold tracking-wider text-[#0F172A] shadow-[0_6px_16px_rgba(15,23,42,0.08)] backdrop-blur-md`}
                >
                  {chip.text}
                </span>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* 3 mini live stat tiles */}
        <div className="mt-3 grid grid-cols-3 gap-2">
          {mode.stats.map((st) => (
            <div
              key={st.label}
              className="rounded-xl border border-slate-900/6 bg-white/80 px-2.5 py-2 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]"
            >
              <div className="font-mono text-[9px] uppercase tracking-[0.1em] text-[#64748B]">
                {st.label}
              </div>
              <div className="mt-0.5 text-xs font-bold text-[#0F172A] tabular-nums">
                {st.value}
              </div>
            </div>
          ))}
        </div>

        {/* Interactive stacked mode switcher tabs */}
        <div className="mt-3 flex items-center gap-1 rounded-full border border-slate-900/6 bg-slate-100/75 p-1">
          {DECK_MODES.map((item, idx) => {
            const active = idx === modeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setModeIndex(idx)}
                className={`relative flex-1 rounded-full px-2 py-1.5 text-[11px] font-semibold transition-colors ${
                  active ? "text-white" : "text-[#475569] hover:text-[#0F172A]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="spatial-deck-tab"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full shadow-sm"
                    style={{ backgroundColor: item.accentHex }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
