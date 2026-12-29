"use client";

import { useEffect, useId, useState } from "react";
import { AlertCircle, Loader2 } from "lucide-react";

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
            darkMode: false,
            background: "#FFFFFF",
            primaryColor: "#FFFFFF",
            primaryTextColor: "#111111",
            primaryBorderColor: "#D6D6D1",
            secondaryColor: "#F7F7F5",
            secondaryTextColor: "#111111",
            secondaryBorderColor: "#D6D6D1",
            tertiaryColor: "#FFF5EE",
            tertiaryTextColor: "#111111",
            tertiaryBorderColor: "#F26419",
            lineColor: "#71717A",
            textColor: "#111111",
            fontFamily: "var(--font-jetbrains-mono), monospace",
            fontSize: "12px",
            clusterBkg: "#F7F7F5",
            clusterBorder: "#E5E5E0",
            edgeLabelBackground: "#FFFFFF",
          },
          flowchart: {
            curve: "basis",
            padding: 16,
          },
        });

        const uniqueId = `mermaid-light-${reactId}-${Math.random().toString(36).slice(2, 8)}`;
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
      <div className="flex min-h-[180px] items-center justify-center rounded-2xl border border-[#E9E9E6] bg-[#FFFFFF] p-6 text-[#71717A]">
        <Loader2 className="mr-2 h-4 w-4 animate-spin text-[#F26419]" />
        <span className="font-mono text-xs">Rendering architecture diagram…</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-[#E9E9E6] bg-[#FFFFFF] p-4 text-xs text-[#4B5563]">
        <div className="mb-2 flex items-center gap-2 text-[#F26419]">
          <AlertCircle className="h-4 w-4" />
          <span className="font-mono">Mermaid source preview</span>
        </div>
        <pre className="overflow-x-auto font-mono text-[11px] leading-relaxed text-[#4B5563]">
          {chart}
        </pre>
      </div>
    );
  }

  return (
    <div
      className="mermaid-host overflow-x-auto rounded-2xl border border-[#E9E9E6] bg-[#FFFFFF] p-4 sm:p-6"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
