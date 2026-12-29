"use client";

import { useState } from "react";
import { SITE_CONFIG } from "@/data/portfolio";
import { cn } from "@/lib/utils";

interface PortraitBadgeProps {
  hasPortrait: boolean;
  variant?: "inline" | "card" | "large";
  className?: string;
}

export function PortraitBadge({
  hasPortrait,
  variant = "inline",
  className,
}: PortraitBadgeProps) {
  const [failed, setFailed] = useState(false);
  const showImage = hasPortrait && !failed;

  if (variant === "inline") {
    return (
      <span
        className={cn(
          "relative mx-1.5 inline-flex h-[0.95em] w-[0.95em] translate-y-[-0.04em] shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#E5E5E0] bg-[#FFFFFF] align-middle shadow-[0_2px_10px_rgba(17,17,17,0.08)] sm:mx-2",
          className
        )}
      >
        {showImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={SITE_CONFIG.portraitPath}
            alt="Abhishek Kumar"
            className="h-full w-full scale-[1.06] object-cover object-center"
            onError={() => setFailed(true)}
          />
        ) : (
          <span className="flex h-full w-full items-center justify-center bg-[#111111] text-[0.38em] font-bold tracking-tight text-white">
            AK
          </span>
        )}
      </span>
    );
  }

  return (
    <div
      className={cn(
        "relative flex items-center justify-center overflow-hidden rounded-[22px] border border-[#E9E9E6] bg-[#F0F0ED] shadow-[0_1px_2px_rgba(17,17,17,0.04)]",
        variant === "large" ? "h-44 w-44 sm:h-52 sm:w-52" : "h-24 w-24",
        className
      )}
    >
      {showImage ? (
        <div className="relative h-[86%] w-[86%] overflow-hidden rounded-full border border-white bg-white shadow-[0_6px_18px_rgba(17,17,17,0.08)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={SITE_CONFIG.portraitPath}
            alt="Abhishek Kumar portrait"
            className="h-full w-full scale-[1.04] object-cover object-center"
            onError={() => setFailed(true)}
          />
        </div>
      ) : (
        <div className="flex h-[82%] w-[82%] items-center justify-center rounded-full bg-[#111111] text-3xl font-bold tracking-tight text-white">
          AK
        </div>
      )}
    </div>
  );
}
