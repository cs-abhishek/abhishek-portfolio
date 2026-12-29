import fs from "node:fs";
import path from "node:path";
import { Suspense } from "react";
import { PortfolioApp } from "@/components/PortfolioApp";
import { PHOTOGRAPHY_SLOTS, SITE_CONFIG } from "@/data/portfolio";

function PortfolioLoading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#04050A]">
      <div className="flex flex-col items-center gap-3">
        <div className="h-10 w-10 animate-pulse rounded-full border border-cyan-400/40 bg-cyan-500/15 shadow-[0_0_24px_rgba(56,189,248,0.28)]" />
        <span className="font-mono text-xs tracking-[0.2em] text-slate-400">
          INITIALIZING AK // DEV
        </span>
      </div>
    </div>
  );
}

function publicAssetExists(webPath: string): boolean {
  const fullPath = path.join(process.cwd(), "public", webPath.replace(/^\//, ""));
  return fs.existsSync(fullPath);
}

export default function HomePage() {
  const hasPortrait = publicAssetExists(SITE_CONFIG.portraitPath);
  const hasResume = publicAssetExists(SITE_CONFIG.resumePath);
  const availablePhotos = PHOTOGRAPHY_SLOTS.map((s) => s.image).filter(publicAssetExists);

  return (
    <Suspense fallback={<PortfolioLoading />}>
      <PortfolioApp
        hasPortrait={hasPortrait}
        hasResume={hasResume}
        availablePhotos={availablePhotos}
      />
    </Suspense>
  );
}
