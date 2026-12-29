import type { Metadata } from "next";
import { Suspense } from "react";
import { WorkClient } from "@/components/WorkClient";

export const metadata: Metadata = {
  title: "Selected Work",
  description:
    "Full engineering archive of Abhishek Kumar: NetDiag-Sim, HybridBridge, Vrikshup, AlgoViz Studio, ARC Prize 2026 Capstone, Global News Pulse, Moonfo, and Railway Traffic Control.",
};

export default function WorkPage() {
  return (
    <Suspense
      fallback={
        <div className="py-24 text-center font-mono text-xs text-[#71717A]">
          Loading archive…
        </div>
      }
    >
      <WorkClient />
    </Suspense>
  );
}
