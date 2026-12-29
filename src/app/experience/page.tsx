import type { Metadata } from "next";
import { Briefcase, Check, GraduationCap, MapPin } from "lucide-react";
import { EngineeringProcessCard } from "@/components/EngineeringProcessCard";
import { EDUCATION, EXPERIENCE, SKILL_GROUPS } from "@/data/portfolio";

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
        <div className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#71717A]">
          Experience · Education · Skills
        </div>
        <h1 className="mt-2 text-4xl font-bold tracking-[-0.035em] text-[#111111] sm:text-5xl">
          Experience
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#4B5563]">
          Production engineering across enterprise React/Next.js modules, AWS cloud backends,
          database latency optimization, and cross-functional team hand-offs.
        </p>
      </header>

      {/* Experience Timeline */}
      <section aria-label="Work experience" className="space-y-5">
        {EXPERIENCE.map((exp) => (
          <article key={exp.id} className="bento-card p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-4 border-b border-[#E9E9E6] pb-5 sm:flex-row sm:items-start">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F4F4F2] text-[#111111]">
                    <Briefcase className="h-4 w-4" />
                  </span>
                  <h2 className="text-xl font-bold tracking-tight text-[#111111]">
                    {exp.company}
                  </h2>
                  <span className="rounded-full bg-[#F4F4F2] px-2.5 py-0.5 font-mono text-[10px] text-[#4B5563]">
                    {exp.mode}
                  </span>
                </div>
                <p className="mt-2 text-sm font-medium text-[#111111]">{exp.role}</p>
                <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-[#71717A]">
                  <span className="tabular-nums">{exp.duration}</span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {exp.location}
                  </span>
                </div>
              </div>

              <span className="inline-flex w-fit shrink-0 items-center rounded-full border border-[#F26419]/25 bg-[#FFF5EE] px-3 py-1 font-mono text-[11px] font-medium text-[#C2410C]">
                {exp.environment}
              </span>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#4B5563]">{exp.summary}</p>

            <ul className="mt-4 space-y-2.5">
              {exp.bullets.map((b) => (
                <li
                  key={b}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#4B5563]"
                >
                  <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#F4F4F2] text-[#111111]">
                    <Check className="h-2.5 w-2.5 stroke-[2.5]" />
                  </span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {exp.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-[#F4F4F2] px-2.5 py-1 font-mono text-[10px] text-[#4B5563]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </article>
        ))}
      </section>

      {/* Education */}
      <section aria-label="Education" className="space-y-5">
        <div>
          <div className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#71717A]">
            Academic Background
          </div>
          <h2 className="mt-1 text-2xl font-bold tracking-[-0.03em] text-[#111111]">
            Education
          </h2>
        </div>

        <div className="bento-card divide-y divide-[#E9E9E6] overflow-hidden">
          {EDUCATION.map((edu, idx) => (
            <div key={edu.institution} className="p-6 sm:p-7">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                <div className="flex items-start gap-3">
                  {idx === 0 && (
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F4F4F2] text-[#111111]">
                      <GraduationCap className="h-4 w-4" />
                    </span>
                  )}
                  <div>
                    <h3 className="text-base font-semibold text-[#111111]">{edu.institution}</h3>
                    <p className="text-sm text-[#4B5563]">{edu.degree}</p>
                    <p className="mt-1 font-mono text-[11px] text-[#71717A]">
                      {edu.location} · <span className="font-medium text-[#111111]">{edu.score}</span>
                    </p>
                  </div>
                </div>
                <span className="w-fit rounded-full bg-[#F4F4F2] px-3 py-1 font-mono text-[11px] text-[#4B5563] tabular-nums">
                  {edu.period}
                </span>
              </div>

              {edu.coursework && (
                <div className="mt-4 flex flex-wrap gap-1.5 sm:pl-12">
                  {edu.coursework.map((cw) => (
                    <span
                      key={cw}
                      className="rounded-full border border-[#E9E9E6] bg-[#F7F7F5] px-2.5 py-0.5 font-mono text-[10px] text-[#4B5563]"
                    >
                      {cw}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Skills Index */}
      <section aria-label="Technical skills index" className="space-y-5">
        <div>
          <div className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#71717A]">
            Capabilities
          </div>
          <h2 className="mt-1 text-2xl font-bold tracking-[-0.03em] text-[#111111]">
            Skills Index
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group) => (
            <div key={group.id} className="bento-card flex flex-col p-6">
              <h3 className="text-base font-semibold text-[#111111]">{group.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#71717A]">
                {group.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-[#F4F4F2] px-2.5 py-1 font-mono text-[11px] text-[#4B5563]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How I Engineer summary */}
      <section aria-label="How I engineer">
        <EngineeringProcessCard />
      </section>
    </div>
  );
}
