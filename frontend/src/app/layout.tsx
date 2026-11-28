import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "AgentSentinel | Security Infrastructure for Autonomous AI Agents",
  description:
    "Deterministic security gateway for autonomous AI agents. Real-time guardrails, tool sandboxing, and cryptographic audit provenance.",
  icons: {
    icon: "/sentinel-shield-placeholder.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased selection:bg-[#D97757] selection:text-[#FAF7F2]`}
    >
      <body className="min-h-full flex flex-col bg-[#FAF7F2] text-[#252422]">
        {children}
      </body>
    </html>
  );
}
