"use client";

import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  Camera,
  Check,
  ChevronDown,
  ChevronUp,
  Cloud,
  Code2,
  Copy,
  Cpu,
  ExternalLink,
  FileCode2,
  FileText,
  Film,
  Globe,
  GraduationCap,
  Layers,
  Link2,
  Lock,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
  Terminal,
  Trophy,
} from "lucide-react";
import {
  ACHIEVEMENTS,
  CREATIVE_DISCIPLINES,
  EDUCATION,
  EXPERIENCE,
  HERO_FLOATING_CHIPS,
  IMPACT_METRICS,
  LENS_OPTIONS,
  PHOTOGRAPHY_SLOTS,
  PROJECTS,
  RESEARCH,
  SITE_CONFIG,
  SKILL_GROUPS,
  type LensId,
  type ProjectItem,
} from "@/data/portfolio";
import { copyToClipboard } from "@/lib/utils";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { CaseStudyDrawer } from "./CaseStudyDrawer";
import { CommandPalette } from "./CommandPalette";
import { GitHubTelemetryCard } from "./GitHubTelemetryCard";
import { HolographicOrb } from "./HolographicOrb";
import { MagneticButton } from "./MagneticButton";
import { Navbar } from "./Navbar";
import { PortraitAvatar } from "./PortraitAvatar";
import { ResumeModal } from "./ResumeModal";
import { ScrollProgressBeam } from "./ScrollProgressBeam";
import { SpotlightCard } from "./SpotlightCard";
import { Toast } from "./Toast";

const VALID_LENSES = new Set<LensId>(["all", "fullstack", "cloud", "systems", "ai"]);

function ProjectThumbnail({ project }: { project: ProjectItem }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_30%_25%,rgba(52,211,153,0.22),rgba(56,189,248,0.14)_45%,#050811_90%)]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:28px_28px]" />
        <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-400/30 bg-emerald-500/10 shadow-[0_0_40px_rgba(52,211,153,0.24)] backdrop-blur-md">
          <Sparkles className="h-7 w-7 text-emerald-300" />
        </div>
      </div>
    );
  }

  return (
    <Image
      src={project.image}
      alt={`${project.title} — ${project.subtitle}`}
      fill
      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      onError={() => setFailed(true)}
    />
  );
}

function PhotoFrameCard({
  title,
  meta,
  image,
  note,
  index,
  available,
}: {
  title: string;
  meta: string;
  image: string;
  note: string;
  index: number;
  available: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const showImage = available && !failed;

  return (
    <SpotlightCard accent={index === 1 ? "indigo" : "cyan"} className="group overflow-hidden p-3">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-white/10 bg-[#04060F]">
        {showImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            onError={() => setFailed(true)}
          />
        ) : (
          <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden p-4 text-center">
            {/* Tasteful celestial SVG silhouette preview */}
            <div
              aria-hidden="true"
              className={`absolute inset-0 ${
                index === 0
                  ? "bg-[radial-gradient(circle_at_60%_42%,rgba(226,232,240,0.22)_0%,rgba(56,189,248,0.1)_22%,rgba(4,6,15,1)_68%)]"
                  : index === 1
                  ? "bg-[radial-gradient(circle_at_38%_38%,rgba(167,139,250,0.26)_0%,rgba(129,140,248,0.12)_28%,rgba(4,6,15,1)_72%)]"
                  : "bg-[radial-gradient(circle_at_50%_46%,rgba(56,189,248,0.20)_0%,rgba(52,211,153,0.09)_30%,rgba(4,6,15,1)_74%)]"
              }`}
            />
            {/* Minimal crescent / star graphic */}
            <svg
              aria-hidden="true"
              viewBox="0 0 120 90"
              className="relative mb-2 h-14 w-20 opacity-85"
            >
              {index === 0 && (
                <>
                  <circle cx="60" cy="44" r="22" fill="rgba(226,232,240,0.14)" stroke="rgba(148,163,184,0.35)" strokeWidth="1" />
                  <path d="M60 22 A22 22 0 0 1 60 66 A14 22 0 0 0 60 22 Z" fill="rgba(241,245,249,0.52)" />
                  <circle cx="24" cy="22" r="1.2" fill="#38BDF8" />
                  <circle cx="96" cy="28" r="1" fill="#F1F5F9" />
                  <circle cx="88" cy="68" r="1.3" fill="#818CF8" />
                </>
              )}
              {index === 1 && (
                <>
                  <circle cx="62" cy="40" r="20" fill="rgba(167,139,250,0.16)" />
                  <circle cx="68" cy="36" r="18" fill="#050812" />
                  <circle cx="62" cy="40" r="20" fill="none" stroke="rgba(167,139,250,0.45)" strokeWidth="1" />
                  <path d="M12 68 Q60 54 108 66" fill="none" stroke="rgba(148,163,184,0.25)" strokeWidth="1" />
                </>
              )}
              {index === 2 && (
                <>
                  <circle cx="22" cy="26" r="1.4" fill="#F1F5F9" />
                  <circle cx="40" cy="18" r="1" fill="#38BDF8" />
                  <circle cx="58" cy="30" r="1.6" fill="#E2E8F0" />
                  <circle cx="76" cy="20" r="1.1" fill="#34D399" />
                  <circle cx="95" cy="34" r="1.5" fill="#A78BFA" />
                  <circle cx="34" cy="46" r="1" fill="#38BDF8" />
                  <circle cx="82" cy="48" r="1.2" fill="#F1F5F9" />
                  <path d="M10 72 L38 56 L58 64 L84 48 L112 72 Z" fill="rgba(15,20,35,0.85)" stroke="rgba(56,189,248,0.25)" strokeWidth="1" />
                </>
              )}
            </svg>
            <span className="relative rounded-full border border-white/12 bg-black/45 px-2.5 py-0.5 font-mono text-[10px] text-slate-300 backdrop-blur-sm">
              RAW Preview Slot
            </span>
          </div>
        )}
      </div>
      <div className="mt-3 px-1">
        <div className="text-sm font-semibold text-[#F1F5F9]">{title}</div>
        <div className="mt-0.5 font-mono text-[11px] text-cyan-300/80">{meta}</div>
        <div className="mt-1 font-mono text-[10px] text-slate-500">{note}</div>
      </div>
    </SpotlightCard>
  );
}

function SectionHeading({
  eyebrow,
  title,
  accent,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-10 max-w-2xl">
      <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-cyan-300">
        <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#38BDF8]" />
        {eyebrow}
      </div>
      <h2 className="font-display text-3xl font-bold tracking-tight text-[#F1F5F9] sm:text-4xl">
        {title}{" "}
        {accent && <span className="text-gradient-hero">{accent}</span>}
      </h2>
      {subtitle && (
        <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">{subtitle}</p>
      )}
    </div>
  );
}

export function PortfolioApp({
  hasPortrait = false,
  hasResume = false,
  availablePhotos = [],
}: {
  hasPortrait?: boolean;
  hasResume?: boolean;
  availablePhotos?: string[];
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const reduceMotion = useReducedMotion();

  const initialLensParam = searchParams.get("lens") as LensId | null;
  const [activeLens, setActiveLens] = useState<LensId>(
    initialLensParam && VALID_LENSES.has(initialLensParam) ? initialLensParam : "all"
  );
  const [commandOpen, setCommandOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [expandedExp, setExpandedExp] = useState<Record<string, boolean>>({
    cortexa: true,
    "devs-lane": true,
  });

  // Contact form state
  const [formName, setFormName] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formMessage, setFormMessage] = useState("");
  const [formStatus, setFormStatus] = useState<"idle" | "sending" | "sent" | "mailto">("idle");

  // Sync URL query param -> lens state
  useEffect(() => {
    const param = searchParams.get("lens") as LensId | null;
    if (param && VALID_LENSES.has(param)) {
      setActiveLens(param);
    } else if (!param) {
      setActiveLens("all");
    }
  }, [searchParams]);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? null : prev));
    }, 2600);
  }, []);

  const handleCopy = useCallback(
    async (text: string, label: string) => {
      const ok = await copyToClipboard(text);
      showToast(ok ? label : `Copy failed — ${text}`);
    },
    [showToast]
  );

  const handleSelectLens = useCallback(
    (lens: LensId) => {
      setActiveLens(lens);
      const url = lens === "all" ? "/" : `/?lens=${lens}`;
      router.replace(url, { scroll: false });
    },
    [router]
  );

  const handleCopyLensLink = useCallback(async () => {
    const origin =
      typeof window !== "undefined" ? window.location.origin : SITE_CONFIG.siteUrl;
    const url = activeLens === "all" ? `${origin}/` : `${origin}/?lens=${activeLens}`;
    await handleCopy(url, `Copied tailored link (${activeLens === "all" ? "default" : `?lens=${activeLens}`})`);
  }, [activeLens, handleCopy]);

  // Global Cmd+K / Ctrl+K shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const currentLens = useMemo(
    () => LENS_OPTIONS.find((l) => l.id === activeLens) ?? LENS_OPTIONS[0],
    [activeLens]
  );

  const sortedProjects = useMemo(() => {
    return [...PROJECTS].sort(
      (a, b) => (a.lensOrder[activeLens] ?? 99) - (b.lensOrder[activeLens] ?? 99)
    );
  }, [activeLens]);

  const handleFormSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formEmail.trim() || !formMessage.trim()) return;

    if (SITE_CONFIG.formspreeEndpoint) {
      setFormStatus("sending");
      try {
        const res = await fetch(SITE_CONFIG.formspreeEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            name: formName,
            email: formEmail,
            message: formMessage,
            lens: activeLens,
          }),
        });
        if (res.ok) {
          setFormStatus("sent");
          setFormName("");
          setFormEmail("");
          setFormMessage("");
          showToast("Message sent — Abhishek will reply soon!");
          return;
        }
      } catch {
        // Fall through to mailto fallback cleanly
      }
    }

    // Honest mailto fallback — never silently fakes sending
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formName} (${currentLens.shortLabel})`);
    const body = encodeURIComponent(
      `Name: ${formName}\nEmail: ${formEmail}\nLens: ${activeLens}\n\n${formMessage}`
    );
    window.location.href = `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
    setFormStatus("mailto");
    showToast("Opening email client with pre-filled message");
  };

  const revealProps = reduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 22 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.15 },
        transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
      };

  const skillIcon = (id: string) => {
    switch (id) {
      case "frontend":
        return <Layers className="h-4 w-4 text-cyan-300" />;
      case "backend":
        return <Terminal className="h-4 w-4 text-emerald-300" />;
      case "systems":
        return <Cpu className="h-4 w-4 text-cyan-300" />;
      case "cloud":
        return <Cloud className="h-4 w-4 text-emerald-300" />;
      default:
        return <Sparkles className="h-4 w-4 text-indigo-300" />;
    }
  };

  const achievementIcon = (cat: string) => {
    switch (cat) {
      case "Hackathon":
        return <Trophy className="h-4 w-4 text-emerald-300" />;
      case "DSA":
        return <Code2 className="h-4 w-4 text-cyan-300" />;
      case "Cloud":
        return <Cloud className="h-4 w-4 text-indigo-300" />;
      case "Certification":
        return <ShieldCheck className="h-4 w-4 text-emerald-300" />;
      case "Exam":
        return <BookOpen className="h-4 w-4 text-cyan-300" />;
      default:
        return <Award className="h-4 w-4 text-indigo-300" />;
    }
  };

  return (
    <div id="top" className="relative min-h-screen">
      <ScrollProgressBeam />
      <Navbar
        onOpenCommand={() => setCommandOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main className="mx-auto max-w-7xl px-4 pb-24 pt-28 sm:px-6 sm:pt-32 lg:px-8">
        {/* ============================================================
            SECTION 2 — CINEMATIC FUTURISTIC HERO
        ============================================================ */}
        <section className="relative grid items-center gap-10 pb-12 pt-4 lg:grid-cols-12 lg:gap-8 lg:pb-16">
          {/* Left column — Identity, Lens Headline, CTAs */}
          <div className="lg:col-span-7">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="mb-6 flex flex-wrap items-center gap-4"
            >
              <PortraitAvatar size="md" hasPortrait={hasPortrait} />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-display text-lg font-semibold text-[#F1F5F9]">
                    {SITE_CONFIG.name}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34D399]" />
                    {currentLens.badgeLabel}
                  </span>
                </div>
                <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-slate-400">
                  <span>{SITE_CONFIG.degree}</span>
                  <span className="hidden text-slate-600 sm:inline">•</span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3 w-3 text-cyan-400" />
                    Greater Noida, India
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Dynamic Lens Headline */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentLens.id}
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <h1 className="font-display text-4xl font-bold leading-[1.06] tracking-tight text-[#F1F5F9] sm:text-5xl lg:text-6xl">
                  {currentLens.headlineTop}{" "}
                  <span
                    className={
                      currentLens.accentColor === "emerald"
                        ? "text-gradient-emerald"
                        : "text-gradient-hero"
                    }
                  >
                    {currentLens.headlineAccent}
                  </span>{" "}
                  {currentLens.headlineTail}
                </h1>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                  {currentLens.subpitch}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <MagneticButton
                href="#work"
                className="border border-cyan-300/45 bg-gradient-to-r from-cyan-400 to-indigo-500 px-6 py-3 text-sm font-semibold text-[#04050A] shadow-[0_0_32px_rgba(56,189,248,0.34)] hover:from-cyan-300 hover:to-indigo-400"
              >
                <span>Explore Projects</span>
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>

              <MagneticButton
                onClick={() => setResumeOpen(true)}
                className="glass-panel border-white/15 px-6 py-3 text-sm font-semibold text-[#F1F5F9] hover:border-cyan-400/45 hover:bg-white/[0.08]"
              >
                <FileText className="h-4 w-4 text-cyan-300" />
                <span>Download Resume</span>
              </MagneticButton>
            </motion.div>

            {/* Contact icon strip */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="mt-7 flex flex-wrap items-center gap-2.5"
            >
              <button
                type="button"
                onClick={() => handleCopy(SITE_CONFIG.email, "Email copied: ak2952001@gmail.com")}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs text-slate-300 transition-colors hover:border-cyan-400/35 hover:bg-cyan-500/10 hover:text-cyan-100"
                aria-label="Copy email address"
              >
                <Mail className="h-3.5 w-3.5 text-cyan-300" />
                <span className="font-mono">{SITE_CONFIG.email}</span>
              </button>

              <button
                type="button"
                onClick={() => handleCopy(SITE_CONFIG.phone, "Phone copied: +91-9304971733")}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs text-slate-300 transition-colors hover:border-emerald-400/35 hover:bg-emerald-500/10 hover:text-emerald-100"
                aria-label="Copy phone number"
              >
                <Phone className="h-3.5 w-3.5 text-emerald-300" />
                <span className="font-mono tabular-nums">{SITE_CONFIG.phone}</span>
              </button>

              <a
                href={SITE_CONFIG.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open GitHub profile"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-slate-300 transition-colors hover:border-cyan-400/40 hover:bg-cyan-500/10 hover:text-white"
              >
                <GithubIcon className="h-4 w-4" />
              </a>

              <a
                href={SITE_CONFIG.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open LinkedIn profile"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-slate-300 transition-colors hover:border-indigo-400/40 hover:bg-indigo-500/10 hover:text-white"
              >
                <LinkedinIcon className="h-4 w-4" />
              </a>
            </motion.div>
          </div>

          {/* Right column — Interactive Holographic Constellation Orb + floating micro-cards */}
          <div className="relative mx-auto w-full max-w-[460px] lg:col-span-5 lg:max-w-none">
            <div className="relative mx-auto aspect-square w-full max-w-[430px]">
              <HolographicOrb accent={currentLens.accentColor} />

              {/* Floating glass micro-cards */}
              <motion.div
                animate={reduceMotion ? undefined : { y: [0, -7, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
                className="glass-nav absolute left-0 top-6 hidden rounded-xl px-3 py-2 sm:block"
              >
                <div className="text-[11px] font-semibold text-[#F1F5F9]">
                  {HERO_FLOATING_CHIPS[0].label}
                </div>
                <div className="font-mono text-[10px] text-cyan-300">
                  {HERO_FLOATING_CHIPS[0].meta}
                </div>
              </motion.div>

              <motion.div
                animate={reduceMotion ? undefined : { y: [0, 8, 0] }}
                transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
                className="glass-nav absolute right-0 top-12 hidden rounded-xl px-3 py-2 sm:block"
              >
                <div className="text-[11px] font-semibold text-[#F1F5F9]">
                  {HERO_FLOATING_CHIPS[1].label}
                </div>
                <div className="font-mono text-[10px] text-indigo-300">
                  {HERO_FLOATING_CHIPS[1].meta}
                </div>
              </motion.div>

              <motion.div
                animate={reduceMotion ? undefined : { y: [0, -6, 0] }}
                transition={{ duration: 5.9, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
                className="glass-nav absolute bottom-12 left-1 hidden rounded-xl px-3 py-2 sm:block"
              >
                <div className="text-[11px] font-semibold text-[#F1F5F9]">
                  {HERO_FLOATING_CHIPS[2].label}
                </div>
                <div className="font-mono text-[10px] text-emerald-300">
                  {HERO_FLOATING_CHIPS[2].meta}
                </div>
              </motion.div>

              <motion.div
                animate={reduceMotion ? undefined : { y: [0, 6, 0] }}
                transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut", delay: 0.9 }}
                className="glass-nav absolute bottom-6 right-1 hidden rounded-xl px-3 py-2 sm:block"
              >
                <div className="text-[11px] font-semibold text-[#F1F5F9]">
                  {HERO_FLOATING_CHIPS[3].label}
                </div>
                <div className="font-mono text-[10px] text-cyan-300">
                  {HERO_FLOATING_CHIPS[3].meta}
                </div>
              </motion.div>
            </div>

            {/* Compact mobile strip for the 4 chips */}
            <div className="mt-2 grid grid-cols-2 gap-2 sm:hidden">
              {HERO_FLOATING_CHIPS.map((chip) => (
                <div key={chip.label} className="glass-panel rounded-xl px-3 py-2">
                  <div className="text-[11px] font-semibold text-[#F1F5F9]">{chip.label}</div>
                  <div className="font-mono text-[10px] text-cyan-300">{chip.meta}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            SECTION 3 — INTERACTIVE RECRUITER LENS BAR (?lens=)
        ============================================================ */}
        <section aria-label="Recruiter Lens selector" className="mb-16">
          <div className="glass-panel flex flex-col gap-3 rounded-2xl p-3 sm:flex-row sm:items-center sm:justify-between sm:rounded-full sm:px-4 sm:py-2.5">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="px-2 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400">
                Lens:
              </span>
              {LENS_OPTIONS.map((lens) => {
                const isActive = lens.id === activeLens;
                return (
                  <button
                    key={lens.id}
                    type="button"
                    onClick={() => handleSelectLens(lens.id)}
                    aria-pressed={isActive}
                    className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 ${
                      isActive ? "text-[#04050A]" : "text-slate-300 hover:text-white"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="active-lens-pill"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-[#38BDF8] via-[#818CF8] to-[#34D399] shadow-[0_0_20px_rgba(56,189,248,0.45)]"
                      />
                    )}
                    <span className="relative z-10">{lens.shortLabel}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleCopyLensLink}
              className="inline-flex w-fit items-center gap-1.5 self-start rounded-full border border-white/12 bg-white/[0.04] px-3 py-1.5 font-mono text-[11px] text-cyan-200 transition-colors hover:border-cyan-400/40 hover:bg-cyan-500/12 sm:self-auto"
              title="Copy shareable URL tailored for this role track"
            >
              <Link2 className="h-3.5 w-3.5" />
              <span>
                Copy {activeLens === "all" ? "Link" : `?lens=${activeLens}`}
              </span>
            </button>
          </div>
        </section>

        {/* ============================================================
            SECTION 4 — ENGINEERING IMPACT BENTO GRID
        ============================================================ */}
        <motion.section {...revealProps} className="mb-24">
          <SectionHeading
            eyebrow="Verified Telemetry"
            title="Engineering Impact"
            accent="at a Glance"
            subtitle="Concrete numbers from shipped systems, production internships, competitive programming, and academic research."
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {IMPACT_METRICS.map((metric) => (
              <SpotlightCard key={metric.label} accent={metric.accent} className="p-5">
                <div className="flex h-full flex-col justify-between gap-2">
                  <div
                    className={`font-display text-3xl font-bold tracking-tight tabular-nums sm:text-4xl ${
                      metric.accent === "emerald"
                        ? "text-[#34D399]"
                        : metric.accent === "indigo"
                        ? "text-[#A78BFA]"
                        : "text-[#38BDF8]"
                    }`}
                  >
                    {metric.value}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-[#F1F5F9]">{metric.label}</div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">{metric.detail}</p>
                  </div>
                </div>
              </SpotlightCard>
            ))}

            {/* Live GitHub public stats card */}
            <GitHubTelemetryCard />

            {/* Recruiter quick-launch card */}
            <SpotlightCard accent="indigo" className="p-5 sm:col-span-2 lg:col-span-2">
              <div className="flex h-full flex-col justify-between gap-4">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-indigo-300">
                    Fast Navigation
                  </div>
                  <div className="mt-1 font-display text-xl font-bold text-[#F1F5F9]">
                    Tailored for 10-second recruiter scans
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                    Use the lens bar above to reorder flagship work for Full-Stack, Cloud/Infra,
                    Systems/C++, or AI/Research resumes — or launch{" "}
                    <kbd className="rounded border border-white/15 bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-cyan-200">
                      Ctrl/Cmd + K
                    </kbd>{" "}
                    to jump straight to any case study.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setCommandOpen(true)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/35 bg-indigo-500/15 px-3.5 py-1.5 font-mono text-xs text-indigo-100 transition-colors hover:bg-indigo-500/25"
                  >
                    Open Quick Launcher
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setResumeOpen(true)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 font-mono text-xs text-slate-200 transition-colors hover:bg-white/10"
                  >
                    Preview Resume PDF
                  </button>
                </div>
              </div>
            </SpotlightCard>
          </div>
        </motion.section>

        {/* ============================================================
            SECTION 5 — INTERACTIVE FLAGSHIP PROJECTS SHOWCASE
        ============================================================ */}
        <motion.section id="work" {...revealProps} className="mb-24">
          <SectionHeading
            eyebrow="Selected Work · Sorted by Lens"
            title="Flagship"
            accent="Engineering Projects"
            subtitle={`Showing ${sortedProjects.length} projects prioritized for the ${currentLens.label} track. Click any card for the full architecture case study & Mermaid diagram.`}
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {sortedProjects.map((project, idx) => {
              const matchesLens =
                activeLens === "all" || project.lenses.includes(activeLens);
              const isHighlightedTop = activeLens !== "all" && matchesLens && idx < 2;

              return (
                <motion.div
                  layout
                  key={project.id}
                  transition={{ type: "spring", stiffness: 260, damping: 28 }}
                  className={matchesLens ? "opacity-100" : "opacity-65 transition-opacity hover:opacity-100"}
                >
                  <SpotlightCard
                    accent={
                      project.status === "LIVE"
                        ? "emerald"
                        : project.lenses.includes("ai")
                        ? "indigo"
                        : "cyan"
                    }
                    onClick={() => setSelectedProject(project)}
                    role="button"
                    tabIndex={0}
                    ariaLabel={`Open case study for ${project.title}`}
                    className={`group flex h-full cursor-pointer flex-col overflow-hidden p-4 sm:p-5 ${
                      isHighlightedTop ? "ring-1 ring-cyan-400/35" : ""
                    }`}
                  >
                    {/* Artwork */}
                    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/10 bg-[#050811]">
                      <ProjectThumbnail project={project} />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080B14]/85 via-transparent to-transparent"
                      />
                      <div className="absolute left-3 top-3 flex flex-wrap items-center gap-1.5">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold backdrop-blur-md ${
                            project.status === "LIVE"
                              ? "border-emerald-400/45 bg-emerald-950/75 text-emerald-300"
                              : project.status === "CAPSTONE RESEARCH"
                              ? "border-indigo-400/45 bg-indigo-950/75 text-indigo-200"
                              : "border-cyan-400/35 bg-slate-950/75 text-cyan-200"
                          }`}
                        >
                          {project.status === "LIVE" && (
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34D399]" />
                          )}
                          {project.status}
                        </span>
                        {isHighlightedTop && (
                          <span className="rounded-full border border-cyan-300/45 bg-cyan-950/80 px-2 py-0.5 font-mono text-[10px] font-semibold text-cyan-200 backdrop-blur-md">
                            TOP MATCH
                          </span>
                        )}
                      </div>
                      <span className="absolute bottom-3 right-3 rounded-full border border-white/15 bg-black/55 px-2.5 py-0.5 font-mono text-[10px] text-slate-200 backdrop-blur-md">
                        {project.date}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="mt-4 flex flex-1 flex-col">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="font-display text-xl font-bold tracking-tight text-[#F1F5F9] transition-colors group-hover:text-cyan-200">
                            {project.title}
                          </h3>
                          <p className="mt-0.5 text-xs font-medium text-cyan-300/85">
                            {project.subtitle}
                          </p>
                        </div>
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-300 transition-all group-hover:border-cyan-400/45 group-hover:bg-cyan-500/15 group-hover:text-cyan-200">
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </div>

                      <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-300">
                        {project.summary}
                      </p>

                      {/* Key metrics row */}
                      <div className="mt-4 flex flex-wrap gap-2">
                        {project.metrics.slice(0, 3).map((m) => (
                          <span
                            key={m.label}
                            className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-slate-300 tabular-nums"
                          >
                            <span className="text-slate-500">{m.label}: </span>
                            <span className="text-[#F1F5F9]">{m.value}</span>
                          </span>
                        ))}
                      </div>

                      {/* Stack pills */}
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.stack.slice(0, 5).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-white/8 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] text-slate-400"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.stack.length > 5 && (
                          <span className="rounded-full border border-white/8 bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-slate-500">
                            +{project.stack.length - 5}
                          </span>
                        )}
                      </div>

                      {/* Actions row */}
                      <div
                        className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/8 pt-3.5"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-cyan-300 transition-colors hover:text-cyan-200"
                        >
                          <span>Case Study &amp; Diagram</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>

                        <div className="flex flex-wrap items-center gap-1.5">
                          {project.links.map((link) => (
                            <a
                              key={link.url}
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 font-mono text-[10px] font-medium transition-colors ${
                                link.type === "live"
                                  ? "border-emerald-400/35 bg-emerald-500/12 text-emerald-300 hover:bg-emerald-500/22"
                                  : "border-white/12 bg-white/[0.04] text-slate-200 hover:border-cyan-400/40 hover:text-cyan-100"
                              }`}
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
                            <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.02] px-2.5 py-1 font-mono text-[10px] text-slate-400">
                              <Lock className="h-2.5 w-2.5" />
                              Architecture
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </div>
        </motion.section>

        {/* ============================================================
            SECTION 6 — EXPERIENCE TIMELINE
        ============================================================ */}
        <motion.section id="experience" {...revealProps} className="mb-24">
          <SectionHeading
            eyebrow="Production Experience"
            title="Engineering"
            accent="Timeline"
            subtitle="Delivering enterprise frontend modules and cloud-hosted backend infrastructure inside collaborative engineering teams."
          />

          <div className="relative pl-6 sm:pl-9">
            {/* Vertical luminous beam */}
            <div
              aria-hidden="true"
              className="absolute bottom-2 left-[9px] top-2 w-[2px] bg-gradient-to-b from-cyan-400 via-indigo-400/70 to-emerald-400/25 sm:left-[13px]"
            />

            <div className="space-y-6">
              {EXPERIENCE.map((exp, idx) => {
                const isExpanded = expandedExp[exp.id] ?? true;
                const lensMatch = activeLens === "all" || exp.lenses.includes(activeLens);

                return (
                  <div key={exp.id} className="relative">
                    {/* Glowing node */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[22px] top-7 h-3.5 w-3.5 rounded-full border-2 border-[#04050A] sm:-left-[31px] ${
                        idx === 0
                          ? "bg-cyan-400 shadow-[0_0_16px_rgba(56,189,248,0.85)]"
                          : "bg-emerald-400 shadow-[0_0_16px_rgba(52,211,153,0.75)]"
                      }`}
                    />

                    <SpotlightCard
                      accent={idx === 0 ? "cyan" : "emerald"}
                      className={`p-5 sm:p-7 ${lensMatch ? "" : "opacity-75"}`}
                    >
                      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <Briefcase className="h-4 w-4 text-cyan-300" />
                            <h3 className="font-display text-xl font-bold text-[#F1F5F9]">
                              {exp.company}
                            </h3>
                            <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-slate-300">
                              {exp.mode}
                            </span>
                          </div>
                          <div className="mt-1 text-sm font-medium text-cyan-200/90">
                            {exp.role}
                          </div>
                          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-slate-400">
                            <span>{exp.duration}</span>
                            <span className="text-slate-600">•</span>
                            <span className="inline-flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              {exp.location}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 self-start">
                          <span className="rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 font-mono text-[10px] text-emerald-300">
                            {exp.environment}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedExp((prev) => ({
                                ...prev,
                                [exp.id]: !isExpanded,
                              }))
                            }
                            aria-label={isExpanded ? "Collapse details" : "Expand details"}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/10"
                          >
                            {isExpanded ? (
                              <ChevronUp className="h-4 w-4" />
                            ) : (
                              <ChevronDown className="h-4 w-4" />
                            )}
                          </button>
                        </div>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-slate-300">{exp.summary}</p>

                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            initial={reduceMotion ? false : { opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={reduceMotion ? undefined : { opacity: 0, height: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden"
                          >
                            <ul className="mt-4 space-y-2 border-t border-white/8 pt-4">
                              {exp.bullets.map((b) => (
                                <li
                                  key={b}
                                  className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                                >
                                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                                  <span>{b}</span>
                                </li>
                              ))}
                            </ul>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {exp.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] text-slate-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </SpotlightCard>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.section>

        {/* ============================================================
            SECTION 7 — SKILLS ARCHITECTURE DECK
        ============================================================ */}
        <motion.section id="skills" {...revealProps} className="mb-24">
          <SectionHeading
            eyebrow="Technical Capabilities"
            title="Skills"
            accent="Architecture Deck"
            subtitle="No arbitrary percentage bars — just real production technologies grouped by layer and dynamically highlighted by your active recruiter lens."
          />

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {SKILL_GROUPS.map((group) => {
              const highlighted =
                activeLens === "all" ||
                currentLens.highlightedSkillIds.includes(group.id) ||
                group.lenses.includes(activeLens);

              return (
                <SpotlightCard
                  key={group.id}
                  accent={group.accent}
                  className={`p-5 transition-all duration-300 ${
                    highlighted
                      ? activeLens !== "all"
                        ? "ring-1 ring-cyan-400/35 opacity-100"
                        : "opacity-100"
                      : "opacity-45 hover:opacity-85"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04]">
                        {skillIcon(group.id)}
                      </div>
                      <h3 className="font-display text-base font-bold text-[#F1F5F9]">
                        {group.title}
                      </h3>
                    </div>
                    {activeLens !== "all" && highlighted && (
                      <span className="rounded-full border border-cyan-400/35 bg-cyan-500/12 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-cyan-200">
                        Core
                      </span>
                    )}
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-400">
                    {group.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-200 transition-colors hover:border-cyan-400/40 hover:bg-cyan-500/10 hover:text-cyan-100"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        </motion.section>

        {/* ============================================================
            SECTION 8 — RESEARCH, EDUCATION & CREDENTIALS
        ============================================================ */}
        <motion.section id="research" {...revealProps} className="mb-24">
          <SectionHeading
            eyebrow="Academic Depth & Recognition"
            title="Research, Education"
            accent="& Credentials"
            subtitle="Empirical IEEE-formatted manuscripts, B.Tech CSE foundation, hackathons, certifications, and GATE CSE 2027 preparation."
          />

          {/* Research Manuscripts */}
          <div className="mb-10 grid grid-cols-1 gap-4 lg:grid-cols-3">
            {RESEARCH.map((item) => (
              <SpotlightCard key={item.id} accent="indigo" className="flex flex-col p-5">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="rounded-full border border-indigo-400/35 bg-indigo-500/12 px-2.5 py-0.5 font-mono text-[10px] font-medium text-indigo-200">
                    {item.status}
                  </span>
                  <span className="font-mono text-[10px] text-slate-400">{item.date}</span>
                </div>
                <h3 className="font-display text-base font-bold leading-snug text-[#F1F5F9]">
                  {item.title}
                </h3>
                <div className="mt-1.5 font-mono text-[11px] text-cyan-300/85">{item.venue}</div>
                <p className="mt-3 flex-1 text-xs leading-relaxed text-slate-300">
                  {item.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] text-slate-400"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            ))}
          </div>

          {/* Education + Achievements split */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Education */}
            <SpotlightCard accent="cyan" className="p-6 lg:col-span-5">
              <div className="mb-5 flex items-center gap-2.5">
                <GraduationCap className="h-5 w-5 text-cyan-300" />
                <h3 className="font-display text-lg font-bold text-[#F1F5F9]">Education</h3>
              </div>
              <div className="space-y-5">
                {EDUCATION.map((edu, idx) => (
                  <div
                    key={edu.institution}
                    className={idx !== 0 ? "border-t border-white/8 pt-5" : ""}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-sm font-bold text-[#F1F5F9]">{edu.institution}</div>
                        <div className="text-xs text-cyan-200/90">{edu.degree}</div>
                      </div>
                      <span className="shrink-0 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-slate-300 tabular-nums">
                        {edu.period}
                      </span>
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-slate-400">
                      <span>{edu.location}</span>
                      <span className="text-slate-600">•</span>
                      <span className="text-emerald-300">{edu.score}</span>
                    </div>
                    {edu.coursework && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {edu.coursework.map((cw) => (
                          <span
                            key={cw}
                            className="rounded-md border border-white/8 bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-slate-300"
                          >
                            {cw}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </SpotlightCard>

            {/* Achievements & Certifications */}
            <SpotlightCard accent="emerald" className="p-6 lg:col-span-7">
              <div className="mb-5 flex items-center gap-2.5">
                <Trophy className="h-5 w-5 text-emerald-300" />
                <h3 className="font-display text-lg font-bold text-[#F1F5F9]">
                  Achievements, Certifications &amp; Milestones
                </h3>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {ACHIEVEMENTS.map((ach) => (
                  <div
                    key={ach.title}
                    className="flex items-start gap-3 rounded-xl border border-white/8 bg-white/[0.025] p-3.5 transition-colors hover:border-cyan-400/25 hover:bg-white/[0.045]"
                  >
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04]">
                      {achievementIcon(ach.category)}
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-semibold leading-snug text-[#F1F5F9]">
                        {ach.title}
                      </div>
                      <div className="mt-0.5 text-[11px] text-slate-400">{ach.detail}</div>
                      {ach.date && (
                        <div className="mt-1 font-mono text-[10px] text-cyan-300/75">{ach.date}</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </div>
        </motion.section>

        {/* ============================================================
            SECTION 9 — BEYOND THE TERMINAL
        ============================================================ */}
        <motion.section id="about" {...revealProps} className="mb-24">
          <SectionHeading
            eyebrow="Beyond the Terminal"
            title="Optics, Visual Design"
            accent="& Craft"
            subtitle="When I step away from compilers and VPCs, I shoot RAW lunar astrophotography on a Canon EOS 1300D and craft visual stories."
          />

          <div className="mb-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            {CREATIVE_DISCIPLINES.map((item, idx) => (
              <SpotlightCard key={item.title} accent={idx === 0 ? "cyan" : "indigo"} className="p-5">
                <div className="flex items-center gap-2.5">
                  {idx === 0 ? (
                    <Camera className="h-4 w-4 text-cyan-300" />
                  ) : (
                    <Film className="h-4 w-4 text-indigo-300" />
                  )}
                  <h3 className="font-display text-base font-bold text-[#F1F5F9]">{item.title}</h3>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">{item.detail}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {item.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] text-slate-300"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {PHOTOGRAPHY_SLOTS.map((slot, idx) => (
              <PhotoFrameCard
                key={slot.id}
                {...slot}
                index={idx}
                available={availablePhotos.includes(slot.image)}
              />
            ))}
          </div>
        </motion.section>

        {/* ============================================================
            SECTION 10 — CONTACT HUB & FUTURISTIC FOOTER
        ============================================================ */}
        <motion.section id="contact" {...revealProps} className="mb-12">
          <SpotlightCard accent="cyan" className="p-6 sm:p-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              {/* Left info */}
              <div className="flex flex-col justify-between gap-6 lg:col-span-5">
                <div>
                  <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34D399]" />
                    {SITE_CONFIG.availability}
                  </div>
                  <h2 className="font-display text-3xl font-bold tracking-tight text-[#F1F5F9] sm:text-4xl">
                    Let&apos;s build something{" "}
                    <span className="text-gradient-hero">resilient</span>.
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    Hiring for SDE, Full-Stack, Backend, Systems/C++, Cloud/DevOps, or AI/ML roles
                    and 2027 internships? Reach out directly — I reply quickly.
                  </p>
                </div>

                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={() => handleCopy(SITE_CONFIG.email, "Email copied to clipboard")}
                    className="flex w-full items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-left transition-colors hover:border-cyan-400/35 hover:bg-cyan-500/10"
                  >
                    <span className="flex items-center gap-3">
                      <Mail className="h-4 w-4 text-cyan-300" />
                      <span className="font-mono text-xs text-[#F1F5F9] sm:text-sm">
                        {SITE_CONFIG.email}
                      </span>
                    </span>
                    <Copy className="h-3.5 w-3.5 text-slate-400" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleCopy(SITE_CONFIG.phone, "Phone copied to clipboard")}
                    className="flex w-full items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-left transition-colors hover:border-emerald-400/35 hover:bg-emerald-500/10"
                  >
                    <span className="flex items-center gap-3">
                      <Phone className="h-4 w-4 text-emerald-300" />
                      <span className="font-mono text-xs text-[#F1F5F9] tabular-nums sm:text-sm">
                        {SITE_CONFIG.phone}
                      </span>
                    </span>
                    <Copy className="h-3.5 w-3.5 text-slate-400" />
                  </button>

                  <div className="flex flex-wrap gap-2.5 pt-2">
                    <a
                      href={SITE_CONFIG.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/40 hover:text-white"
                    >
                      <GithubIcon className="h-3.5 w-3.5" />
                      GitHub
                      <ExternalLink className="h-3 w-3 text-slate-400" />
                    </a>
                    <a
                      href={SITE_CONFIG.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-indigo-400/40 hover:text-white"
                    >
                      <LinkedinIcon className="h-3.5 w-3.5" />
                      LinkedIn
                      <ExternalLink className="h-3 w-3 text-slate-400" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setResumeOpen(true)}
                      className="inline-flex items-center gap-2 rounded-full border border-cyan-400/35 bg-cyan-500/12 px-4 py-2 text-xs font-semibold text-cyan-200 transition-colors hover:bg-cyan-500/22"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      Resume PDF
                    </button>
                  </div>
                </div>
              </div>

              {/* Right message form */}
              <form
                onSubmit={handleFormSubmit}
                className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#050812]/65 p-5 sm:p-6 lg:col-span-7"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400">
                    Direct Message
                  </span>
                  <span className="font-mono text-[10px] text-slate-500">
                    {SITE_CONFIG.formspreeEndpoint ? "Formspree Live" : "Opens Mail Client"}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1.5 block font-mono text-[11px] text-slate-300">
                      Your Name
                    </span>
                    <input
                      type="text"
                      required
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      placeholder="Recruiter / Engineer Name"
                      className="w-full rounded-xl border border-white/12 bg-white/[0.03] px-3.5 py-2.5 text-sm text-[#F1F5F9] placeholder:text-slate-500 focus:border-cyan-400/55 focus:outline-none focus:ring-1 focus:ring-cyan-400/40"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block font-mono text-[11px] text-slate-300">
                      Email Address
                    </span>
                    <input
                      type="email"
                      required
                      value={formEmail}
                      onChange={(e) => setFormEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full rounded-xl border border-white/12 bg-white/[0.03] px-3.5 py-2.5 text-sm text-[#F1F5F9] placeholder:text-slate-500 focus:border-cyan-400/55 focus:outline-none focus:ring-1 focus:ring-cyan-400/40"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="mb-1.5 block font-mono text-[11px] text-slate-300">
                    Message
                  </span>
                  <textarea
                    required
                    rows={4}
                    value={formMessage}
                    onChange={(e) => setFormMessage(e.target.value)}
                    placeholder="Share role details, team context, or project collaboration notes…"
                    className="w-full resize-none rounded-xl border border-white/12 bg-white/[0.03] px-3.5 py-2.5 text-sm text-[#F1F5F9] placeholder:text-slate-500 focus:border-cyan-400/55 focus:outline-none focus:ring-1 focus:ring-cyan-400/40"
                  />
                </label>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="submit"
                    disabled={formStatus === "sending"}
                    className="inline-flex items-center gap-2 rounded-full border border-cyan-300/45 bg-gradient-to-r from-cyan-400 to-indigo-500 px-6 py-2.5 text-sm font-semibold text-[#04050A] shadow-[0_0_24px_rgba(56,189,248,0.28)] transition-all hover:from-cyan-300 hover:to-indigo-400 disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" />
                    <span>
                      {formStatus === "sending"
                        ? "Sending…"
                        : formStatus === "sent"
                        ? "Message Sent"
                        : "Send Message"}
                    </span>
                  </button>

                  <span className="font-mono text-[10px] text-slate-500">
                    {formStatus === "mailto"
                      ? "Draft launched in your email client."
                      : `${SITE_CONFIG.location} · ${SITE_CONFIG.relocation}`}
                  </span>
                </div>
              </form>
            </div>
          </SpotlightCard>
        </motion.section>

        {/* Footer */}
        <footer className="flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row">
          <div className="flex items-center gap-2">
            <span className="font-mono text-cyan-300">{SITE_CONFIG.brand}</span>
            <span className="text-slate-600">•</span>
            <span>© 2026 Abhishek Kumar</span>
          </div>
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] text-slate-500">
            <span>Next.js · TypeScript · Tailwind · Framer Motion</span>
            <span className="hidden text-slate-700 sm:inline">|</span>
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              className="text-slate-400 transition-colors hover:text-cyan-300"
            >
              ⌘K Launcher
            </button>
          </div>
        </footer>
      </main>

      {/* Overlays */}
      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        activeLens={activeLens}
        onSelectLens={handleSelectLens}
        onOpenProject={setSelectedProject}
        onCopy={handleCopy}
        onOpenResume={() => setResumeOpen(true)}
      />
      <CaseStudyDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} hasResume={hasResume} />
      <Toast message={toastMsg} />
    </div>
  );
}
