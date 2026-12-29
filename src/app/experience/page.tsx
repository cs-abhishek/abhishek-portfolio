import type { Metadata } from "next";
import { Check, GraduationCap, MapPin } from "lucide-react";
import { EngineeringProcessCard } from "@/components/EngineeringProcessCard";
import { PrismCard } from "@/components/PrismCard";
import {
  EDUCATION,
  EXPERIENCE,
  SKILL_DOMAIN_STYLES,
  SKILL_GROUPS,
} from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Engineering internships at Cortexa Private Limited and Devs Lane, B.Tech CSE education at Galgotias University, and full technical skills index.",
};

export default function ExperiencePage() {
  return (
    <div className="space-y-12">
      {/* Header */}
      <header className="max-w-2xl pt-2">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/90 bg-white/80 px-3 py-1 font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#475569] shadow-sm backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
          Experience · Education · Skills
        </div>
        <h1 className="mt-3 text-4xl font-extrabold tracking-[-0.035em] text-[#0F172A] sm:text-5xl">
          Engineering <span className="lens-gradient-text">Experience</span>
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#475569]">
          Production engineering across enterprise React/Next.js modules, AWS cloud backends,
          database latency optimization, and cross-functional team hand-offs.
        </p>
      </header>

      {/* Experience Timeline */}
      <section aria-label="Work experience" className="space-y-5">
        {EXPERIENCE.map((exp, idx) => {
          const mono = idx === 0 ? "CX" : "DL";
          const grad =
            idx === 0
              ? "from-[#2563EB] to-[#7C3AED]"
              : "from-[#059669] to-[#0D9488]";
          const tint = idx === 0 ? "#2563EB" : "#059669";
          const pillCls =
            idx === 0
              ? "bg-blue-50 text-blue-700 border-blue-200"
              : "bg-emerald-50 text-emerald-700 border-emerald-200";

          return (
            <PrismCard key={exp.id} tint={tint} className="p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-4 border-b border-slate-900/6 pb-5 sm:flex-row sm:items-start">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${grad} text-xs font-bold text-white shadow-sm`}
                    >
                      {mono}
                    </span>
                    <h2 className="text-xl font-bold tracking-tight text-[#0F172A]">
                      {exp.company}
                    </h2>
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-[10px] text-[#475569]">
                      {exp.mode}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm font-semibold text-[#0F172A]">{exp.role}</p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-[#64748B]">
                    <span className="tabular-nums">{exp.duration}</span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <span
                  className={`inline-flex w-fit shrink-0 items-center rounded-full border px-3 py-1 font-mono text-[11px] font-semibold ${pillCls}`}
                >
                  {exp.environment}
                </span>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-[#475569]">{exp.summary}</p>

              <ul className="mt-4 space-y-2.5">
                {exp.bullets.map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#475569]"
                  >
                    <span
                      className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-white"
                      style={{ backgroundColor: tint }}
                    >
                      <Check className="h-2.5 w-2.5 stroke-[3]" />
                    </span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {exp.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-slate-900/6 bg-white px-2.5 py-1 font-mono text-[10px] font-medium text-[#475569]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </PrismCard>
          );
        })}
      </section>

      {/* Education */}
      <section aria-label="Education" className="space-y-5">
        <div>
          <div className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#64748B]">
            Academic Background
          </div>
          <h2 className="mt-1 text-2xl font-bold tracking-[-0.03em] text-[#0F172A]">
            Education
          </h2>
        </div>

        <PrismCard tint="#F26419" className="divide-y divide-slate-900/6 overflow-hidden">
          {EDUCATION.map((edu, idx) => (
            <div key={edu.institution} className="p-6 sm:p-7">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                <div className="flex items-start gap-3">
                  {idx === 0 && (
                    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#F26419] to-[#F59E0B] text-white shadow-sm">
                      <GraduationCap className="h-5 w-5" />
                    </span>
                  )}
                  <div>
                    <h3 className="text-base font-bold text-[#0F172A]">{edu.institution}</h3>
                    <p className="text-sm text-[#475569]">{edu.degree}</p>
                    <p className="mt-1 font-mono text-[11px] text-[#64748B]">
                      {edu.location} ·{" "}
                      <span className="font-semibold text-[#C2410C]">{edu.score}</span>
                    </p>
                  </div>
                </div>
                <span className="w-fit rounded-full bg-orange-50 px-3 py-1 font-mono text-[11px] font-medium text-orange-700 tabular-nums">
                  {edu.period}
                </span>
              </div>

              {edu.coursework && (
                <div className="mt-4 flex flex-wrap gap-1.5 sm:pl-[52px]">
                  {edu.coursework.map((cw) => (
                    <span
                      key={cw}
                      className="rounded-full border border-orange-200/70 bg-orange-50/60 px-2.5 py-0.5 font-mono text-[10px] text-orange-900"
                    >
                      {cw}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </PrismCard>
      </section>

      {/* Color-coded Skills Index by Domain */}
      <section aria-label="Technical skills index" className="space-y-5">
        <div>
          <div className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#64748B]">
            Domain-Coded Stack
          </div>
          <h2 className="mt-1 text-2xl font-bold tracking-[-0.03em] text-[#0F172A]">
            Skills Index
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group) => {
            const st = SKILL_DOMAIN_STYLES[group.id] ?? SKILL_DOMAIN_STYLES.frontend;
            return (
              <PrismCard key={group.id} tint={st.dot} className="flex flex-col p-6">
                <div className="flex items-center gap-2.5">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: st.dot }}
                  />
                  <h3 className="text-base font-bold text-[#0F172A]">{group.title}</h3>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#64748B]">
                  {group.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`rounded-full border border-slate-900/8 bg-white/90 px-2.5 py-1 font-mono text-[11px] text-[#334155] transition-colors ${st.chipHover}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </PrismCard>
            );
          })}
        </div>
      </section>

      <section aria-label="How I engineer">
        <EngineeringProcessCard />
      </section>
    </div>
  );
}
