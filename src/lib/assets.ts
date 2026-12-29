import fs from "node:fs";
import path from "node:path";
import { PHOTOGRAPHY_SLOTS, SITE_CONFIG } from "@/data/portfolio";

export function publicAssetExists(webPath: string): boolean {
  const fullPath = path.join(process.cwd(), "public", webPath.replace(/^\//, ""));
  return fs.existsSync(fullPath);
}

export function getSiteAssetFlags() {
  const hasPortrait = publicAssetExists(SITE_CONFIG.portraitPath);
  const hasResume = publicAssetExists(SITE_CONFIG.resumePath);
  const availablePhotos = PHOTOGRAPHY_SLOTS.map((s) => s.image).filter(publicAssetExists);
  return { hasPortrait, hasResume, availablePhotos };
}
