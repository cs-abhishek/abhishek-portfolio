"use client";

import { useState, type FormEvent } from "react";
import {
  Copy,
  Download,
  ExternalLink,
  FileText,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { PrismCard } from "./PrismCard";
import { useSiteShell } from "./SiteShell";

interface ContactClientProps {
  hasResume: boolean;
}

export function ContactClient({ hasResume }: ContactClientProps) {
  const { copyText, openResume } = useSiteShell();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "mailto">("idle");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    if (SITE_CONFIG.formspreeEndpoint) {
      setStatus("sending");
      try {
        const res = await fetch(SITE_CONFIG.formspreeEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ name, email, message }),
        });
        if (res.ok) {
          setStatus("sent");
          setName("");
          setEmail("");
          setMessage("");
          await copyText(SITE_CONFIG.email, "Message sent — thanks for reaching out!");
          return;
        }
      } catch {
        // Fall back cleanly to mailto
      }
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
    setStatus("mailto");
  };

  return (
    <div className="space-y-10">
      {/* Header */}
      <header className="max-w-2xl pt-2">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-white/85 px-3.5 py-1.5 text-xs font-semibold text-[#0F172A] shadow-sm backdrop-blur-md">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          {SITE_CONFIG.availabilityLong}
        </div>
        <h1 className="mt-4 text-4xl font-extrabold tracking-[-0.035em] text-[#0F172A] sm:text-5xl">
          Let&apos;s <span className="lens-gradient-text">talk.</span>
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#475569]">
          Hiring for SDE, Full-Stack, Backend, Systems/C++, Cloud/DevOps, or AI/ML roles and 2027
          internships? Reach out directly by email, phone, or the form below.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left: Direct contact cards */}
        <div className="space-y-4 lg:col-span-5">
          <PrismCard tint="#2563EB">
            <button
              type="button"
              onClick={() => copyText(SITE_CONFIG.email, "Copied ak2952001@gmail.com")}
              className="flex w-full items-center justify-between gap-3 p-5 text-left"
            >
              <span className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Mail className="h-4 w-4" />
                </span>
                <span>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#64748B]">
                    Email (click to copy)
                  </span>
                  <span className="block font-mono text-xs font-semibold text-[#0F172A] sm:text-sm">
                    {SITE_CONFIG.email}
                  </span>
                </span>
              </span>
              <Copy className="h-4 w-4 shrink-0 text-[#94A3B8]" />
            </button>
          </PrismCard>

          <PrismCard tint="#059669">
            <button
              type="button"
              onClick={() => copyText(SITE_CONFIG.phone, "Copied +91-9304971733")}
              className="flex w-full items-center justify-between gap-3 p-5 text-left"
            >
              <span className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <Phone className="h-4 w-4" />
                </span>
                <span>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#64748B]">
                    Phone (click to copy)
                  </span>
                  <span className="block font-mono text-xs font-semibold text-[#0F172A] tabular-nums sm:text-sm">
                    {SITE_CONFIG.phone}
                  </span>
                </span>
              </span>
              <Copy className="h-4 w-4 shrink-0 text-[#94A3B8]" />
            </button>
          </PrismCard>

          <PrismCard tint="#F26419" className="p-5">
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#64748B]">
              <MapPin className="h-3.5 w-3.5 text-[#F26419]" />
              Location &amp; Links
            </div>
            <p className="mt-2 text-sm font-semibold text-[#0F172A]">{SITE_CONFIG.location}</p>
            <p className="text-xs text-[#64748B]">{SITE_CONFIG.relocation}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={SITE_CONFIG.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-900/10 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0F172A] shadow-sm transition-colors hover:border-slate-900/30"
              >
                <GithubIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
                <ExternalLink className="h-3 w-3 text-[#64748B]" />
              </a>
              <a
                href={SITE_CONFIG.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-900/10 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0F172A] shadow-sm transition-colors hover:border-slate-900/30"
              >
                <LinkedinIcon className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
                <ExternalLink className="h-3 w-3 text-[#64748B]" />
              </a>
            </div>
          </PrismCard>

          <PrismCard tint="#7C3AED" className="p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#64748B]">
                  Resume
                </div>
                <div className="mt-1 text-sm font-bold text-[#0F172A]">
                  Abhishek_Kumar_Resume.pdf
                </div>
                <p className="mt-1 text-xs text-[#64748B]">
                  {hasResume
                    ? "Ready to preview and download."
                    : "Slot ready — drop PDF at public/resume/Abhishek_Kumar_Resume.pdf."}
                </p>
              </div>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                <FileText className="h-4 w-4" />
              </span>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={openResume}
                className="btn-prism-shimmer inline-flex items-center gap-1.5 rounded-full bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1E293B]"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>Preview</span>
              </button>
              {hasResume && (
                <a
                  href={SITE_CONFIG.resumePath}
                  download="Abhishek_Kumar_Resume.pdf"
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-900/12 bg-white px-4 py-2 text-xs font-semibold text-[#0F172A] hover:border-slate-900/30"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download PDF</span>
                </a>
              )}
            </div>
          </PrismCard>
        </div>

        {/* Right: Contact form */}
        <PrismCard className="p-6 sm:p-8 lg:col-span-7">
          <form onSubmit={handleSubmit} className="flex h-full flex-col gap-4">
            <div className="flex items-center justify-between border-b border-slate-900/6 pb-3.5">
              <span className="text-sm font-bold text-[#0F172A]">Send a message</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#64748B]">
                {SITE_CONFIG.formspreeEndpoint ? "Direct Delivery" : "Opens Mail Client"}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block font-mono text-[11px] text-[#475569]">
                  Your Name
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Recruiter or Engineer"
                  className="w-full rounded-xl border border-slate-900/10 bg-white/85 px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[var(--lens-from)] focus:bg-white focus:outline-none"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block font-mono text-[11px] text-[#475569]">
                  Email Address
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full rounded-xl border border-slate-900/10 bg-white/85 px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[var(--lens-from)] focus:bg-white focus:outline-none"
                />
              </label>
            </div>

            <label className="block flex-1">
              <span className="mb-1.5 block font-mono text-[11px] text-[#475569]">
                Message
              </span>
              <textarea
                required
                rows={6}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share role details, team context, or project collaboration notes…"
                className="w-full resize-none rounded-xl border border-slate-900/10 bg-white/85 px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[var(--lens-from)] focus:bg-white focus:outline-none"
              />
            </label>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="submit"
                disabled={status === "sending"}
                className="btn-prism-shimmer inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_-8px_var(--lens-shadow)] transition-transform hover:-translate-y-0.5 disabled:opacity-60"
                style={{
                  background:
                    "linear-gradient(120deg, #0F172A 0%, var(--lens-from) 130%)",
                }}
              >
                <Send className="h-4 w-4" />
                <span>
                  {status === "sending"
                    ? "Sending…"
                    : status === "sent"
                    ? "Sent"
                    : "Send message"}
                </span>
              </button>

              <span className="font-mono text-[11px] text-[#64748B]">
                {status === "mailto"
                  ? "Draft opened in your email client."
                  : "Replies usually within 24 hours."}
              </span>
            </div>
          </form>
        </PrismCard>
      </div>
    </div>
  );
}
