"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  FileCode2,
  Globe,
  Lock,
  Sparkles,
  X,
} from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import type { ProjectItem } from "@/data/portfolio";
import { MermaidDiagram } from "./MermaidDiagram";

interface CaseStudyDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function CaseStudyDrawer({ project, onClose }: CaseStudyDrawerProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  const statusColor = (status: ProjectItem["status"]) => {
    switch (status) {
      case "LIVE":
        return "border-emerald-400/40 bg-emerald-500/15 text-emerald-300";
      case "CAPSTONE RESEARCH":
        return "border-indigo-400/40 bg-indigo-500/15 text-indigo-200";
      case "SIH 2025 PROTOTYPE":
        return "border-violet-400/40 bg-violet-500/15 text-violet-200";
      default:
        return "border-cyan-400/35 bg-cyan-500/12 text-cyan-200";
    }
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[90] flex justify-end bg-black/70 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} case study`}
        >
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 290, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex h-full w-full max-w-3xl flex-col overflow-hidden border-l border-white/12 bg-[#070B16]/94 shadow-[-24px_0_90px_rgba(0,0,0,0.85)] backdrop-blur-2xl"
          >
            {/* Sticky top bar */}
            <div className="flex items-center justify-between gap-4 border-b border-white/10 bg-[#070B16]/80 px-5 py-4 backdrop-blur-xl sm:px-7">
              <div className="flex min-w-0 items-center gap-2.5">
                <span
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider ${statusColor(project.status)}`}
                >
                  {project.status === "LIVE" && (
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34D399]" />
                  )}
                  {project.status}
                </span>
                <span className="truncate font-mono text-xs text-slate-400">{project.date}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study drawer"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-slate-200 transition-colors hover:border-cyan-400/40 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable body */}
            <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-7 sm:py-7">
              {/* Cover graphic */}
              <div className="relative mb-6 aspect-video w-full overflow-hidden rounded-2xl border border-white/12 bg-[#050811]">
                {!imgFailed ? (
                  <Image
                    src={project.image}
                    alt={`${project.title} futuristic architecture artwork`}
                    fill
                    sizes="(max-width: 768px) 100vw, 720px"
                    className="object-cover"
                    onError={() => setImgFailed(true)}
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_30%_25%,rgba(56,189,248,0.22),rgba(129,140,248,0.16)_50%,#050811_90%)]">
                    <Sparkles className="h-10 w-10 text-cyan-300/60" />
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070B16] via-transparent to-transparent"
                />
              </div>

              {/* Title & links */}
              <div className="mb-6">
                <h2 className="font-display text-2xl font-bold tracking-tight text-[#F1F5F9] sm:text-3xl">
                  {project.title}
                </h2>
                <p className="mt-1.5 text-sm text-cyan-200/90 sm:text-base">{project.subtitle}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{project.summary}</p>

                <div className="mt-5 flex flex-wrap items-center gap-2.5">
                  {project.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition-all ${
                        link.type === "live"
                          ? "border-emerald-400/45 bg-emerald-500/15 text-emerald-200 hover:bg-emerald-500/25"
                          : "border-white/15 bg-white/[0.06] text-slate-100 hover:border-cyan-400/40 hover:bg-cyan-500/15"
                      }`}
                    >
                      {link.type === "github" ? (
                        <GithubIcon className="h-3.5 w-3.5" />
                      ) : link.type === "docs" ? (
                        <FileCode2 className="h-3.5 w-3.5 text-cyan-300" />
                      ) : (
                        <Globe className="h-3.5 w-3.5 text-emerald-300" />
                      )}
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ))}
                  {project.repoNote && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[11px] text-slate-400">
                      <Lock className="h-3 w-3 text-slate-400" />
                      {project.repoNote}
                    </span>
                  )}
                </div>
              </div>

              {/* Telemetry metrics */}
              <div className="mb-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {project.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5"
                  >
                    <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-400">
                      {m.label}
                    </div>
                    <div className="mt-1 font-display text-base font-bold text-[#F1F5F9] tabular-nums sm:text-lg">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Problem / Solution */}
              <div className="mb-7 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-4 sm:p-5">
                  <div className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-indigo-300">
                    01 · Engineering Problem
                  </div>
                  <p className="text-sm leading-relaxed text-slate-300">{project.problem}</p>
                </div>
                <div className="rounded-2xl border border-cyan-400/20 bg-cyan-500/[0.04] p-4 sm:p-5">
                  <div className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-cyan-300">
                    02 · System Solution
                  </div>
                  <p className="text-sm leading-relaxed text-slate-300">{project.solution}</p>
                </div>
              </div>

              {/* Mermaid Architecture Blueprint */}
              <div className="mb-7">
                <div className="mb-3 flex items-center gap-2">
                  <Cpu className="h-4 w-4 text-cyan-300" />
                  <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-slate-300">
                    System Architecture Diagram
                  </h3>
                </div>
                <MermaidDiagram chart={project.mermaid} />
              </div>

              {/* Engineering Highlights */}
              <div className="mb-7">
                <h3 className="mb-3 font-mono text-xs uppercase tracking-[0.16em] text-slate-300">
                  Key Engineering Highlights
                </h3>
                <ul className="space-y-2.5">
                  {project.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Stack */}
              <div>
                <h3 className="mb-3 font-mono text-xs uppercase tracking-[0.16em] text-slate-300">
                  Technology Stack
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
