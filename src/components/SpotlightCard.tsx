"use client";

import { useCallback, type ReactNode, type MouseEvent } from "react";
import { cn } from "@/lib/utils";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  accent?: "cyan" | "indigo" | "emerald";
  onClick?: () => void;
  role?: string;
  tabIndex?: number;
  ariaLabel?: string;
}

const ACCENT_MAP = {
  cyan: {
    glow: "rgba(56, 189, 248, 0.13)",
    border: "rgba(56, 189, 248, 0.58)",
  },
  indigo: {
    glow: "rgba(129, 140, 248, 0.15)",
    border: "rgba(167, 139, 250, 0.58)",
  },
  emerald: {
    glow: "rgba(52, 211, 153, 0.13)",
    border: "rgba(52, 211, 153, 0.56)",
  },
};

export function SpotlightCard({
  children,
  className,
  accent = "cyan",
  onClick,
  role,
  tabIndex,
  ariaLabel,
}: SpotlightCardProps) {
  const handleMouseMove = useCallback((e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  }, []);

  const colors = ACCENT_MAP[accent];

  return (
    <div
      onMouseMove={handleMouseMove}
      onClick={onClick}
      role={role}
      tabIndex={tabIndex}
      aria-label={ariaLabel}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      style={
        {
          "--spotlight-color": colors.glow,
          "--spotlight-border": colors.border,
        } as React.CSSProperties
      }
      className={cn("spotlight-card rounded-2xl", className)}
    >
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
