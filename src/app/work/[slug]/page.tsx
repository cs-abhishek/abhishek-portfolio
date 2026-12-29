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
import { PROJECTS } from "@/data/portfolio";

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
  const prevProject = index > 0 ? PROJECTS[index - 1] : PROJECTS[PROJECTS.length - 1];
  const nextProject = index < PROJECTS.length - 1 ? PROJECTS[index + 1] : PROJECTS[0];

  return (
    <article className="space-y-10">
      {/* Back link */}
      <div>
        <Link
          href="/work"
          className="inline-flex items-center gap-1.5 rounded-full border border-[#E9E9E6] bg-white px-3.5 py-1.5 text-xs font-medium text-[#4B5563] transition-colors hover:border-[#111111] hover:text-[#111111]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>All work</span>
        </Link>
      </div>

      {/* Header */}
      <header className="space-y-5">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium ${
              project.status === "LIVE"
                ? "border-[#16A34A]/25 bg-[#F0FDF4] text-[#15803D]"
                : "border-[#E9E9E6] bg-white text-[#4B5563]"
            }`}
          >
            {project.status === "LIVE" && (
              <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A]" />
            )}
            {project.status}
          </span>
          <span className="font-mono text-xs text-[#71717A] tabular-nums">{project.date}</span>
        </div>

        <h1 className="max-w-3xl text-3xl font-bold tracking-[-0.035em] text-[#111111] sm:text-5xl">
          {project.title}
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-[#4B5563] sm:text-lg">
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
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                link.type === "live"
                  ? "bg-[#111111] text-white hover:bg-[#27272A]"
                  : "border border-[#D6D6D1] bg-white text-[#111111] hover:border-[#111111]"
              }`}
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
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E9E9E6] bg-white px-3.5 py-2 text-xs text-[#71717A]">
              <Lock className="h-3 w-3" />
              {project.repoNote}
            </span>
          )}
        </div>
      </header>

      {/* 4-column hairline metadata table */}
      <div className="bento-card grid grid-cols-2 divide-y divide-[#E9E9E6] overflow-hidden sm:grid-cols-4 sm:divide-x sm:divide-y-0">
        <div className="p-5">
          <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#9A9AA0]">
            Role
          </div>
          <div className="mt-1 text-sm font-medium text-[#111111]">{project.role}</div>
        </div>
        <div className="p-5">
          <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#9A9AA0]">
            Timeline
          </div>
          <div className="mt-1 text-sm font-medium text-[#111111] tabular-nums">
            {project.date}
          </div>
        </div>
        <div className="p-5">
          <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#9A9AA0]">
            Status
          </div>
          <div className="mt-1 text-sm font-medium text-[#111111]">{project.status}</div>
        </div>
        <div className="p-5">
          <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#9A9AA0]">
            Core Stack
          </div>
          <div className="mt-1 text-sm font-medium text-[#111111]">
            {project.stack.slice(0, 3).join(", ")}
          </div>
        </div>
      </div>

      {/* Framed hero showcase visual */}
      <div className="rounded-[28px] border border-[#E9E9E6] bg-[#F0F0ED] p-3 sm:p-5">
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[18px] bg-[#0B0D12] shadow-sm">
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
            <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#71717A]">
              {m.label}
            </div>
            <div className="mt-1.5 text-xl font-bold tracking-tight text-[#111111] tabular-nums">
              {m.value}
            </div>
          </div>
        ))}
      </div>

      {/* Narrative sections */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <section className="bento-card p-6 sm:p-7">
          <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#F26419]">
            01 · The Problem
          </div>
          <h2 className="mt-2 text-xl font-semibold tracking-tight text-[#111111]">
            What needed solving
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">{project.problem}</p>
        </section>

        <section className="bento-card p-6 sm:p-7">
          <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#F26419]">
            02 · Architecture &amp; Design
          </div>
          <h2 className="mt-2 text-xl font-semibold tracking-tight text-[#111111]">
            How it was built
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">{project.solution}</p>
        </section>
      </div>

      {/* Light-mode Mermaid Diagram */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#71717A]">
              System Blueprint
            </div>
            <h2 className="mt-1 text-xl font-semibold tracking-tight text-[#111111]">
              Architecture Flow
            </h2>
          </div>
        </div>
        <MermaidDiagram chart={project.mermaid} />
      </section>

      {/* Highlights & What I Learned */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
        <section className="bento-card p-6 sm:p-7 md:col-span-7">
          <h2 className="text-xl font-semibold tracking-tight text-[#111111]">
            Key Engineering Highlights
          </h2>
          <ul className="mt-4 space-y-3">
            {project.highlights.map((bullet) => (
              <li
                key={bullet}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-[#4B5563]"
              >
                <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#F4F4F2] text-[#111111]">
                  <Check className="h-2.5 w-2.5 stroke-[2.5]" />
                </span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="bento-card p-6 sm:p-7 md:col-span-5">
          <h2 className="text-xl font-semibold tracking-tight text-[#111111]">
            What I Learned
          </h2>
          <ul className="mt-4 space-y-3">
            {project.whatILearned.map((item) => (
              <li
                key={item}
                className="border-l-2 border-[#F26419]/60 pl-3.5 text-sm leading-relaxed text-[#4B5563]"
              >
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-6 border-t border-[#E9E9E6] pt-4">
            <div className="mb-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#71717A]">
              Full Stack
            </div>
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-[#F4F4F2] px-2.5 py-1 font-mono text-[10px] text-[#4B5563]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* Previous / Next Project navigation */}
      <nav
        aria-label="Project navigation"
        className="grid grid-cols-1 gap-4 border-t border-[#E9E9E6] pt-8 sm:grid-cols-2"
      >
        <Link
          href={`/work/${prevProject.id}`}
          className="bento-card bento-card-interactive group flex flex-col gap-1 p-5"
        >
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#71717A]">
            <ArrowLeft className="h-3 w-3" />
            Previous project
          </span>
          <span className="text-base font-semibold text-[#111111] group-hover:text-[#F26419]">
            {prevProject.title}
          </span>
          <span className="truncate text-xs text-[#71717A]">{prevProject.subtitle}</span>
        </Link>

        <Link
          href={`/work/${nextProject.id}`}
          className="bento-card bento-card-interactive group flex flex-col items-start gap-1 p-5 sm:items-end sm:text-right"
        >
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#71717A]">
            Next project
            <ArrowRight className="h-3 w-3" />
          </span>
          <span className="text-base font-semibold text-[#111111] group-hover:text-[#F26419]">
            {nextProject.title}
          </span>
          <span className="truncate text-xs text-[#71717A]">{nextProject.subtitle}</span>
        </Link>
      </nav>
    </article>
  );
}
