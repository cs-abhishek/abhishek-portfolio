import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, FileCode2, Globe, Lock } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import { GithubIcon } from "./BrandIcons";

interface ProjectCardProps {
  project: ProjectItem;
  highlightBadge?: string;
}

export function ProjectCard({ project, highlightBadge }: ProjectCardProps) {
  return (
    <article className="bento-card bento-card-interactive group flex h-full flex-col p-4 sm:p-5">
      {/* Neutral showcase mat framing dark hardware/3D renders cleanly */}
      <Link
        href={`/work/${project.id}`}
        className="block rounded-[20px] bg-[#F0F0ED] p-2.5 sm:p-3"
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#0B0D12] shadow-sm">
          <Image
            src={project.image}
            alt={`${project.title} — ${project.subtitle}`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 520px"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </div>
      </Link>

      {/* Meta & Title */}
      <div className="mt-4 flex flex-1 flex-col px-1">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium ${
                project.status === "LIVE"
                  ? "border-[#16A34A]/25 bg-[#F0FDF4] text-[#15803D]"
                  : "border-[#E9E9E6] bg-[#F7F7F5] text-[#4B5563]"
              }`}
            >
              {project.status === "LIVE" && (
                <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A]" />
              )}
              {project.status}
            </span>
            {highlightBadge && (
              <span className="rounded-full border border-[#F26419]/25 bg-[#FFF5EE] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#C2410C]">
                {highlightBadge}
              </span>
            )}
          </div>
          <span className="font-mono text-[11px] text-[#71717A] tabular-nums">
            {project.date}
          </span>
        </div>

        <Link href={`/work/${project.id}`} className="mt-3 block">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="text-lg font-semibold tracking-tight text-[#111111] transition-colors group-hover:text-[#F26419]">
                {project.title}
              </h3>
              <p className="mt-0.5 text-xs font-medium text-[#71717A]">
                {project.subtitle}
              </p>
            </div>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E9E9E6] bg-[#F7F7F5] text-[#4B5563] transition-colors group-hover:border-[#111111] group-hover:bg-[#111111] group-hover:text-white">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-[#4B5563]">
            {project.summary}
          </p>
        </Link>

        {/* Bottom row: stack + verified external links */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#E9E9E6] pt-3.5">
          <div className="flex flex-wrap gap-1.5">
            {project.stack.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="rounded-full bg-[#F4F4F2] px-2.5 py-0.5 font-mono text-[10px] text-[#4B5563]"
              >
                {tech}
              </span>
            ))}
            {project.stack.length > 3 && (
              <span className="rounded-full bg-[#F4F4F2] px-2 py-0.5 font-mono text-[10px] text-[#71717A]">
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
                className="inline-flex items-center gap-1 rounded-full border border-[#E5E5E0] bg-white px-2.5 py-1 font-mono text-[10px] font-medium text-[#111111] transition-colors hover:border-[#111111]"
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
              <span className="inline-flex items-center gap-1 rounded-full bg-[#F4F4F2] px-2.5 py-1 font-mono text-[10px] text-[#71717A]">
                <Lock className="h-2.5 w-2.5" />
                Case Study
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
