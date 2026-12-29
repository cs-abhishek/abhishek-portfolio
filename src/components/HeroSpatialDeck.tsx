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

function drawSystemsGraph(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  prefersReduced: boolean
) {
  // 3-tier Core -> Aggregation -> Edge network topology
  const core = [
    { x: 0.36, y: 0.22 },
    { x: 0.64, y: 0.22 },
  ];
  const agg = [
    { x: 0.22, y: 0.52 },
    { x: 0.5, y: 0.48 },
    { x: 0.78, y: 0.52 },
  ];
  const edge = [
    { x: 0.12, y: 0.8 },
    { x: 0.28, y: 0.82 },
    { x: 0.43, y: 0.79 },
    { x: 0.57, y: 0.79 },
    { x: 0.72, y: 0.82 },
    { x: 0.88, y: 0.8 },
  ];

  const links: [{ x: number; y: number }, { x: number; y: number }][] = [
    [core[0], core[1]],
    [core[0], agg[0]],
    [core[0], agg[1]],
    [core[1], agg[1]],
    [core[1], agg[2]],
    [agg[0], edge[0]],
    [agg[0], edge[1]],
    [agg[1], edge[2]],
    [agg[1], edge[3]],
    [agg[2], edge[4]],
    [agg[2], edge[5]],
  ];

  // Subtle tier guide lines
  ctx.save();
  ctx.setLineDash([3, 5]);
  ctx.strokeStyle = "rgba(242, 100, 25, 0.14)";
  ctx.lineWidth = 1;
  [0.22, 0.5, 0.8].forEach((y) => {
    ctx.beginPath();
    ctx.moveTo(w * 0.06, y * h);
    ctx.lineTo(w * 0.94, y * h);
    ctx.stroke();
  });
  ctx.restore();

  // Links + routing packet pulses
  links.forEach(([a, b], idx) => {
    const x1 = a.x * w;
    const y1 = a.y * h;
    const x2 = b.x * w;
    const y2 = b.y * h;
    ctx.strokeStyle = idx === 0 ? "rgba(217, 119, 6, 0.5)" : "rgba(242, 100, 25, 0.32)";
    ctx.lineWidth = idx === 0 ? 2 : 1.4;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    if (!prefersReduced) {
      const u = ((t * (0.45 + (idx % 3) * 0.14) + idx * 0.17) % 1 + 1) % 1;
      const px = x1 + (x2 - x1) * u;
      const py = y1 + (y2 - y1) * u;
      ctx.beginPath();
      ctx.arc(px, py, 2.8, 0, Math.PI * 2);
      ctx.fillStyle = idx % 2 === 0 ? "#F26419" : "#D97706";
      ctx.fill();
    }
  });

  // Draw tier labels
  ctx.font = "600 8px monospace";
  ctx.fillStyle = "rgba(180, 83, 9, 0.65)";
  ctx.fillText("CORE", 10, 0.24 * h);
  ctx.fillText("AGG", 10, 0.52 * h);
  ctx.fillText("EDGE", 10, 0.82 * h);

  // Draw nodes
  const drawNodes = (pts: { x: number; y: number }[], r: number, col: string) => {
    pts.forEach((p) => {
      const px = p.x * w;
      const py = p.y * h;
      ctx.beginPath();
      ctx.arc(px, py, r * 2, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(242, 100, 25, 0.14)";
      ctx.fill();
      ctx.beginPath();
      ctx.arc(px, py, r, 0, Math.PI * 2);
      ctx.fillStyle = "#FFFFFF";
      ctx.fill();
      ctx.strokeStyle = col;
      ctx.lineWidth = 2;
      ctx.stroke();
    });
  };
  drawNodes(core, 7.5, "#EA580C");
  drawNodes(agg, 6, "#F26419");
  drawNodes(edge, 4.2, "#D97706");
}

function drawCloudGraph(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  prefersReduced: boolean
) {
  const lx = w * 0.21;
  const rx = w * 0.79;
  const cy = h * 0.5;

  // On-Prem box (left)
  ctx.fillStyle = "rgba(255,255,255,0.78)";
  ctx.strokeStyle = "rgba(5, 150, 105, 0.45)";
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.roundRect(lx - 42, cy - 42, 84, 84, 14);
  ctx.fill();
  ctx.stroke();
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = "rgba(5, 150, 105, 0.18)";
    ctx.beginPath();
    ctx.roundRect(lx - 28, cy - 26 + i * 20, 56, 12, 4);
    ctx.fill();
    ctx.fillStyle = i === 1 && !prefersReduced ? (Math.sin(t * 4) > 0 ? "#10B981" : "#059669") : "#059669";
    ctx.beginPath();
    ctx.arc(lx - 18, cy - 20 + i * 20, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.font = "600 8px monospace";
  ctx.fillStyle = "#047857";
  ctx.textAlign = "center";
  ctx.fillText("ON-PREM", lx, cy + 56);

  // AWS VPC Cloud box (right)
  ctx.fillStyle = "rgba(255,255,255,0.78)";
  ctx.strokeStyle = "rgba(14, 165, 233, 0.5)";
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.roundRect(rx - 44, cy - 42, 88, 84, 14);
  ctx.fill();
  ctx.stroke();
  // Mini cloud silhouette inside
  ctx.fillStyle = "rgba(14, 165, 233, 0.18)";
  ctx.beginPath();
  ctx.arc(rx - 10, cy + 2, 13, 0, Math.PI * 2);
  ctx.arc(rx + 6, cy - 6, 16, 0, Math.PI * 2);
  ctx.arc(rx + 18, cy + 4, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#0369A1";
  ctx.fillText("AWS VPC", rx, cy + 56);
  ctx.textAlign = "left";

  // Encrypted curved dual bridge tunnel
  const xStart = lx + 44;
  const xEnd = rx - 46;
  [-14, 0, 14].forEach((offset, idx) => {
    const grad = ctx.createLinearGradient(xStart, cy, xEnd, cy);
    grad.addColorStop(0, "rgba(5, 150, 105, 0.55)");
    grad.addColorStop(1, "rgba(14, 165, 233, 0.55)");
    ctx.strokeStyle = grad;
    ctx.lineWidth = idx === 1 ? 2.2 : 1.3;
    ctx.beginPath();
    ctx.moveTo(xStart, cy + offset);
    ctx.quadraticCurveTo(w * 0.5, cy + offset * 1.4 - 6 * Math.sin(t + idx), xEnd, cy + offset);
    ctx.stroke();

    if (!prefersReduced) {
      const dir = idx % 2 === 0 ? 1 : -1;
      const raw = (t * (0.42 + idx * 0.08) + idx * 0.33) % 1;
      const u = dir === 1 ? raw : 1 - raw;
      const px = xStart + (xEnd - xStart) * u;
      const py = cy + offset + (1 - Math.abs(u - 0.5) * 2) * (offset * 0.2 - 3 * Math.sin(t + idx));
      ctx.beginPath();
      ctx.arc(px, py, 3.2, 0, Math.PI * 2);
      ctx.fillStyle = dir === 1 ? "#059669" : "#0EA5E9";
      ctx.fill();
    }
  });

  // Central mTLS security shield rings
  const ringR = 20 + (prefersReduced ? 0 : Math.sin(t * 2.2) * 2.5);
  ctx.beginPath();
  ctx.arc(w * 0.5, cy, ringR, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(5, 150, 105, 0.32)";
  ctx.lineWidth = 1.6;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(w * 0.5, cy, 12, 0, Math.PI * 2);
  ctx.fillStyle = "#FFFFFF";
  ctx.fill();
  ctx.strokeStyle = "#059669";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(w * 0.5, cy, 4, 0, Math.PI * 2);
  ctx.fillStyle = "#0EA5E9";
  ctx.fill();
}

function drawProductGraph(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  prefersReduced: boolean
) {
  // Smooth animated API throughput area chart + live latency bars
  const padX = w * 0.08;
  const chartW = w * 0.84;
  const baseY = h * 0.66;
  const amp = h * 0.26;
  const points = 28;

  // Baseline
  ctx.strokeStyle = "rgba(37, 99, 235, 0.14)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(padX, baseY);
  ctx.lineTo(padX + chartW, baseY);
  ctx.stroke();

  // Primary spline curve
  const wave: { x: number; y: number }[] = [];
  for (let i = 0; i <= points; i++) {
    const f = i / points;
    const x = padX + f * chartW;
    const phase = prefersReduced ? 1.2 : t * 1.4;
    const v =
      0.5 +
      0.24 * Math.sin(f * 6.5 - phase) +
      0.16 * Math.cos(f * 11 + phase * 0.6) +
      0.1 * Math.sin(f * 3.1);
    const y = baseY - v * amp;
    wave.push({ x, y });
  }

  // Area fill under spline
  const areaGrad = ctx.createLinearGradient(0, baseY - amp, 0, baseY);
  areaGrad.addColorStop(0, "rgba(37, 99, 235, 0.28)");
  areaGrad.addColorStop(1, "rgba(6, 182, 212, 0.02)");
  ctx.beginPath();
  ctx.moveTo(wave[0].x, baseY);
  wave.forEach((p) => ctx.lineTo(p.x, p.y));
  ctx.lineTo(wave[wave.length - 1].x, baseY);
  ctx.closePath();
  ctx.fillStyle = areaGrad;
  ctx.fill();

  // Stroke line
  const lineGrad = ctx.createLinearGradient(padX, 0, padX + chartW, 0);
  lineGrad.addColorStop(0, "#2563EB");
  lineGrad.addColorStop(1, "#06B6D4");
  ctx.strokeStyle = lineGrad;
  ctx.lineWidth = 2.4;
  ctx.lineJoin = "round";
  ctx.beginPath();
  wave.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
  ctx.stroke();

  // Live glowing cursor dot scanning along curve
  const scanIdx = prefersReduced ? 18 : Math.floor(((t * 0.18) % 1) * (wave.length - 1));
  const cur = wave[scanIdx];
  ctx.beginPath();
  ctx.moveTo(cur.x, cur.y);
  ctx.lineTo(cur.x, baseY);
  ctx.strokeStyle = "rgba(6, 182, 212, 0.45)";
  ctx.setLineDash([2, 3]);
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.beginPath();
  ctx.arc(cur.x, cur.y, 8, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(37, 99, 235, 0.18)";
  ctx.fill();
  ctx.beginPath();
  ctx.arc(cur.x, cur.y, 4, 0, Math.PI * 2);
  ctx.fillStyle = "#2563EB";
  ctx.strokeStyle = "#FFFFFF";
  ctx.lineWidth = 1.8;
  ctx.fill();
  ctx.stroke();

  // Mini animated bar histogram along bottom
  const bars = 16;
  const barW = (chartW - (bars - 1) * 4) / bars;
  for (let i = 0; i < bars; i++) {
    const bh = 8 + Math.abs(Math.sin((prefersReduced ? 0.6 : t * 1.1) + i * 0.55)) * 22;
    ctx.fillStyle = i % 3 === 0 ? "rgba(6, 182, 212, 0.65)" : "rgba(37, 99, 235, 0.45)";
    ctx.beginPath();
    ctx.roundRect(padX + i * (barW + 4), h * 0.87 - bh, barW, bh, 3);
    ctx.fill();
  }
}

function drawAiGraph(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  prefersReduced: boolean
) {
  // ARC Prize 2026 abstract 5x5 transforming mosaic grid + semantic vector nodes
  const cols = 5;
  const rows = 5;
  const cell = Math.min(w * 0.082, h * 0.145);
  const gap = 4;
  const gridW = cols * cell + (cols - 1) * gap;
  const gridH = rows * cell + (rows - 1) * gap;
  const gx = w * 0.12;
  const gy = (h - gridH) / 2;

  const palette = ["#7C3AED", "#EC4899", "#3B82F6", "#A855F7", "#F8FAFC"];
  const stepTick = prefersReduced ? 0 : Math.floor(t * 0.9);

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const idx = (r * 3 + c * 5 + stepTick) % palette.length;
      const isWhite = idx === 4;
      ctx.fillStyle = isWhite ? "rgba(255,255,255,0.88)" : palette[idx];
      ctx.globalAlpha = isWhite ? 0.95 : 0.78 + 0.18 * Math.sin(t * 2 + r + c);
      ctx.beginPath();
      ctx.roundRect(gx + c * (cell + gap), gy + r * (cell + gap), cell, cell, 4);
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.strokeStyle = "rgba(124, 58, 237, 0.2)";
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  }

  // Right side: iterative reasoning semantic cluster + feedback loop
  const ox = w * 0.71;
  const oy = h * 0.5;
  const ringPts = 6;
  const radius = Math.min(w, h) * 0.24;

  // Dashed synthesis arrow from grid to reasoning core
  ctx.strokeStyle = "rgba(124, 58, 237, 0.45)";
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(gx + gridW + 8, oy);
  ctx.lineTo(ox - radius - 8, oy);
  ctx.stroke();
  if (!prefersReduced) {
    const u = (t * 0.7) % 1;
    const px = gx + gridW + 8 + (ox - radius - 8 - (gx + gridW + 8)) * u;
    ctx.beginPath();
    ctx.arc(px, oy, 3, 0, Math.PI * 2);
    ctx.fillStyle = "#EC4899";
    ctx.fill();
  }

  // Orbiting reasoning vector nodes
  const nodes: { x: number; y: number }[] = [];
  for (let i = 0; i < ringPts; i++) {
    const ang = (i / ringPts) * Math.PI * 2 + (prefersReduced ? 0.2 : t * 0.38);
    nodes.push({ x: ox + Math.cos(ang) * radius, y: oy + Math.sin(ang) * radius });
  }
  ctx.strokeStyle = "rgba(124, 58, 237, 0.25)";
  ctx.lineWidth = 1.2;
  nodes.forEach((n, idx) => {
    const nxt = nodes[(idx + 1) % nodes.length];
    ctx.beginPath();
    ctx.moveTo(ox, oy);
    ctx.lineTo(n.x, n.y);
    ctx.lineTo(nxt.x, nxt.y);
    ctx.stroke();
  });
  nodes.forEach((n, idx) => {
    ctx.beginPath();
    ctx.arc(n.x, n.y, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = idx % 2 === 0 ? "#7C3AED" : "#EC4899";
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = 1.5;
    ctx.fill();
    ctx.stroke();
  });
  // Core critic hub
  ctx.beginPath();
  ctx.arc(ox, oy, 12, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(124, 58, 237, 0.16)";
  ctx.fill();
  ctx.beginPath();
  ctx.arc(ox, oy, 7, 0, Math.PI * 2);
  ctx.fillStyle = "#FFFFFF";
  ctx.strokeStyle = "#7C3AED";
  ctx.lineWidth = 2;
  ctx.fill();
  ctx.stroke();
}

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

    let rafId = 0;
    const t0 = performance.now();

    const draw = (now: number) => {
      const t = prefersReduced ? 1.2 : (now - t0) * 0.001;
      const m = modeRef.current;

      ctx.clearRect(0, 0, w, h);

      // Subtle background grid
      ctx.strokeStyle = "rgba(15, 23, 42, 0.04)";
      ctx.lineWidth = 1;
      for (let x = 28; x < w; x += 28) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 28; y < h; y += 28) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      if (m.id === "systems") {
        drawSystemsGraph(ctx, w, h, t, prefersReduced);
      } else if (m.id === "cloud") {
        drawCloudGraph(ctx, w, h, t, prefersReduced);
      } else if (m.id === "product") {
        drawProductGraph(ctx, w, h, t, prefersReduced);
      } else {
        drawAiGraph(ctx, w, h, t, prefersReduced);
      }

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
