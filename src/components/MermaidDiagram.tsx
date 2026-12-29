"use client";

import { useEffect, useId, useState } from "react";
import { AlertCircle, Loader2 } from "lucide-react";

interface MermaidDiagramProps {
  chart: string;
}

const NODE_PALETTES = [
  { fill: "#EFF6FF", stroke: "#2563EB", text: "#1E3A8A" }, // cobalt
  { fill: "#ECFDF5", stroke: "#059669", text: "#064E3B" }, // emerald
  { fill: "#FFF7ED", stroke: "#F26419", text: "#7C2D12" }, // orange
  { fill: "#F5F3FF", stroke: "#7C3AED", text: "#4C1D95" }, // violet
  { fill: "#F0F9FF", stroke: "#0284C7", text: "#0C4A6E" }, // sky
];

function applyMultiColorClasses(rawChart: string): string {
  // Collect node IDs cleanly without altering subgraph headers or edges
  const nodeIds = new Set<string>();
  const matches = rawChart.matchAll(/\b([A-Z][A-Z0-9_]*)\s*(?:\["|\[\("|\[\()/g);
  for (const m of matches) {
    if (m[1] !== "subgraph") nodeIds.add(m[1]);
  }
  if (nodeIds.size === 0) return rawChart;

  const classDefs = NODE_PALETTES.map(
    (p, idx) =>
      `classDef prism${idx} fill:${p.fill},stroke:${p.stroke},stroke-width:1.6px,color:${p.text},font-weight:600;`
  ).join("\n");

  const assignments = [...nodeIds]
    .map((id, idx) => `class ${id} prism${idx % NODE_PALETTES.length};`)
    .join("\n");

  return `${rawChart}\n${classDefs}\n${assignments}`;
}

export function MermaidDiagram({ chart }: MermaidDiagramProps) {
  const reactId = useId().replace(/:/g, "");
  const [svg, setSvg] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");

    (async () => {
      try {
        const mermaid = (await import("mermaid")).default;
        mermaid.initialize({
          startOnLoad: false,
          theme: "base",
          securityLevel: "strict",
          themeVariables: {
            darkMode: false,
            background: "#FFFFFF",
            primaryColor: "#EFF6FF",
            primaryTextColor: "#0F172A",
            primaryBorderColor: "#2563EB",
            secondaryColor: "#ECFDF5",
            secondaryTextColor: "#064E3B",
            secondaryBorderColor: "#059669",
            tertiaryColor: "#FFF7ED",
            tertiaryTextColor: "#7C2D12",
            tertiaryBorderColor: "#F26419",
            lineColor: "#64748B",
            textColor: "#0F172A",
            fontFamily: "var(--font-jetbrains-mono), monospace",
            fontSize: "12px",
            clusterBkg: "#F8FAFC",
            clusterBorder: "#CBD5E1",
            edgeLabelBackground: "#FFFFFF",
          },
          flowchart: {
            curve: "basis",
            padding: 18,
          },
        });

        const coloredChart = applyMultiColorClasses(chart);
        const uniqueId = `mermaid-prism-${reactId}-${Math.random().toString(36).slice(2, 8)}`;
        const { svg: rendered } = await mermaid.render(uniqueId, coloredChart);
        if (active) {
          setSvg(rendered);
          setLoading(false);
        }
      } catch (err) {
        if (active) {
          setError(err instanceof Error ? err.message : "Diagram render unavailable");
          setLoading(false);
        }
      }
    })();

    return () => {
      active = false;
    };
  }, [chart, reactId]);

  if (loading) {
    return (
      <div className="flex min-h-[180px] items-center justify-center rounded-3xl border border-white/90 bg-white/80 p-6 text-[#64748B] shadow-sm backdrop-blur-xl">
        <Loader2 className="mr-2 h-4 w-4 animate-spin text-[var(--lens-from)]" />
        <span className="font-mono text-xs">Rendering architecture blueprint…</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-4 text-xs text-[#475569]">
        <div className="mb-2 flex items-center gap-2 text-[#F26419]">
          <AlertCircle className="h-4 w-4" />
          <span className="font-mono">Mermaid source preview</span>
        </div>
        <pre className="overflow-x-auto font-mono text-[11px] leading-relaxed text-[#475569]">
          {chart}
        </pre>
      </div>
    );
  }

  return (
    <div
      className="mermaid-host overflow-x-auto rounded-3xl border border-white/90 bg-white/85 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,1),0_14px_34px_-20px_rgba(15,23,42,0.14),0_0_0_1px_rgba(15,23,42,0.06)] backdrop-blur-xl sm:p-7"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
