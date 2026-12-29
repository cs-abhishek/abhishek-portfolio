import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { SITE_CONFIG } from "@/data/portfolio";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#04050A",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: "Abhishek Kumar — Software, Systems & Cloud Engineer",
    template: "%s | Abhishek Kumar",
  },
  description:
    "Portfolio of Abhishek Kumar (B.Tech CSE, Galgotias University 2023–2027). Building resilient C++17 engines, hybrid AWS infrastructure, enterprise Next.js applications, and iterative AI research.",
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
    title: "Abhishek Kumar — Software, Systems & Cloud Engineer",
    description:
      "512-Node C++17 routing simulator, AWS hybrid infrastructure suite, enterprise Next.js platforms, and ARC Prize 2026 research.",
    type: "website",
    locale: "en_US",
    siteName: "Abhishek Kumar Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abhishek Kumar — Software, Systems & Cloud Engineer",
    description:
      "Full-Stack, Systems/C++, Hybrid Cloud & AI Research portfolio of Abhishek Kumar (B.Tech CSE 2023–2027).",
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
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#04050A] text-[#F1F5F9] antialiased">
        <div className="bg-aurora" aria-hidden="true" />
        <div className="bg-grid-overlay" aria-hidden="true" />
        <div className="bg-grain" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
