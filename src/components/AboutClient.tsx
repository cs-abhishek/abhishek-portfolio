"use client";

import { useState } from "react";
import { Camera, Disc3, Film, MapPin } from "lucide-react";
import {
  CREATIVE_DISCIPLINES,
  MUSIC_FAVORITES,
  PHOTOGRAPHY_SLOTS,
  SITE_CONFIG,
} from "@/data/portfolio";
import { MapCard } from "./MapCard";
import { BookshelfCard } from "./MediaCards";
import { PortraitBadge } from "./PortraitBadge";

interface AboutClientProps {
  hasPortrait: boolean;
  availablePhotos: string[];
}

function StudioPhotoFrame({
  title,
  meta,
  image,
  note,
  available,
}: {
  title: string;
  meta: string;
  image: string;
  note: string;
  available: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const showImage = available && !failed;

  return (
    <div className="bento-card bento-card-interactive p-3.5">
      <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-[16px] border border-[#E9E9E6] bg-[#F0F0ED]">
        {showImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover"
            onError={() => setFailed(true)}
          />
        ) : (
          <div className="flex flex-col items-center justify-center gap-2 p-4 text-center">
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E5E5E0] bg-white text-[#71717A]">
              <Camera className="h-5 w-5" />
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#71717A]">
              RAW Export Slot
            </span>
          </div>
        )}
      </div>
      <div className="mt-3 px-1">
        <div className="text-sm font-semibold text-[#111111]">{title}</div>
        <div className="mt-0.5 font-mono text-[11px] text-[#71717A]">{meta}</div>
        <div className="mt-1 font-mono text-[10px] text-[#9A9AA0]">{note}</div>
      </div>
    </div>
  );
}

export function AboutClient({ hasPortrait, availablePhotos }: AboutClientProps) {
  return (
    <div className="space-y-12">
      {/* Intro block with cleanly cropped large portrait */}
      <section className="grid grid-cols-1 items-center gap-8 pt-2 md:grid-cols-12">
        <div className="space-y-4 md:col-span-8">
          <div className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#71717A]">
            About · Beyond Code
          </div>
          <h1 className="text-4xl font-bold tracking-[-0.035em] text-[#111111] sm:text-5xl">
            Grounded engineering,{" "}
            <span className="text-[#F26419]">thoughtful craft.</span>
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-[#4B5563]">
            I&apos;m Abhishek Kumar — originally from{" "}
            <span className="font-medium text-[#111111]">{SITE_CONFIG.hometown}</span> and
            currently based in{" "}
            <span className="font-medium text-[#111111]">Greater Noida, Uttar Pradesh</span> while
            completing my B.Tech in Computer Science &amp; Engineering at Galgotias University
            (2023–2027).
          </p>
          <p className="max-w-2xl text-sm leading-relaxed text-[#4B5563]">
            I enjoy working across the entire stack where clarity matters most: crisp React/Next.js
            interfaces that stay responsive on real networks, deterministic C++17 simulation cores
            and packet diagnostics, and resilient hybrid AWS + Linux/Windows automation.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1 font-mono text-[11px] text-[#71717A]">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E9E9E6] bg-white px-3 py-1">
              <MapPin className="h-3 w-3 text-[#F26419]" />
              {SITE_CONFIG.hometown} → Greater Noida
            </span>
            <span className="rounded-full border border-[#E9E9E6] bg-white px-3 py-1">
              {SITE_CONFIG.relocation}
            </span>
          </div>
        </div>

        <div className="flex md:col-span-4 md:justify-end">
          <PortraitBadge hasPortrait={hasPortrait} variant="large" />
        </div>
      </section>

      {/* Astrophotography & Optics */}
      <section aria-label="Astrophotography and optics" className="space-y-5">
        <div className="max-w-2xl">
          <div className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#71717A]">
            Photography · Optics
          </div>
          <h2 className="mt-1 text-2xl font-bold tracking-[-0.03em] text-[#111111]">
            Astrophotography &amp; Night Optics
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
            Outside the terminal, I shoot RAW lunar and low-light frames on a Canon EOS 1300D
            (50mm &amp; 55–250mm telephoto) and grade them in Adobe Lightroom.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {PHOTOGRAPHY_SLOTS.map((slot) => (
            <StudioPhotoFrame
              key={slot.id}
              {...slot}
              available={availablePhotos.includes(slot.image)}
            />
          ))}
        </div>
      </section>

      {/* Compact Creative & Lifestyle Bento */}
      <section aria-label="Creative tools, reading and music" className="grid grid-cols-1 gap-4 md:grid-cols-12">
        {/* Visual design & video */}
        <div className="bento-card p-6 md:col-span-6">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-[#71717A]">
            <Film className="h-4 w-4" />
            <span>Visual Craft</span>
          </div>
          <div className="mt-4 space-y-5">
            {CREATIVE_DISCIPLINES.map((item) => (
              <div key={item.title}>
                <h3 className="text-sm font-semibold text-[#111111]">{item.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-[#4B5563]">{item.detail}</p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {item.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full bg-[#F4F4F2] px-2.5 py-0.5 font-mono text-[10px] text-[#4B5563]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Reading & Music */}
        <div className="flex flex-col gap-4 md:col-span-6">
          <BookshelfCard />
          <div className="bento-card p-6">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#71717A]">
                Music &amp; Focus
              </span>
              <Disc3 className="h-4 w-4 text-[#71717A]" />
            </div>
            <div className="mt-4 space-y-3">
              {MUSIC_FAVORITES.map((track) => (
                <div
                  key={track.title}
                  className="flex items-center justify-between gap-3 border-b border-[#E9E9E6] pb-2.5 last:border-b-0 last:pb-0"
                >
                  <div>
                    <div className="text-sm font-semibold text-[#111111]">{track.title}</div>
                    <div className="text-xs text-[#71717A]">{track.artist}</div>
                  </div>
                  <span className="rounded-full bg-[#F4F4F2] px-2.5 py-0.5 font-mono text-[10px] text-[#4B5563]">
                    {track.tag}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="md:col-span-12">
          <MapCard />
        </div>
      </section>
    </div>
  );
}
