import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  FileCode2,
  Globe,
  Lock,
} from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import { MermaidDiagram } from "@/components/MermaidDiagram";
import { PROJECTS, PROJECT_THEMES } from "@/data/portfolio";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.id === slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: `${project.title} — Abhishek Kumar`,
      description: project.subtitle,
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = PROJECTS.findIndex((p) => p.id === slug);
  if (index === -1) notFound();

  const project = PROJECTS[index];
  const theme = PROJECT_THEMES[project.id] ?? PROJECT_THEMES["netdiag-sim"];
  const prevProject = index > 0 ? PROJECTS[index - 1] : PROJECTS[PROJECTS.length - 1];
  const nextProject = index < PROJECTS.length - 1 ? PROJECTS[index + 1] : PROJECTS[0];

  return (
    <article className="space-y-9">
      {/* Back link */}
      <div>
        <Link
          href="/work"
          className="inline-flex items-center gap-1.5 rounded-full border border-slate-900/10 bg-white/85 px-3.5 py-1.5 text-xs font-medium text-[#475569] shadow-sm backdrop-blur-md transition-colors hover:border-slate-900/25 hover:text-[#0F172A]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>All work</span>
        </Link>
      </div>

      {/* Full-bleed soft chromatic banner header */}
      <header
        className="rounded-[30px] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_18px_40px_-24px_rgba(15,23,42,0.16)] sm:p-10"
        style={{
          background: theme.bannerBg,
          border: `1px solid ${theme.border}`,
        }}
      >
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
                project.status === "LIVE"
                  ? "border-emerald-500/25 bg-white/90 text-emerald-700"
                  : "border-slate-900/10 bg-white/85 text-[#475569]"
              }`}
            >
              {project.status === "LIVE" && (
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              )}
              {project.status}
            </span>
            <span className="rounded-full bg-white/75 px-2.5 py-0.5 font-mono text-[11px] text-[#475569] tabular-nums">
              {project.date}
            </span>
          </div>

          <h1 className="max-w-3xl text-3xl font-extrabold tracking-[-0.035em] text-[#0F172A] sm:text-5xl">
            {project.title}
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg">
            {project.subtitle}
          </p>

          {/* Verified links bar */}
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            {project.links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn-prism-shimmer inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold shadow-sm transition-transform hover:-translate-y-0.5 ${
                  link.type === "live"
                    ? "text-white"
                    : "border border-slate-900/12 bg-white text-[#0F172A] hover:border-slate-900/30"
                }`}
                style={
                  link.type === "live"
                    ? { backgroundColor: theme.dot }
                    : undefined
                }
              >
                {link.type === "github" ? (
                  <GithubIcon className="h-3.5 w-3.5" />
                ) : link.type === "docs" ? (
                  <FileCode2 className="h-3.5 w-3.5" />
                ) : (
                  <Globe className="h-3.5 w-3.5" />
                )}
                <span>{link.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ))}
            {project.repoNote && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-900/10 bg-white/80 px-3.5 py-2 text-xs text-[#475569]">
                <Lock className="h-3 w-3" />
                {project.repoNote}
              </span>
            )}
          </div>
        </div>
      </header>

      {/* 4-column hairline glass metadata table */}
      <div className="bento-card grid grid-cols-2 divide-y divide-slate-900/6 overflow-hidden sm:grid-cols-4 sm:divide-x sm:divide-y-0">
        <div className="p-5">
          <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#64748B]">
            Role
          </div>
          <div className="mt-1 text-sm font-semibold text-[#0F172A]">{project.role}</div>
        </div>
        <div className="p-5">
          <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#64748B]">
            Timeline
          </div>
          <div className="mt-1 text-sm font-semibold text-[#0F172A] tabular-nums">
            {project.date}
          </div>
        </div>
        <div className="p-5">
          <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#64748B]">
            Status
          </div>
          <div className="mt-1 text-sm font-semibold" style={{ color: theme.badgeText }}>
            {project.status}
          </div>
        </div>
        <div className="p-5">
          <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#64748B]">
            Core Stack
          </div>
          <div className="mt-1 text-sm font-semibold text-[#0F172A]">
            {project.stack.slice(0, 3).join(", ")}
          </div>
        </div>
      </div>

      {/* Luminous color-matched hero showcase mat */}
      <div
        className="rounded-[28px] p-3 shadow-[0_18px_40px_-22px_rgba(15,23,42,0.2)] sm:p-5"
        style={{
          background: theme.matBg,
          border: `1px solid ${theme.border}`,
        }}
      >
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[18px] bg-[#0B0D12] shadow-md">
          <Image
            src={project.image}
            alt={`${project.title} showcase artwork`}
            fill
            sizes="(max-width: 1080px) 100vw, 1020px"
            priority
            className="object-cover"
          />
        </div>
      </div>

      {/* Key metrics row */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {project.metrics.map((m) => (
          <div key={m.label} className="bento-card p-5">
            <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#64748B]">
              {m.label}
            </div>
            <div
              className="mt-1.5 text-xl font-bold tracking-tight tabular-nums"
              style={{ color: theme.badgeText }}
            >
              {m.value}
            </div>
          </div>
        ))}
      </div>

      {/* Narrative sections */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <section className="bento-card p-6 sm:p-7">
          <div
            className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em]"
            style={{ color: theme.dot }}
          >
            01 · The Problem
          </div>
          <h2 className="mt-2 text-xl font-bold tracking-tight text-[#0F172A]">
            What needed solving
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#475569]">{project.problem}</p>
        </section>

        <section className="bento-card p-6 sm:p-7">
          <div
            className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em]"
            style={{ color: theme.dot }}
          >
            02 · Architecture &amp; Design
          </div>
          <h2 className="mt-2 text-xl font-bold tracking-tight text-[#0F172A]">
            How it was built
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#475569]">{project.solution}</p>
        </section>
      </div>

      {/* Multi-color light-mode Mermaid diagram */}
      <section className="space-y-3">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#64748B]">
            System Blueprint
          </div>
          <h2 className="mt-1 text-xl font-bold tracking-tight text-[#0F172A]">
            Architecture Flow
          </h2>
        </div>
        <MermaidDiagram chart={project.mermaid} />
      </section>

      {/* Highlights & What I Learned */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
        <section className="bento-card p-6 sm:p-7 md:col-span-7">
          <h2 className="text-xl font-bold tracking-tight text-[#0F172A]">
            Key Engineering Highlights
          </h2>
          <ul className="mt-4 space-y-3">
            {project.highlights.map((bullet) => (
              <li
                key={bullet}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-[#475569]"
              >
                <span
                  className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-white"
                  style={{ backgroundColor: theme.dot }}
                >
                  <Check className="h-2.5 w-2.5 stroke-[3]" />
                </span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="bento-card p-6 sm:p-7 md:col-span-5">
          <h2 className="text-xl font-bold tracking-tight text-[#0F172A]">
            What I Learned
          </h2>
          <ul className="mt-4 space-y-3">
            {project.whatILearned.map((item) => (
              <li
                key={item}
                className="border-l-2 pl-3.5 text-sm leading-relaxed text-[#475569]"
                style={{ borderColor: theme.dot }}
              >
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-6 border-t border-slate-900/6 pt-4">
            <div className="mb-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#64748B]">
              Full Stack
            </div>
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full px-2.5 py-1 font-mono text-[10px] font-medium"
                  style={{
                    backgroundColor: theme.badgeBg,
                    color: theme.badgeText,
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* Previous / Next navigation */}
      <nav
        aria-label="Project navigation"
        className="grid grid-cols-1 gap-4 border-t border-slate-900/8 pt-8 sm:grid-cols-2"
      >
        <Link
          href={`/work/${prevProject.id}`}
          className="bento-card bento-card-interactive group flex flex-col gap-1 p-5"
        >
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#64748B]">
            <ArrowLeft className="h-3 w-3" />
            Previous project
          </span>
          <span className="text-base font-bold text-[#0F172A] group-hover:text-[var(--lens-from)]">
            {prevProject.title}
          </span>
          <span className="truncate text-xs text-[#64748B]">{prevProject.subtitle}</span>
        </Link>

        <Link
          href={`/work/${nextProject.id}`}
          className="bento-card bento-card-interactive group flex flex-col items-start gap-1 p-5 sm:items-end sm:text-right"
        >
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#64748B]">
            Next project
            <ArrowRight className="h-3 w-3" />
          </span>
          <span className="text-base font-bold text-[#0F172A] group-hover:text-[var(--lens-from)]">
            {nextProject.title}
          </span>
          <span className="truncate text-xs text-[#64748B]">{nextProject.subtitle}</span>
        </Link>
      </nav>
    </article>
  );
}
