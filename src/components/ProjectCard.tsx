"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, FileCode2, Globe, Lock } from "lucide-react";
import { PROJECT_THEMES, type ProjectItem } from "@/data/portfolio";
import { GithubIcon } from "./BrandIcons";
import { PrismCard } from "./PrismCard";

interface ProjectCardProps {
  project: ProjectItem;
  highlightBadge?: string;
}

export function ProjectCard({ project, highlightBadge }: ProjectCardProps) {
  const theme = PROJECT_THEMES[project.id] ?? {
    family: "cobalt",
    matBg: "linear-gradient(135deg, #E0F2FE 0%, #EDE9FE 100%)",
    border: "rgba(37, 99, 235, 0.2)",
    badgeBg: "#EFF6FF",
    badgeText: "#1D4ED8",
    bannerBg: "#FFFFFF",
    dot: "#2563EB",
  };

  return (
    <PrismCard tint={theme.dot} tilt className="group flex h-full flex-col p-4 sm:p-5">
      {/* Luminous color-matched showcase mat with glossy diagonal sheen */}
      <Link
        href={`/work/${project.id}`}
        className="mat-sheen block rounded-[20px] p-2.5 sm:p-3"
        style={{
          background: theme.matBg,
          border: `1px solid ${theme.border}`,
        }}
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#0B0D12] shadow-[0_10px_24px_-10px_rgba(15,23,42,0.28)]">
          <Image
            src={project.image}
            alt={`${project.title} — ${project.subtitle}`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 520px"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        </div>
      </Link>

      {/* Meta & Title */}
      <div className="mt-4 flex flex-1 flex-col px-1">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
                project.status === "LIVE"
                  ? "border-emerald-500/25 bg-emerald-50 text-emerald-700"
                  : "border-slate-900/8 bg-white/85 text-[#475569]"
              }`}
            >
              {project.status === "LIVE" && (
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                </span>
              )}
              {project.status}
            </span>
            {highlightBadge && (
              <span
                className="rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold"
                style={{
                  backgroundColor: theme.badgeBg,
                  color: theme.badgeText,
                  border: `1px solid ${theme.border}`,
                }}
              >
                {highlightBadge}
              </span>
            )}
          </div>
          <span className="font-mono text-[11px] text-[#64748B] tabular-nums">
            {project.date}
          </span>
        </div>

        <Link href={`/work/${project.id}`} className="mt-3 block">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="text-lg font-bold tracking-tight text-[#0F172A] transition-colors group-hover:text-[var(--lens-from)]">
                {project.title}
              </h3>
              <p className="mt-0.5 text-xs font-medium text-[#64748B]">
                {project.subtitle}
              </p>
            </div>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-900/8 bg-white text-[#475569] shadow-sm transition-all group-hover:border-transparent group-hover:bg-[#0F172A] group-hover:text-white">
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
          <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-[#475569]">
            {project.summary}
          </p>
        </Link>

        {/* Bottom row: mini metrics + verified links */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-900/6 pt-3.5">
          <div className="flex flex-wrap gap-1.5">
            {project.stack.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="rounded-full px-2.5 py-0.5 font-mono text-[10px] font-medium"
                style={{
                  backgroundColor: theme.badgeBg,
                  color: theme.badgeText,
                }}
              >
                {tech}
              </span>
            ))}
            {project.stack.length > 3 && (
              <span className="rounded-full bg-slate-100 px-2 py-0.5 font-mono text-[10px] text-[#64748B]">
                +{project.stack.length - 3}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            {project.links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-slate-900/12 bg-white px-2.5 py-1 font-mono text-[10px] font-medium text-[#0F172A] shadow-sm transition-colors hover:border-slate-900/35 hover:bg-slate-50"
              >
                {link.type === "github" ? (
                  <GithubIcon className="h-3 w-3" />
                ) : link.type === "docs" ? (
                  <FileCode2 className="h-3 w-3" />
                ) : (
                  <Globe className="h-3 w-3" />
                )}
                {link.label}
              </a>
            ))}
            {project.links.length === 0 && (
              <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 font-mono text-[10px] text-[#64748B]">
                <Lock className="h-2.5 w-2.5" />
                Case Study
              </span>
            )}
          </div>
        </div>
      </div>
    </PrismCard>
  );
}
