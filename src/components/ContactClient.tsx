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
        <div className="inline-flex items-center gap-2 rounded-full border border-[#E9E9E6] bg-white px-3 py-1 text-xs font-medium text-[#111111]">
          <span className="h-2 w-2 rounded-full bg-[#16A34A]" />
          {SITE_CONFIG.availabilityLong}
        </div>
        <h1 className="mt-4 text-4xl font-bold tracking-[-0.035em] text-[#111111] sm:text-5xl">
          Let&apos;s talk.
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#4B5563]">
          Hiring for SDE, Full-Stack, Backend, Systems/C++, Cloud/DevOps, or AI/ML roles and 2027
          internships? Reach out directly by email, phone, or the form below.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left: Direct contact cards + Resume card */}
        <div className="space-y-4 lg:col-span-5">
          <button
            type="button"
            onClick={() => copyText(SITE_CONFIG.email, "Copied ak2952001@gmail.com")}
            className="bento-card bento-card-interactive flex w-full items-center justify-between gap-3 p-5 text-left"
          >
            <span className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F4F4F2] text-[#111111]">
                <Mail className="h-4 w-4" />
              </span>
              <span>
                <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#71717A]">
                  Email (click to copy)
                </span>
                <span className="block font-mono text-xs font-medium text-[#111111] sm:text-sm">
                  {SITE_CONFIG.email}
                </span>
              </span>
            </span>
            <Copy className="h-4 w-4 shrink-0 text-[#9A9AA0]" />
          </button>

          <button
            type="button"
            onClick={() => copyText(SITE_CONFIG.phone, "Copied +91-9304971733")}
            className="bento-card bento-card-interactive flex w-full items-center justify-between gap-3 p-5 text-left"
          >
            <span className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F4F4F2] text-[#111111]">
                <Phone className="h-4 w-4" />
              </span>
              <span>
                <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#71717A]">
                  Phone (click to copy)
                </span>
                <span className="block font-mono text-xs font-medium text-[#111111] tabular-nums sm:text-sm">
                  {SITE_CONFIG.phone}
                </span>
              </span>
            </span>
            <Copy className="h-4 w-4 shrink-0 text-[#9A9AA0]" />
          </button>

          <div className="bento-card p-5">
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#71717A]">
              <MapPin className="h-3.5 w-3.5 text-[#F26419]" />
              Location &amp; Links
            </div>
            <p className="mt-2 text-sm text-[#111111]">{SITE_CONFIG.location}</p>
            <p className="text-xs text-[#71717A]">{SITE_CONFIG.relocation}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={SITE_CONFIG.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E5E0] bg-[#F7F7F5] px-3.5 py-1.5 text-xs font-medium text-[#111111] transition-colors hover:border-[#111111]"
              >
                <GithubIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
                <ExternalLink className="h-3 w-3 text-[#71717A]" />
              </a>
              <a
                href={SITE_CONFIG.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E5E0] bg-[#F7F7F5] px-3.5 py-1.5 text-xs font-medium text-[#111111] transition-colors hover:border-[#111111]"
              >
                <LinkedinIcon className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
                <ExternalLink className="h-3 w-3 text-[#71717A]" />
              </a>
            </div>
          </div>

          {/* Resume Card */}
          <div className="bento-card p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#71717A]">
                  Resume
                </div>
                <div className="mt-1 text-sm font-semibold text-[#111111]">
                  Abhishek_Kumar_Resume.pdf
                </div>
                <p className="mt-1 text-xs text-[#71717A]">
                  {hasResume
                    ? "Ready to preview and download."
                    : "Slot ready — drop PDF at public/resume/Abhishek_Kumar_Resume.pdf."}
                </p>
              </div>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F4F4F2] text-[#111111]">
                <FileText className="h-4 w-4" />
              </span>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={openResume}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#111111] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#27272A]"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>Preview</span>
              </button>
              {hasResume && (
                <a
                  href={SITE_CONFIG.resumePath}
                  download="Abhishek_Kumar_Resume.pdf"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#D6D6D1] bg-white px-4 py-2 text-xs font-medium text-[#111111] transition-colors hover:border-[#111111]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download PDF</span>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Right: Clean light contact form */}
        <form onSubmit={handleSubmit} className="bento-card flex flex-col gap-4 p-6 sm:p-8 lg:col-span-7">
          <div className="flex items-center justify-between border-b border-[#E9E9E6] pb-3.5">
            <span className="text-sm font-semibold text-[#111111]">Send a message</span>
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#71717A]">
              {SITE_CONFIG.formspreeEndpoint ? "Direct Delivery" : "Opens Mail Client"}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block font-mono text-[11px] text-[#4B5563]">
                Your Name
              </span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Recruiter or Engineer"
                className="w-full rounded-xl border border-[#E5E5E0] bg-[#F7F7F5] px-3.5 py-2.5 text-sm text-[#111111] placeholder:text-[#9A9AA0] focus:border-[#111111] focus:bg-white focus:outline-none"
              />
            </label>

            <label className="block">
              <span className="mb-1.5 block font-mono text-[11px] text-[#4B5563]">
                Email Address
              </span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full rounded-xl border border-[#E5E5E0] bg-[#F7F7F5] px-3.5 py-2.5 text-sm text-[#111111] placeholder:text-[#9A9AA0] focus:border-[#111111] focus:bg-white focus:outline-none"
              />
            </label>
          </div>

          <label className="block flex-1">
            <span className="mb-1.5 block font-mono text-[11px] text-[#4B5563]">
              Message
            </span>
            <textarea
              required
              rows={6}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share role details, team context, or project collaboration notes…"
              className="w-full resize-none rounded-xl border border-[#E5E5E0] bg-[#F7F7F5] px-3.5 py-2.5 text-sm text-[#111111] placeholder:text-[#9A9AA0] focus:border-[#111111] focus:bg-white focus:outline-none"
            />
          </label>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex items-center gap-2 rounded-full bg-[#111111] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#27272A] disabled:opacity-60"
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

            <span className="font-mono text-[11px] text-[#71717A]">
              {status === "mailto"
                ? "Draft opened in your email client."
                : "Replies usually within 24 hours."}
            </span>
          </div>
        </form>
      </div>
    </div>
  );
}
