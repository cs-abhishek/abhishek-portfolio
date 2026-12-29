import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { SiteShell } from "@/components/SiteShell";
import { SITE_CONFIG } from "@/data/portfolio";
import { getSiteAssetFlags } from "@/lib/assets";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#F8F8FA",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: "Abhishek Kumar | Software Engineer",
    template: "%s | Abhishek Kumar",
  },
  description:
    "B.Tech CSE senior at Galgotias University shipping React/Next.js products, C++17 simulation engines, hybrid AWS infrastructure, and iterative AI research.",
  keywords: [
    "Abhishek Kumar",
    "Software Engineer",
    "Galgotias University",
    "Full-Stack Developer",
    "Cloud DevOps",
    "Systems C++17",
    "Next.js",
    "NetDiag-Sim",
    "HybridBridge",
    "ARC Prize 2026",
  ],
  authors: [{ name: "Abhishek Kumar", url: SITE_CONFIG.github }],
  openGraph: {
    title: "Abhishek Kumar | Software Engineer",
    description:
      "React/Next.js enterprise products, 512-node C++17 routing simulator, hybrid AWS infrastructure suite, and ARC Prize 2026 research.",
    type: "website",
    locale: "en_US",
    siteName: "Abhishek Kumar",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abhishek Kumar | Software Engineer",
    description:
      "Portfolio of Abhishek Kumar (B.Tech CSE, Galgotias University 2023–2027).",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { hasPortrait, hasResume } = getSiteAssetFlags();

  return (
    <html
      lang="en"
      data-lens="all"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#F8F8FA] text-[#0F172A] antialiased">
        <div className="aurora-light" aria-hidden="true" />
        <div className="aurora-sheen" aria-hidden="true" />
        <SiteShell hasPortrait={hasPortrait} hasResume={hasResume}>
          {children}
        </SiteShell>
      </body>
    </html>
  );
}
