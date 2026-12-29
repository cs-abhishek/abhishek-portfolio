"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Link2 } from "lucide-react";
import { LENS_OPTIONS, PROJECTS, SITE_CONFIG, type LensId } from "@/data/portfolio";
import { ProjectCard } from "./ProjectCard";
import { useSiteShell } from "./SiteShell";

const VALID_LENSES = new Set<LensId>(["all", "fullstack", "cloud", "systems", "ai"]);

export function WorkClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { copyText } = useSiteShell();

  const initialParam = searchParams.get("lens") as LensId | null;
  const [activeLens, setActiveLens] = useState<LensId>(
    initialParam && VALID_LENSES.has(initialParam) ? initialParam : "all"
  );

  useEffect(() => {
    const param = searchParams.get("lens") as LensId | null;
    if (param && VALID_LENSES.has(param)) {
      setActiveLens(param);
    } else if (!param) {
      setActiveLens("all");
    }
  }, [searchParams]);

  const currentLens = useMemo(
    () => LENS_OPTIONS.find((l) => l.id === activeLens) ?? LENS_OPTIONS[0],
    [activeLens]
  );

  const sortedProjects = useMemo(() => {
    return [...PROJECTS].sort(
      (a, b) => (a.lensOrder[activeLens] ?? 99) - (b.lensOrder[activeLens] ?? 99)
    );
  }, [activeLens]);

  const handleSelectLens = (lens: LensId) => {
    setActiveLens(lens);
    router.replace(lens === "all" ? "/work" : `/work?lens=${lens}`, { scroll: false });
  };

  const handleCopyTailored = () => {
    const origin =
      typeof window !== "undefined" ? window.location.origin : SITE_CONFIG.siteUrl;
    const url = activeLens === "all" ? `${origin}/work` : `${origin}/work?lens=${activeLens}`;
    copyText(
      url,
      `Copied ${activeLens === "all" ? "/work" : `/work?lens=${activeLens}`}`
    );
  };

  return (
    <div className="space-y-8">
      {/* Page header */}
      <header className="max-w-2xl pt-2">
        <div className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#71717A]">
          Engineering Archive · 8 Projects
        </div>
        <h1 className="mt-2 text-4xl font-bold tracking-[-0.035em] text-[#111111] sm:text-5xl">
          Selected Work
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#4B5563]">
          Production consoles, C++17 simulation engines, hybrid cloud automation, and AI research
          prototypes — ordered by relevance for{" "}
          <span className="font-medium text-[#111111]">{currentLens.label}</span>.
        </p>
      </header>

      {/* Filter bar + Copy tailored link */}
      <div className="flex flex-col gap-3 rounded-[20px] border border-[#E9E9E6] bg-white p-2.5 sm:flex-row sm:items-center sm:justify-between sm:rounded-full sm:px-3">
        <div className="flex flex-wrap items-center gap-1">
          {LENS_OPTIONS.map((lens) => {
            const isActive = lens.id === activeLens;
            return (
              <button
                key={lens.id}
                type="button"
                onClick={() => handleSelectLens(lens.id)}
                aria-pressed={isActive}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  isActive
                    ? "bg-[#111111] text-white"
                    : "text-[#4B5563] hover:bg-[#F4F4F2] hover:text-[#111111]"
                }`}
              >
                {lens.label === "All Disciplines" ? "All" : lens.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleCopyTailored}
          className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#E5E5E0] bg-[#F7F7F5] px-3 py-1.5 font-mono text-[11px] text-[#4B5563] transition-colors hover:border-[#111111] hover:text-[#111111]"
        >
          <Link2 className="h-3.5 w-3.5" />
          <span>Copy tailored link</span>
        </button>
      </div>

      {/* 2-column editorial project grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {sortedProjects.map((project, idx) => {
          const matchesLens = activeLens === "all" || project.lenses.includes(activeLens);
          const isTop = activeLens !== "all" && matchesLens && idx < 2;
          return (
            <div key={project.id} className={matchesLens ? "opacity-100" : "opacity-60 transition-opacity hover:opacity-100"}>
              <ProjectCard
                project={project}
                highlightBadge={isTop ? "Best Match" : undefined}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
