import type { Metadata } from "next";
import { AboutClient } from "@/components/AboutClient";
import { getSiteAssetFlags } from "@/lib/assets";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Abhishek Kumar, originally from Bettiah, Bihar and based in Greater Noida. Software engineering, Canon EOS 1300D astrophotography, design, reading, and music.",
};

export default function AboutPage() {
  const { hasPortrait, availablePhotos } = getSiteAssetFlags();
  return <AboutClient hasPortrait={hasPortrait} availablePhotos={availablePhotos} />;
}
