import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Cloud,
  Code2,
  FileText,
  ShieldCheck,
  Trophy,
} from "lucide-react";
import { ACHIEVEMENTS, IMPACT_METRICS, RESEARCH } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Research & Credentials",
  description:
    "IEEE-formatted manuscripts, ARC Prize 2026 capstone research, hackathon awards, certifications, and GATE CSE 2027 preparation.",
};

function achievementIcon(cat: string) {
  switch (cat) {
    case "Hackathon":
      return <Trophy className="h-4 w-4 text-[#F26419]" />;
    case "DSA":
      return <Code2 className="h-4 w-4 text-[#111111]" />;
    case "Cloud":
      return <Cloud className="h-4 w-4 text-[#111111]" />;
    case "Certification":
      return <ShieldCheck className="h-4 w-4 text-[#16A34A]" />;
    case "Exam":
      return <BookOpen className="h-4 w-4 text-[#111111]" />;
    default:
      return <Award className="h-4 w-4 text-[#111111]" />;
  }
}

export default function ResearchPage() {
  return (
    <div className="space-y-12">
      {/* Header */}
      <header className="max-w-2xl pt-2">
        <div className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#71717A]">
          Manuscripts · Awards · Milestones
        </div>
        <h1 className="mt-2 text-4xl font-bold tracking-[-0.035em] text-[#111111] sm:text-5xl">
          Research &amp; Credentials
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#4B5563]">
          Empirical IEEE-formatted papers, B.Tech capstone exploration for ARC Prize 2026,
          competitive programming, and verified engineering credentials.
        </p>
      </header>

      {/* Editorial Reading List — Manuscripts */}
      <section aria-label="Manuscripts and capstone" className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold tracking-[-0.02em] text-[#111111]">
            Manuscripts &amp; Capstone
          </h2>
          <Link
            href="/work/arc-capstone"
            className="inline-flex items-center gap-1 text-xs font-medium text-[#111111] hover:text-[#F26419]"
          >
            <span>Open ARC Capstone</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="bento-card divide-y divide-[#E9E9E6] overflow-hidden">
          {RESEARCH.map((item) => (
            <article key={item.id} className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium ${
                    item.status === "In Progress"
                      ? "border-[#F26419]/25 bg-[#FFF5EE] text-[#C2410C]"
                      : "border-[#E9E9E6] bg-[#F7F7F5] text-[#4B5563]"
                  }`}
                >
                  <FileText className="h-3 w-3" />
                  {item.status}
                </span>
                <span className="font-mono text-[11px] text-[#71717A] tabular-nums">
                  {item.date}
                </span>
              </div>

              <h3 className="mt-3 text-lg font-semibold leading-snug tracking-tight text-[#111111] sm:text-xl">
                {item.title}
              </h3>
              <p className="mt-1 font-mono text-[11px] text-[#71717A]">{item.venue}</p>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#4B5563]">
                {item.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {item.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-[#F4F4F2] px-2.5 py-0.5 font-mono text-[10px] text-[#4B5563]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Achievements & Certifications Bento */}
      <section aria-label="Achievements and certifications" className="space-y-5">
        <h2 className="text-xl font-bold tracking-[-0.02em] text-[#111111]">
          Achievements &amp; Certifications
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ACHIEVEMENTS.map((ach) => (
            <div key={ach.title} className="bento-card bento-card-interactive flex flex-col justify-between p-5">
              <div>
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F4F4F2]">
                  {achievementIcon(ach.category)}
                </span>
                <h3 className="mt-4 text-sm font-semibold leading-snug text-[#111111]">
                  {ach.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#4B5563]">{ach.detail}</p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-[#E9E9E6] pt-3 font-mono text-[10px] text-[#71717A]">
                <span>{ach.category}</span>
                {ach.date && <span className="tabular-nums">{ach.date}</span>}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Compact verified metrics row */}
      <section aria-label="Verified engineering numbers" className="space-y-4">
        <h2 className="text-xl font-bold tracking-[-0.02em] text-[#111111]">
          By the Numbers
        </h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {IMPACT_METRICS.map((m) => (
            <div key={m.label} className="bento-card p-5">
              <div className="text-2xl font-bold tracking-tight text-[#111111] tabular-nums">
                {m.value}
              </div>
              <div className="mt-1 text-xs font-semibold text-[#111111]">{m.label}</div>
              <div className="mt-0.5 text-[11px] text-[#71717A]">{m.detail}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
