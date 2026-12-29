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
  PROJECT_THEMES,
  SITE_CONFIG,
  type LensId,
} from "@/data/portfolio";
import { EngineeringProcessCard } from "./EngineeringProcessCard";
import { HeroSpatialDeck } from "./HeroSpatialDeck";
import { MapCard } from "./MapCard";
import { BookshelfCard, MusicCard } from "./MediaCards";
import { PortraitBadge } from "./PortraitBadge";
import { PrismCard } from "./PrismCard";
import { ProjectCard } from "./ProjectCard";
import { useSiteShell } from "./SiteShell";
import { TelemetryStrip } from "./TelemetryStrip";

const VALID_LENSES = new Set<LensId>(["all", "fullstack", "cloud", "systems", "ai"]);

export function HomeClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const reduceMotion = useReducedMotion();
  const { hasPortrait, setGlobalLens } = useSiteShell();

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
    setGlobalLens(lens);
    router.replace(lens === "all" ? "/" : `/?lens=${lens}`, { scroll: false });
  };

  return (
    <div className="space-y-10 sm:space-y-12">
      {/* ============================================================
          12-COLUMN ASYMMETRIC HERO SHOWCASE (7 editorial + 5 Spatial Deck)
      ============================================================ */}
      <section className="grid grid-cols-1 items-center gap-10 pt-2 lg:grid-cols-12 lg:gap-8 lg:pt-6">
        {/* Left 7 cols */}
        <div className="lg:col-span-7">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="text-[clamp(2.35rem,5.2vw,4.1rem)] font-extrabold leading-[1.06] tracking-[-0.04em] text-[#0F172A]">
              <span className="inline-flex flex-wrap items-center">
                <span>Hi, I&apos;m</span>
                <PortraitBadge hasPortrait={hasPortrait} variant="inline" />
                <span>Abhishek!</span>
              </span>
              <br />
              <AnimatePresence mode="wait">
                <motion.span
                  key={currentLens.id}
                  initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="inline-block"
                >
                  <span className="font-medium text-[#94A3B8]">I&apos;m a </span>
                  <span className="text-[#0F172A]">{currentLens.heroRole}</span>
                  <span className="font-medium text-[#94A3B8]"> building</span>
                  <br />
                  <span className="lens-gradient-text">{currentLens.heroAccent}</span>
                </motion.span>
              </AnimatePresence>
            </h1>
          </motion.div>

          {/* Status & Education line */}
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-white/85 px-3.5 py-1.5 text-xs font-semibold text-[#0F172A] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_4px_14px_rgba(16,185,129,0.12)] backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {SITE_CONFIG.availability}
            </span>
            <span className="font-mono text-[11px] text-[#64748B]">
              {SITE_CONFIG.degree} · {SITE_CONFIG.university}
            </span>
          </div>

          {/* Pitch */}
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#475569]">
            {currentLens.heroSubpitch}
          </p>

          {/* Shimmering Primary CTA + Secondary */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href={activeLens === "all" ? "/work" : `/work?lens=${activeLens}`}
              className="btn-prism-shimmer inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_-8px_var(--lens-shadow),0_4px_12px_rgba(15,23,42,0.14)] transition-transform duration-200 hover:-translate-y-0.5"
              style={{
                background:
                  "linear-gradient(115deg, #0F172A 0%, #1E293B 42%, var(--lens-from) 130%)",
              }}
            >
              <span>View my work</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center rounded-full border border-slate-900/12 bg-white/85 px-5 py-3 text-sm font-semibold text-[#0F172A] shadow-[inset_0_1px_0_rgba(255,255,255,1),0_4px_14px_rgba(15,23,42,0.05)] backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-slate-900/28 hover:bg-white"
            >
              Get in touch
            </Link>
          </div>

          {/* Dynamic Lens Engine switcher */}
          <div className="mt-7 inline-flex max-w-full flex-wrap items-center gap-1 rounded-full border border-white/90 bg-white/70 p-1 shadow-[0_4px_16px_rgba(15,23,42,0.05)] backdrop-blur-xl">
            <span className="pl-2.5 pr-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#64748B]">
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
                  className={`relative rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors sm:px-3 sm:text-xs ${
                    isActive
                      ? "text-white"
                      : "text-[#475569] hover:text-[#0F172A]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="home-lens-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full shadow-sm"
                      style={{
                        background:
                          "linear-gradient(120deg, var(--lens-from), var(--lens-mid))",
                      }}
                    />
                  )}
                  <span className="relative z-10">{lens.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right 5 cols — Dynamic Spatial Glass Deck */}
        <div className="lg:col-span-5">
          <HeroSpatialDeck />
        </div>
      </section>

      {/* ============================================================
          LIVE ENGINEERING TELEMETRY STRIP (Count-up + Sparklines)
      ============================================================ */}
      <TelemetryStrip />

      {/* ============================================================
          6-CARD VIBRANT EDITORIAL BENTO GRID
      ============================================================ */}
      <section aria-label="Editorial overview" className="grid grid-cols-1 gap-4 md:grid-cols-12">
        {/* Card 1: Experience Snapshot with gradient monograms + timeline beam */}
        <PrismCard tint="#2563EB" className="p-6 md:col-span-4">
          <div className="flex h-full flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#64748B]">
                  Experience
                </span>
                <Briefcase className="h-4 w-4 text-[#2563EB]" />
              </div>

              <div className="relative mt-5 space-y-4 pl-1">
                {/* Vertical gradient timeline beam */}
                <span
                  aria-hidden="true"
                  className="absolute bottom-4 left-[21px] top-4 w-[2px] rounded-full bg-gradient-to-b from-[#2563EB] via-[#10B981] to-[#F26419]"
                />

                {[
                  {
                    mono: "CX",
                    grad: "from-[#2563EB] to-[#7C3AED]",
                    title: EXPERIENCE[0].company,
                    role: "Software Dev Intern",
                    year: "2026",
                    pill: "30+ APIs",
                    pillStyle: "bg-blue-50 text-blue-700",
                  },
                  {
                    mono: "DL",
                    grad: "from-[#059669] to-[#0D9488]",
                    title: EXPERIENCE[1].company,
                    role: "Core Dev Intern",
                    year: "2025",
                    pill: "-20% DB",
                    pillStyle: "bg-emerald-50 text-emerald-700",
                  },
                  {
                    mono: "GU",
                    grad: "from-[#F26419] to-[#F59E0B]",
                    title: EDUCATION[0].institution,
                    role: "B.Tech CSE",
                    year: "2023–27",
                    pill: "7.3 CGPA",
                    pillStyle: "bg-orange-50 text-orange-700",
                  },
                ].map((row) => (
                  <div
                    key={row.mono}
                    className="group relative flex items-center justify-between gap-2.5"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${row.grad} text-[11px] font-bold text-white shadow-sm ring-2 ring-white`}
                      >
                        {row.mono}
                      </span>
                      <div className="min-w-0">
                        <div className="truncate text-sm font-bold text-[#0F172A]">
                          {row.title}
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="truncate text-xs text-[#64748B]">{row.role}</span>
                          <span
                            className={`rounded-full px-1.5 py-0.5 font-mono text-[9px] font-semibold opacity-90 transition-opacity group-hover:opacity-100 ${row.pillStyle}`}
                          >
                            {row.pill}
                          </span>
                        </div>
                      </div>
                    </div>
                    <span className="shrink-0 font-mono text-[10.5px] text-[#64748B] tabular-nums">
                      {row.year}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <Link
              href="/experience"
              className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-[#0F172A] transition-colors hover:text-[var(--lens-from)]"
            >
              <span>Full timeline</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </PrismCard>

        {/* Card 2: Featured Work Stack with color-tinted acrylic frames */}
        <PrismCard tint="#059669" className="p-6 md:col-span-5">
          <div className="flex h-full flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#64748B]">
                  Featured Work
                </span>
                <Layers className="h-4 w-4 text-[#059669]" />
              </div>

              <div className="mt-4 space-y-3">
                {stackPreviews.map((proj) => {
                  const pt = PROJECT_THEMES[proj.id];
                  const chipText = proj.id === "netdiag-sim" ? "512 nodes" : "AWS + K8s";
                  return (
                    <Link
                      key={proj.id}
                      href={`/work/${proj.id}`}
                      className="group flex items-center gap-3.5 rounded-2xl p-2.5 transition-all hover:-translate-y-0.5"
                      style={{
                        background: pt.matBg,
                        border: `1px solid ${pt.border}`,
                      }}
                    >
                      <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-xl bg-[#0B0D12] shadow-sm">
                        <Image
                          src={proj.image}
                          alt={proj.title}
                          fill
                          sizes="96px"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="truncate text-sm font-bold text-[#0F172A]">
                            {proj.title}
                          </span>
                          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white/90 px-2 py-0.5 font-mono text-[9px] font-semibold text-emerald-700 shadow-xs">
                            <span className="relative flex h-1.5 w-1.5">
                              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                            </span>
                            LIVE
                          </span>
                        </div>
                        <p className="mt-0.5 truncate text-xs text-[#475569]">
                          {proj.subtitle}
                        </p>
                        <span
                          className="mt-1 inline-flex rounded-full bg-white/85 px-2 py-0.5 font-mono text-[9.5px] font-semibold"
                          style={{ color: pt.badgeText }}
                        >
                          {chipText}
                        </span>
                      </div>
                      <ArrowUpRight className="mr-1 h-4 w-4 shrink-0 text-[#475569] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0F172A]" />
                    </Link>
                  );
                })}
              </div>
            </div>

            <Link
              href="/work"
              className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#0F172A] transition-colors hover:text-[var(--lens-from)]"
            >
              <span>All 8 projects</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </PrismCard>

        {/* Card 3: Vibrant Interactive Music Card */}
        <div className="md:col-span-3">
          <MusicCard />
        </div>

        {/* Card 4: 3D Tilting Bookshelf Card */}
        <div className="md:col-span-4">
          <BookshelfCard />
        </div>

        {/* Card 5: Futuristic Pastel Map + Radar + Live IST Clock */}
        <div className="md:col-span-3">
          <MapCard />
        </div>

        {/* Card 6: Interactive Signal-Flow How I Engineer Card */}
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
            <div className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#64748B]">
              Selected Work
            </div>
            <h2 className="mt-1 text-2xl font-extrabold tracking-[-0.03em] text-[#0F172A] sm:text-3xl">
              Recent builds &amp; <span className="lens-gradient-text">case studies</span>
            </h2>
          </div>
          <Link
            href={activeLens === "all" ? "/work" : `/work?lens=${activeLens}`}
            className="hidden shrink-0 items-center gap-1.5 text-sm font-semibold text-[#0F172A] transition-colors hover:text-[var(--lens-from)] sm:inline-flex"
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
      </section>
    </div>
  );
}
