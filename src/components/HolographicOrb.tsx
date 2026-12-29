"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface HolographicOrbProps {
  className?: string;
  accent?: "cyan" | "indigo" | "emerald";
}

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

const PALETTE = {
  cyan: {
    primary: [56, 189, 248],
    secondary: [129, 140, 248],
    highlight: [52, 211, 153],
  },
  indigo: {
    primary: [129, 140, 248],
    secondary: [167, 139, 250],
    highlight: [56, 189, 248],
  },
  emerald: {
    primary: [52, 211, 153],
    secondary: [56, 189, 248],
    highlight: [129, 140, 248],
  },
};

export function HolographicOrb({ className, accent = "cyan" }: HolographicOrbProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const accentRef = useRef(accent);
  accentRef.current = accent;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Generate Fibonacci sphere lattice (representing distributed network nodes)
    const NODE_COUNT = 88;
    const nodes: Vec3[] = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < NODE_COUNT; i++) {
      const y = 1 - (i / (NODE_COUNT - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      nodes.push({
        x: Math.cos(theta) * r,
        y,
        z: Math.sin(theta) * r,
      });
    }

    // Precompute neighbor edges for crisp constellation mesh
    const edges: [number, number][] = [];
    for (let i = 0; i < NODE_COUNT; i++) {
      for (let j = i + 1; j < NODE_COUNT; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const dz = nodes[i].z - nodes[j].z;
        const d2 = dx * dx + dy * dy + dz * dz;
        if (d2 < 0.24) {
          edges.push([i, j]);
        }
      }
    }

    // Outer orbiting telemetry satellites
    const satellites = [
      { radius: 1.24, speed: 0.42, tiltX: 0.45, tiltZ: 0.28, phase: 0.4 },
      { radius: 1.38, speed: -0.28, tiltX: -0.62, tiltZ: -0.35, phase: 2.1 },
      { radius: 1.16, speed: 0.34, tiltX: 0.95, tiltZ: 0.12, phase: 4.0 },
    ];

    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width || 420;
      height = rect.height || 420;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    let pointerX = 0;
    let pointerY = 0;
    let targetX = 0;
    let targetY = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      targetX = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width - 0.5) * 2));
      targetY = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height - 0.5) * 2));
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    let rafId = 0;
    let start = performance.now();

    const drawFrame = (now: number) => {
      const elapsed = prefersReduced ? 1.4 : (now - start) * 0.001;
      pointerX += (targetX - pointerX) * 0.05;
      pointerY += (targetY - pointerY) * 0.05;

      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const baseR = Math.min(width, height) * 0.31;

      const pal = PALETTE[accentRef.current];
      const [pr, pg, pb] = pal.primary;
      const [sr, sg, sb] = pal.secondary;
      const [hr, hg, hb] = pal.highlight;

      // Ambient iridescent glass glow behind orb
      const aura = ctx.createRadialGradient(cx, cy, baseR * 0.15, cx, cy, baseR * 1.55);
      aura.addColorStop(0, `rgba(${pr}, ${pg}, ${pb}, 0.24)`);
      aura.addColorStop(0.45, `rgba(${sr}, ${sg}, ${sb}, 0.13)`);
      aura.addColorStop(0.75, `rgba(${hr}, ${hg}, ${hb}, 0.05)`);
      aura.addColorStop(1, "rgba(4, 5, 10, 0)");
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(cx, cy, baseR * 1.55, 0, Math.PI * 2);
      ctx.fill();

      // Core frosted sphere silhouette
      const coreGrad = ctx.createRadialGradient(
        cx - baseR * 0.28,
        cy - baseR * 0.32,
        baseR * 0.08,
        cx,
        cy,
        baseR * 1.02
      );
      coreGrad.addColorStop(0, "rgba(241, 245, 249, 0.14)");
      coreGrad.addColorStop(0.35, `rgba(${pr}, ${pg}, ${pb}, 0.10)`);
      coreGrad.addColorStop(0.75, "rgba(15, 20, 35, 0.42)");
      coreGrad.addColorStop(1, `rgba(${sr}, ${sg}, ${sb}, 0.22)`);

      ctx.beginPath();
      ctx.arc(cx, cy, baseR, 0, Math.PI * 2);
      ctx.fillStyle = coreGrad;
      ctx.fill();
      ctx.strokeStyle = `rgba(${pr}, ${pg}, ${pb}, 0.26)`;
      ctx.lineWidth = 1;
      ctx.stroke();

      // Rotation angles with smooth pointer tilt
      const rotY = elapsed * 0.22 + pointerX * 0.55;
      const rotX = 0.28 + pointerY * 0.36 + Math.sin(elapsed * 0.25) * 0.06;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const project = (v: Vec3, scale = 1) => {
        const x1 = v.x * cosY - v.z * sinY;
        const z1 = v.x * sinY + v.z * cosY;
        const y2 = v.y * cosX - z1 * sinX;
        const z2 = v.y * sinX + z1 * cosX;
        const fov = 3.2;
        const p = fov / (fov - z2 * 0.65);
        return {
          x: cx + x1 * baseR * scale * p,
          y: cy + y2 * baseR * scale * p,
          z: z2,
          p,
        };
      };

      const projected = nodes.map((n) => project(n, 1));

      // Draw orbital glass rings
      satellites.forEach((sat, idx) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(sat.tiltZ + pointerX * 0.12);
        const rx = baseR * sat.radius;
        const ry = baseR * sat.radius * (0.28 + Math.abs(Math.sin(sat.tiltX)) * 0.22);

        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        ctx.strokeStyle =
          idx === 0
            ? `rgba(${pr}, ${pg}, ${pb}, 0.28)`
            : idx === 1
            ? `rgba(${sr}, ${sg}, ${sb}, 0.22)`
            : `rgba(${hr}, ${hg}, ${hb}, 0.18)`;
        ctx.lineWidth = idx === 0 ? 1.2 : 0.9;
        ctx.stroke();

        // Moving satellite node
        const a = elapsed * sat.speed + sat.phase;
        const sx = Math.cos(a) * rx;
        const sy = Math.sin(a) * ry;
        const pulse = ctx.createRadialGradient(sx, sy, 0, sx, sy, 10);
        const col = idx === 0 ? `${pr},${pg},${pb}` : idx === 1 ? `${sr},${sg},${sb}` : `${hr},${hg},${hb}`;
        pulse.addColorStop(0, `rgba(241, 245, 249, 0.95)`);
        pulse.addColorStop(0.35, `rgba(${col}, 0.75)`);
        pulse.addColorStop(1, `rgba(${col}, 0)`);
        ctx.fillStyle = pulse;
        ctx.beginPath();
        ctx.arc(sx, sy, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // Draw constellation links
      ctx.lineWidth = 0.85;
      for (const [i, j] of edges) {
        const a = projected[i];
        const b = projected[j];
        const depth = (a.z + b.z) * 0.5;
        const alpha = Math.max(0.04, Math.min(0.42, (depth + 1.0) * 0.2));
        const mix = (i + j) % 3 === 0;
        ctx.strokeStyle = mix
          ? `rgba(${sr}, ${sg}, ${sb}, ${alpha})`
          : `rgba(${pr}, ${pg}, ${pb}, ${alpha})`;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      // Draw constellation nodes sorted back-to-front
      const sorted = projected
        .map((pt, idx) => ({ ...pt, idx }))
        .sort((a, b) => a.z - b.z);

      for (const pt of sorted) {
        const norm = (pt.z + 1) * 0.5; // 0..1
        const r = 1.2 + norm * 2.1;
        const alpha = 0.22 + norm * 0.78;
        const isEmerald = pt.idx % 11 === 0;
        const isIndigo = pt.idx % 5 === 0;
        const col = isEmerald
          ? `${hr}, ${hg}, ${hb}`
          : isIndigo
          ? `${sr}, ${sg}, ${sb}`
          : `${pr}, ${pg}, ${pb}`;

        if (norm > 0.68) {
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, r * 3.1, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${col}, ${alpha * 0.16})`;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(pt.x, pt.y, r, 0, Math.PI * 2);
        ctx.fillStyle = norm > 0.8 ? `rgba(241, 245, 249, ${alpha})` : `rgba(${col}, ${alpha})`;
        ctx.fill();
      }

      // Subtle inner specular highlight arc
      ctx.beginPath();
      ctx.arc(cx, cy, baseR * 0.94, Math.PI * 1.12, Math.PI * 1.56);
      ctx.strokeStyle = "rgba(255, 255, 255, 0.22)";
      ctx.lineWidth = 1.4;
      ctx.lineCap = "round";
      ctx.stroke();

      if (!prefersReduced) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    if (prefersReduced) {
      drawFrame(start);
    } else {
      rafId = requestAnimationFrame(drawFrame);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, []);

  return (
    <div
      className={cn("relative aspect-square w-full select-none", className)}
      aria-label="Interactive holographic network constellation visual"
      role="img"
    >
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}
