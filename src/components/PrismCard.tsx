"use client";

import { useCallback, type MouseEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface PrismCardProps {
  children: ReactNode;
  className?: string;
  tint?: string;
  tilt?: boolean;
}

export function PrismCard({
  children,
  className,
  tint,
  tilt = false,
}: PrismCardProps) {
  const handleMove = useCallback(
    (e: MouseEvent<HTMLDivElement>) => {
      const el = e.currentTarget;
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      el.style.setProperty("--mouse-x", `${x}px`);
      el.style.setProperty("--mouse-y", `${y}px`);

      if (tilt && rect.width > 0 && rect.height > 0) {
        const rx = ((y / rect.height) - 0.5) * -5.5;
        const ry = ((x / rect.width) - 0.5) * 5.5;
        el.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-2px)`;
      }
    },
    [tilt]
  );

  const handleLeave = useCallback(
    (e: MouseEvent<HTMLDivElement>) => {
      if (tilt) {
        e.currentTarget.style.transform = "";
      }
    },
    [tilt]
  );

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={
        tint
          ? ({ "--prism-tint": tint } as React.CSSProperties)
          : undefined
      }
      className={cn("prism-card", className)}
    >
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
