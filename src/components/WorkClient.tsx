"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Link2 } from "lucide-react";
import { LENS_OPTIONS, PROJECTS, SITE_CONFIG, type LensId } from "@/data/portfolio";
import { ProjectCard } from "./ProjectCard";
import { useSiteShell } from "./SiteShell";

const VALID_LENSES = new Set<LensId>(["all", "fullstack", "cloud", "systems", "ai"]);

export function WorkClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { copyText, setGlobalLens } = useSiteShell();

  const initialParam = searchParams.get("lens") as LensId | null;
  const [activeLens, setActiveLens] = useState<LensId>(
    initialParam && VALID_LENSES.has(initialParam) ? initialParam : "all"
  );

  useEffect(() => {
    const param = searchParams.get("lens") as LensId | null;
    const nextLens: LensId = param && VALID_LENSES.has(param) ? param : "all";
    setActiveLens(nextLens);
    setGlobalLens(nextLens);
  }, [searchParams, setGlobalLens]);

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
    setGlobalLens(lens);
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
      {/* Prismatic page header */}
      <header className="max-w-2xl pt-2">
        <div
          className="inline-flex items-center gap-2 rounded-full border border-white/90 bg-white/80 px-3 py-1 font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#475569] shadow-sm backdrop-blur-md"
        >
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: "var(--lens-from)" }}
          />
          Engineering Archive · 8 Projects
        </div>
        <h1 className="mt-3 text-4xl font-extrabold tracking-[-0.035em] text-[#0F172A] sm:text-5xl">
          Selected <span className="lens-gradient-text">Work</span>
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#475569]">
          Production consoles, C++17 simulation engines, hybrid cloud automation, and AI research
          prototypes — ordered dynamically for{" "}
          <span className="font-semibold text-[#0F172A]">{currentLens.label}</span>.
        </p>
      </header>

      {/* Dynamic lens filter bar + Copy tailored link */}
      <div className="flex flex-col gap-3 rounded-[24px] border border-white/90 bg-white/75 p-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_10px_28px_-18px_rgba(15,23,42,0.14),0_0_0_1px_rgba(15,23,42,0.06)] backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between sm:rounded-full sm:px-3">
        <div className="flex flex-wrap items-center gap-1">
          {LENS_OPTIONS.map((lens) => {
            const isActive = lens.id === activeLens;
            return (
              <button
                key={lens.id}
                type="button"
                onClick={() => handleSelectLens(lens.id)}
                aria-pressed={isActive}
                className={`relative rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  isActive ? "text-white" : "text-[#475569] hover:text-[#0F172A]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="work-lens-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full shadow-sm"
                    style={{
                      background:
                        "linear-gradient(120deg, var(--lens-from), var(--lens-mid))",
                    }}
                  />
                )}
                <span className="relative z-10">
                  {lens.label === "All Disciplines" ? "All" : lens.label}
                </span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleCopyTailored}
          className="inline-flex w-fit items-center gap-1.5 rounded-full border border-slate-900/10 bg-white px-3.5 py-1.5 font-mono text-[11px] font-medium text-[#0F172A] shadow-sm transition-colors hover:border-slate-900/30"
        >
          <Link2 className="h-3.5 w-3.5" style={{ color: "var(--lens-from)" }} />
          <span>Copy tailored link</span>
        </button>
      </div>

      {/* 2-column prismatic project grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {sortedProjects.map((project, idx) => {
          const matchesLens = activeLens === "all" || project.lenses.includes(activeLens);
          const isTop = activeLens !== "all" && matchesLens && idx < 2;
          return (
            <div
              key={project.id}
              className={
                matchesLens ? "opacity-100" : "opacity-60 transition-opacity hover:opacity-100"
              }
            >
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
