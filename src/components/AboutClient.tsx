"use client";

import { useState } from "react";
import { Camera, Film, MapPin } from "lucide-react";
import {
  CREATIVE_DISCIPLINES,
  PHOTOGRAPHY_SLOTS,
  SITE_CONFIG,
} from "@/data/portfolio";
import { MapCard } from "./MapCard";
import { BookshelfCard, MusicCard } from "./MediaCards";
import { PortraitBadge } from "./PortraitBadge";
import { PrismCard } from "./PrismCard";

interface AboutClientProps {
  hasPortrait: boolean;
  availablePhotos: string[];
}

const FRAME_GRADS = [
  "linear-gradient(135deg, #DBEAFE 0%, #EDE9FE 100%)",
  "linear-gradient(135deg, #FCE7F3 0%, #FFEDD5 100%)",
  "linear-gradient(135deg, #D1FAE5 0%, #E0F2FE 100%)",
];

function StudioPhotoFrame({
  title,
  meta,
  image,
  note,
  available,
  index,
}: {
  title: string;
  meta: string;
  image: string;
  note: string;
  available: boolean;
  index: number;
}) {
  const [failed, setFailed] = useState(false);
  const showImage = available && !failed;

  return (
    <PrismCard tint={index === 0 ? "#2563EB" : index === 1 ? "#EC4899" : "#059669"} className="p-3.5">
      <div
        className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-[18px] border border-white/80"
        style={{ background: showImage ? "#000000" : FRAME_GRADS[index % FRAME_GRADS.length] }}
      >
        {showImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
            onError={() => setFailed(true)}
          />
        ) : (
          <div className="flex flex-col items-center justify-center gap-2 p-4 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/90 bg-white/85 text-[#475569] shadow-sm backdrop-blur-md">
              <Camera className="h-5 w-5" />
            </span>
            <span className="rounded-full bg-white/80 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[#475569]">
              RAW Export Slot
            </span>
          </div>
        )}
      </div>
      <div className="mt-3 px-1">
        <div className="text-sm font-bold text-[#0F172A]">{title}</div>
        <div className="mt-0.5 font-mono text-[11px] text-[#64748B]">{meta}</div>
        <div className="mt-1 font-mono text-[10px] text-[#94A3B8]">{note}</div>
      </div>
    </PrismCard>
  );
}

export function AboutClient({ hasPortrait, availablePhotos }: AboutClientProps) {
  return (
    <div className="space-y-12">
      {/* Intro with cleanly cropped large portrait */}
      <section className="grid grid-cols-1 items-center gap-8 pt-2 md:grid-cols-12">
        <div className="space-y-4 md:col-span-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/90 bg-white/80 px-3 py-1 font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#475569] shadow-sm backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F26419]" />
            About · Beyond Code
          </div>
          <h1 className="text-4xl font-extrabold tracking-[-0.035em] text-[#0F172A] sm:text-5xl">
            Grounded engineering,{" "}
            <span className="lens-gradient-text">thoughtful craft.</span>
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-[#475569]">
            I&apos;m Abhishek Kumar, originally from{" "}
            <span className="font-semibold text-[#0F172A]">{SITE_CONFIG.hometown}</span> and
            currently based in{" "}
            <span className="font-semibold text-[#0F172A]">Greater Noida, Uttar Pradesh</span>{" "}
            while completing my B.Tech in Computer Science &amp; Engineering at Galgotias
            University (2023–2027).
          </p>
          <p className="max-w-2xl text-sm leading-relaxed text-[#475569]">
            I enjoy working across the entire stack where clarity matters most: crisp React/Next.js
            interfaces that stay responsive on real networks, deterministic C++17 simulation cores
            and packet diagnostics, and resilient hybrid AWS + Linux/Windows automation.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1 font-mono text-[11px] text-[#475569]">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/90 bg-white/85 px-3 py-1 shadow-sm">
              <MapPin className="h-3 w-3 text-[#F26419]" />
              {SITE_CONFIG.hometown} → Greater Noida
            </span>
            <span className="rounded-full border border-white/90 bg-white/85 px-3 py-1 shadow-sm">
              {SITE_CONFIG.relocation}
            </span>
          </div>
        </div>

        <div className="flex md:col-span-4 md:justify-end">
          <div className="rounded-[28px] bg-gradient-to-br from-[#FFEDD5] via-[#EDE9FE] to-[#DBEAFE] p-3 shadow-[0_18px_36px_-18px_rgba(124,58,237,0.22)]">
            <PortraitBadge hasPortrait={hasPortrait} variant="large" className="border-white bg-white/90" />
          </div>
        </div>
      </section>

      {/* Astrophotography & Optics */}
      <section aria-label="Astrophotography and optics" className="space-y-5">
        <div className="max-w-2xl">
          <div className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#64748B]">
            Photography · Optics
          </div>
          <h2 className="mt-1 text-2xl font-bold tracking-[-0.03em] text-[#0F172A]">
            Astrophotography &amp; Night Optics
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">
            Outside the terminal, I shoot RAW lunar and low-light frames on a Canon EOS 1300D
            (50mm &amp; 55–250mm telephoto) and grade them in Adobe Lightroom.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {PHOTOGRAPHY_SLOTS.map((slot, idx) => (
            <StudioPhotoFrame
              key={slot.id}
              {...slot}
              index={idx}
              available={availablePhotos.includes(slot.image)}
            />
          ))}
        </div>
      </section>

      {/* Creative, Books, Music & Map Bento */}
      <section aria-label="Creative tools, reading and music" className="grid grid-cols-1 gap-4 md:grid-cols-12">
        <PrismCard tint="#7C3AED" className="p-6 md:col-span-6">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#64748B]">
            <Film className="h-4 w-4 text-[#7C3AED]" />
            <span>Visual Craft</span>
          </div>
          <div className="mt-4 space-y-5">
            {CREATIVE_DISCIPLINES.map((item) => (
              <div key={item.title}>
                <h3 className="text-sm font-bold text-[#0F172A]">{item.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-[#475569]">{item.detail}</p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {item.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full bg-violet-50 px-2.5 py-0.5 font-mono text-[10px] font-medium text-violet-700"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </PrismCard>

        <div className="md:col-span-3">
          <MusicCard />
        </div>
        <div className="md:col-span-3">
          <BookshelfCard />
        </div>

        <div className="md:col-span-12">
          <MapCard />
        </div>
      </section>
    </div>
  );
}
