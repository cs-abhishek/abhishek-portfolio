"use client";

import { useState } from "react";
import { SITE_CONFIG } from "@/data/portfolio";
import { cn } from "@/lib/utils";

interface PortraitAvatarProps {
  size?: "sm" | "md" | "lg";
  className?: string;
  hasPortrait?: boolean;
}

const SIZE_CLASSES = {
  sm: "h-12 w-12",
  md: "h-20 w-20",
  lg: "h-28 w-28 sm:h-32 sm:w-32",
};

export function PortraitAvatar({
  size = "md",
  className,
  hasPortrait = false,
}: PortraitAvatarProps) {
  const [failed, setFailed] = useState(false);
  const showImage = hasPortrait && !failed;

  return (
    <div
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center rounded-full p-[3px]",
        SIZE_CLASSES[size],
        className
      )}
    >
      {/* Rotating holographic ring */}
      <div
        aria-hidden="true"
        className="holo-ring absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,#38BDF8,#818CF8,#34D399,rgba(255,255,255,0.08),#38BDF8)] opacity-85"
      />
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full border border-white/15 bg-[#080B14] shadow-[inset_0_1px_14px_rgba(56,189,248,0.18)]">
        {showImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={SITE_CONFIG.portraitPath}
            alt="Abhishek Kumar portrait"
            className="h-full w-full object-cover"
            onError={() => setFailed(true)}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_30%_25%,rgba(56,189,248,0.22),rgba(129,140,248,0.16)_48%,#080B14_92%)]">
            <span className="font-display text-xl font-bold tracking-tight text-[#F1F5F9] sm:text-2xl">
              AK
            </span>
            {size === "lg" && (
              <span className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.22em] text-cyan-300/80">
                CSE &apos;27
              </span>
            )}
          </div>
        )}
      </div>
      {/* Subtle live status beacon */}
      <span
        aria-hidden="true"
        className="absolute bottom-1 right-1 h-3 w-3 rounded-full border-2 border-[#04050A] bg-[#34D399] shadow-[0_0_10px_#34D399]"
      />
    </div>
  );
}
