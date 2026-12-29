"use client";

import { useEffect, useId, useState } from "react";
import { Loader2, AlertCircle } from "lucide-react";

interface MermaidDiagramProps {
  chart: string;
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
            darkMode: true,
            background: "transparent",
            primaryColor: "#0F172A",
            primaryTextColor: "#F1F5F9",
            primaryBorderColor: "#38BDF8",
            secondaryColor: "#14182D",
            secondaryTextColor: "#E2E8F0",
            secondaryBorderColor: "#818CF8",
            tertiaryColor: "#0D1E1B",
            tertiaryTextColor: "#D1FAE5",
            tertiaryBorderColor: "#34D399",
            lineColor: "#38BDF8",
            textColor: "#E2E8F0",
            fontFamily: "var(--font-jetbrains-mono), monospace",
            fontSize: "12px",
            clusterBkg: "rgba(15, 20, 35, 0.65)",
            clusterBorder: "rgba(148, 163, 184, 0.25)",
          },
          flowchart: {
            curve: "basis",
            padding: 16,
          },
        });

        const uniqueId = `mermaid-${reactId}-${Math.random().toString(36).slice(2, 8)}`;
        const { svg: rendered } = await mermaid.render(uniqueId, chart);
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
      <div className="flex min-h-[180px] items-center justify-center rounded-xl border border-white/10 bg-[#070A13]/80 p-6 text-slate-400">
        <Loader2 className="mr-2 h-4 w-4 animate-spin text-cyan-400" />
        <span className="font-mono text-xs">Rendering architecture blueprint…</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-white/10 bg-[#070A13]/80 p-4 text-xs text-slate-300">
        <div className="mb-2 flex items-center gap-2 text-amber-300">
          <AlertCircle className="h-4 w-4" />
          <span className="font-mono">Mermaid source preview</span>
        </div>
        <pre className="overflow-x-auto font-mono text-[11px] leading-relaxed text-slate-400">
          {chart}
        </pre>
      </div>
    );
  }

  return (
    <div
      className="mermaid-host overflow-x-auto rounded-xl border border-white/10 bg-[#060913]/90 p-4 sm:p-5"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
