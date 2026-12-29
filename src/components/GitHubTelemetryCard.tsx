"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, GitBranch, Radio, Users } from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import { SITE_CONFIG } from "@/data/portfolio";
import { SpotlightCard } from "./SpotlightCard";

interface GitHubStats {
  public_repos: number;
  followers: number;
  following: number;
  source: "live" | "cached";
}

const FALLBACK_STATS: GitHubStats = {
  public_repos: 49,
  followers: 3,
  following: 3,
  source: "cached",
};

export function GitHubTelemetryCard() {
  const [stats, setStats] = useState<GitHubStats>(FALLBACK_STATS);

  useEffect(() => {
    let active = true;
    fetch(`https://api.github.com/users/${SITE_CONFIG.githubUsername}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data || typeof data.public_repos !== "number") return;
        setStats({
          public_repos: data.public_repos,
          followers: typeof data.followers === "number" ? data.followers : FALLBACK_STATS.followers,
          following: typeof data.following === "number" ? data.following : FALLBACK_STATS.following,
          source: "live",
        });
      })
      .catch(() => {
        // Silent graceful fallback
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <SpotlightCard accent="emerald" className="p-5 sm:col-span-2 lg:col-span-2">
      <div className="flex h-full flex-col justify-between gap-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-[#F1F5F9]">
              <GithubIcon className="h-4 w-4" />
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400">
                GitHub Telemetry
              </div>
              <div className="text-sm font-semibold text-[#F1F5F9]">
                @{SITE_CONFIG.githubUsername}
              </div>
            </div>
          </div>

          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] ${
              stats.source === "live"
                ? "border-emerald-400/35 bg-emerald-500/12 text-emerald-300"
                : "border-white/10 bg-white/[0.04] text-slate-400"
            }`}
          >
            <Radio className="h-3 w-3" />
            {stats.source === "live" ? "LIVE API" : "SNAPSHOT"}
          </span>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5">
            <div className="flex items-center gap-1.5 font-mono text-[10px] text-slate-400">
              <GitBranch className="h-3 w-3 text-cyan-300" />
              Repos
            </div>
            <div className="mt-1 font-display text-xl font-bold text-[#F1F5F9] tabular-nums">
              {stats.public_repos}
            </div>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5">
            <div className="flex items-center gap-1.5 font-mono text-[10px] text-slate-400">
              <Users className="h-3 w-3 text-indigo-300" />
              Followers
            </div>
            <div className="mt-1 font-display text-xl font-bold text-[#F1F5F9] tabular-nums">
              {stats.followers}
            </div>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5">
            <div className="font-mono text-[10px] text-slate-400">Status</div>
            <div className="mt-1 font-mono text-xs font-semibold text-emerald-300">
              Active
            </div>
          </div>
        </div>

        <a
          href={SITE_CONFIG.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-fit items-center gap-1.5 font-mono text-xs text-cyan-300 transition-colors hover:text-cyan-200"
        >
          Inspect public repositories
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </SpotlightCard>
  );
}
