"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Briefcase, Layers } from "lucide-react";
import {
  EDUCATION,
  EXPERIENCE,
  LENS_OPTIONS,
  PROJECTS,
  SITE_CONFIG,
  type LensId,
} from "@/data/portfolio";
import { EngineeringProcessCard } from "./EngineeringProcessCard";
import { MapCard } from "./MapCard";
import { BookshelfCard, MusicCard } from "./MediaCards";
import { PortraitBadge } from "./PortraitBadge";
import { ProjectCard } from "./ProjectCard";
import { useSiteShell } from "./SiteShell";

const VALID_LENSES = new Set<LensId>(["all", "fullstack", "cloud", "systems", "ai"]);

export function HomeClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const reduceMotion = useReducedMotion();
  const { hasPortrait } = useSiteShell();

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

  const featuredTeasers = useMemo(() => {
    const sorted = [...PROJECTS].sort(
      (a, b) => (a.lensOrder[activeLens] ?? 99) - (b.lensOrder[activeLens] ?? 99)
    );
    return sorted.slice(0, 3);
  }, [activeLens]);

  const stackPreviews = useMemo(() => {
    return PROJECTS.filter((p) => p.id === "netdiag-sim" || p.id === "hybridbridge");
  }, []);

  const handleSelectLens = (lens: LensId) => {
    setActiveLens(lens);
    router.replace(lens === "all" ? "/" : `/?lens=${lens}`, { scroll: false });
  };

  return (
    <div className="space-y-10 sm:space-y-12">
      {/* ============================================================
          HERO BLOCK — Playful Editorial Reference Rhythm
      ============================================================ */}
      <section className="pt-4 sm:pt-8">
        <div className="max-w-[820px]">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            <h1 className="text-[clamp(2.35rem,6vw,4.35rem)] font-bold leading-[1.08] tracking-[-0.04em] text-[#111111]">
              <span className="inline-flex flex-wrap items-center">
                <span>Hi, I&apos;m</span>
                <PortraitBadge hasPortrait={hasPortrait} variant="inline" />
                <span>Abhishek!</span>
              </span>
              <br />
              <AnimatePresence mode="wait">
                <motion.span
                  key={currentLens.id}
                  initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="inline-block"
                >
                  <span className="font-medium text-[#9A9AA0]">I&apos;m a </span>
                  <span className="text-[#111111]">{currentLens.heroRole}</span>
                  <span className="font-medium text-[#9A9AA0]"> building</span>
                  <br />
                  <span className="text-[#F26419]">{currentLens.heroAccent}</span>
                </motion.span>
              </AnimatePresence>
            </h1>
          </motion.div>

          {/* Status badge */}
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E9E9E6] bg-white px-3.5 py-1.5 text-xs font-medium text-[#111111] shadow-[0_1px_2px_rgba(17,17,17,0.03)]">
              <span className="h-2 w-2 rounded-full bg-[#16A34A]" />
              {SITE_CONFIG.availability}
            </span>
            <span className="font-mono text-[11px] text-[#71717A]">
              {SITE_CONFIG.degree} · {SITE_CONFIG.university}
            </span>
          </div>

          {/* CTA + short 2-line pitch */}
          <div className="mt-7 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-7">
            <div className="flex shrink-0 items-center gap-2.5">
              <Link
                href={activeLens === "all" ? "/work" : `/work?lens=${activeLens}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#111111] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#27272A]"
              >
                <span>View my work</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center rounded-full border border-[#D6D6D1] bg-white px-5 py-3 text-sm font-medium text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#F0F0ED]"
              >
                Get in touch
              </Link>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#4B5563]">
              {currentLens.heroSubpitch}
            </p>
          </div>

          {/* Quiet lens selector strip for tailored resume links */}
          <div className="mt-7 flex flex-wrap items-center gap-1 sm:gap-1.5">
            <span className="mr-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#9A9AA0] sm:mr-1">
              View:
            </span>
            {LENS_OPTIONS.map((lens) => {
              const isActive = lens.id === activeLens;
              return (
                <button
                  key={lens.id}
                  type="button"
                  onClick={() => handleSelectLens(lens.id)}
                  aria-pressed={isActive}
                  className={`relative rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors sm:px-3 sm:text-xs ${
                    isActive
                      ? "bg-[#111111] text-white"
                      : "text-[#71717A] hover:bg-[#EAEAE5] hover:text-[#111111]"
                  }`}
                >
                  {lens.shortLabel}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================
          6-CARD EDITORIAL BENTO GRID
      ============================================================ */}
      <section aria-label="Editorial overview" className="grid grid-cols-1 gap-4 md:grid-cols-12">
        {/* Card 1: Experience Snapshot */}
        <div className="bento-card bento-card-interactive flex flex-col justify-between p-6 md:col-span-4">
          <div>
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#71717A]">
                Experience
              </span>
              <Briefcase className="h-4 w-4 text-[#71717A]" />
            </div>

            <div className="mt-5 space-y-4">
              {EXPERIENCE.map((exp) => (
                <div key={exp.id} className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold text-[#111111]">
                      {exp.company}
                    </div>
                    <div className="truncate text-xs text-[#71717A]">
                      {exp.id === "cortexa" ? "Software Dev Intern" : "Core Dev Intern"}
                    </div>
                  </div>
                  <span className="shrink-0 font-mono text-[11px] text-[#71717A] tabular-nums">
                    {exp.shortYear}
                  </span>
                </div>
              ))}

              <div className="flex items-start justify-between gap-3 border-t border-[#E9E9E6] pt-3.5">
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold text-[#111111]">
                    {EDUCATION[0].institution}
                  </div>
                  <div className="truncate text-xs text-[#71717A]">B.Tech CSE</div>
                </div>
                <span className="shrink-0 font-mono text-[11px] text-[#71717A] tabular-nums">
                  2023–27
                </span>
              </div>
            </div>
          </div>

          <Link
            href="/experience"
            className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#111111] transition-colors hover:text-[#F26419]"
          >
            <span>Full timeline</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Card 2: Featured Work Stack */}
        <div className="bento-card bento-card-interactive flex flex-col justify-between p-6 md:col-span-5">
          <div>
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#71717A]">
                Featured Work
              </span>
              <Layers className="h-4 w-4 text-[#71717A]" />
            </div>

            <div className="mt-4 space-y-2.5">
              {stackPreviews.map((proj) => (
                <Link
                  key={proj.id}
                  href={`/work/${proj.id}`}
                  className="group flex items-center gap-3.5 rounded-2xl border border-[#E9E9E6] bg-[#F7F7F5] p-2.5 transition-colors hover:border-[#D6D6D1] hover:bg-white"
                >
                  <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-xl bg-[#0B0D12]">
                    <Image
                      src={proj.image}
                      alt={proj.title}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="truncate text-sm font-semibold text-[#111111] group-hover:text-[#F26419]">
                        {proj.title}
                      </span>
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#F0FDF4] px-2 py-0.5 font-mono text-[9px] font-medium text-[#15803D]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A]" />
                        LIVE
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-xs text-[#71717A]">{proj.subtitle}</p>
                  </div>
                  <ArrowUpRight className="mr-1 h-4 w-4 shrink-0 text-[#9A9AA0] transition-colors group-hover:text-[#111111]" />
                </Link>
              ))}
            </div>
          </div>

          <Link
            href="/work"
            className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#111111] transition-colors hover:text-[#F26419]"
          >
            <span>All 8 projects</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Card 3: Currently On Repeat */}
        <div className="md:col-span-3">
          <MusicCard />
        </div>

        {/* Card 4: On the Bookshelf */}
        <div className="md:col-span-4">
          <BookshelfCard />
        </div>

        {/* Card 5: Greater Noida Location Map */}
        <div className="md:col-span-3">
          <MapCard />
        </div>

        {/* Card 6: Interactive How I Engineer */}
        <div className="md:col-span-5">
          <EngineeringProcessCard compact />
        </div>
      </section>

      {/* ============================================================
          SELECTED WORK TEASER ROW
      ============================================================ */}
      <section aria-label="Selected work previews" className="pt-4">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <div className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#71717A]">
              Selected Work
            </div>
            <h2 className="mt-1 text-2xl font-bold tracking-[-0.03em] text-[#111111] sm:text-3xl">
              Recent builds &amp; case studies
            </h2>
          </div>
          <Link
            href={activeLens === "all" ? "/work" : `/work?lens=${activeLens}`}
            className="hidden shrink-0 items-center gap-1.5 text-sm font-medium text-[#111111] transition-colors hover:text-[#F26419] sm:inline-flex"
          >
            <span>View archive</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {featuredTeasers.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              highlightBadge={activeLens !== "all" && idx === 0 ? "Top Match" : undefined}
            />
          ))}
        </div>

        <div className="mt-6 sm:hidden">
          <Link
            href="/work"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111111]"
          >
            <span>View all 8 projects</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
