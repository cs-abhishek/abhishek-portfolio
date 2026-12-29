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
import { PrismCard } from "@/components/PrismCard";
import { ACHIEVEMENTS, IMPACT_METRICS, RESEARCH } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Research & Credentials",
  description:
    "IEEE-formatted manuscripts, ARC Prize 2026 capstone research, hackathon awards, certifications, and GATE CSE 2027 preparation.",
};

function achievementStyle(cat: string) {
  switch (cat) {
    case "Hackathon":
      return { icon: <Trophy className="h-4 w-4 text-orange-600" />, bg: "#FFF7ED", tint: "#F26419" };
    case "DSA":
      return { icon: <Code2 className="h-4 w-4 text-blue-600" />, bg: "#EFF6FF", tint: "#2563EB" };
    case "Cloud":
      return { icon: <Cloud className="h-4 w-4 text-teal-600" />, bg: "#F0FDFA", tint: "#0D9488" };
    case "Certification":
      return { icon: <ShieldCheck className="h-4 w-4 text-emerald-600" />, bg: "#ECFDF5", tint: "#059669" };
    case "Exam":
      return { icon: <BookOpen className="h-4 w-4 text-violet-600" />, bg: "#F5F3FF", tint: "#7C3AED" };
    default:
      return { icon: <Award className="h-4 w-4 text-pink-600" />, bg: "#FDF2F8", tint: "#EC4899" };
  }
}

export default function ResearchPage() {
  return (
    <div className="space-y-12">
      {/* Header */}
      <header className="max-w-2xl pt-2">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/90 bg-white/80 px-3 py-1 font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#475569] shadow-sm backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-[#7C3AED]" />
          Manuscripts · Awards · Milestones
        </div>
        <h1 className="mt-3 text-4xl font-extrabold tracking-[-0.035em] text-[#0F172A] sm:text-5xl">
          Research &amp; <span className="lens-gradient-text">Credentials</span>
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#475569]">
          Empirical IEEE-formatted papers, B.Tech capstone exploration for ARC Prize 2026,
          competitive programming, and verified engineering credentials.
        </p>
      </header>

      {/* Manuscripts */}
      <section aria-label="Manuscripts and capstone" className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold tracking-[-0.02em] text-[#0F172A]">
            Manuscripts &amp; Capstone
          </h2>
          <Link
            href="/work/arc-capstone"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#7C3AED] hover:text-[#5B21B6]"
          >
            <span>Open ARC Capstone</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="space-y-4">
          {RESEARCH.map((item, idx) => {
            const tint = idx === 2 ? "#7C3AED" : idx === 0 ? "#2563EB" : "#0D9488";
            return (
              <PrismCard key={item.id} tint={tint} className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
                      item.status === "In Progress"
                        ? "bg-violet-50 text-violet-700"
                        : "bg-blue-50 text-blue-700"
                    }`}
                  >
                    <FileText className="h-3 w-3" />
                    {item.status}
                  </span>
                  <span className="font-mono text-[11px] text-[#64748B] tabular-nums">
                    {item.date}
                  </span>
                </div>

                <h3 className="mt-3 text-lg font-bold leading-snug tracking-tight text-[#0F172A] sm:text-xl">
                  {item.title}
                </h3>
                <p className="mt-1 font-mono text-[11px] text-[#64748B]">{item.venue}</p>
                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#475569]">
                  {item.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-slate-900/6 bg-slate-50 px-2.5 py-0.5 font-mono text-[10px] text-[#475569]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </PrismCard>
            );
          })}
        </div>
      </section>

      {/* Achievements Bento */}
      <section aria-label="Achievements and certifications" className="space-y-5">
        <h2 className="text-xl font-bold tracking-[-0.02em] text-[#0F172A]">
          Achievements &amp; Certifications
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ACHIEVEMENTS.map((ach) => {
            const st = achievementStyle(ach.category);
            return (
              <PrismCard key={ach.title} tint={st.tint} className="p-5">
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <span
                      className="flex h-9 w-9 items-center justify-center rounded-xl"
                      style={{ backgroundColor: st.bg }}
                    >
                      {st.icon}
                    </span>
                    <h3 className="mt-4 text-sm font-bold leading-snug text-[#0F172A]">
                      {ach.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#475569]">{ach.detail}</p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-slate-900/6 pt-3 font-mono text-[10px] text-[#64748B]">
                    <span>{ach.category}</span>
                    {ach.date && <span className="tabular-nums">{ach.date}</span>}
                  </div>
                </div>
              </PrismCard>
            );
          })}
        </div>
      </section>

      {/* Verified numbers */}
      <section aria-label="Verified engineering numbers" className="space-y-4">
        <h2 className="text-xl font-bold tracking-[-0.02em] text-[#0F172A]">
          By the Numbers
        </h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {IMPACT_METRICS.map((m) => (
            <div key={m.label} className="bento-card p-5">
              <div className="text-2xl font-extrabold tracking-tight text-[#0F172A] tabular-nums">
                {m.value}
              </div>
              <div className="mt-1 text-xs font-bold text-[#0F172A]">{m.label}</div>
              <div className="mt-0.5 text-[11px] text-[#64748B]">{m.detail}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
