import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Bitredict — Outcome Trading Infrastructure",
  description:
    "Creator-funded liquidity protocol for onchain prediction markets. Trade outcomes with AMM depth, oracle settlement, and Solana speed.",
  openGraph: {
    title: "Bitredict — Outcome Trading Infrastructure",
    description:
      "Trade outcomes in decentralized, creator-backed liquidity pools. Oracle-verified, non-custodial, Solana-native.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bitredict",
    description: "Outcome trading infrastructure on Solana.",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="noise min-h-full overflow-x-hidden bg-black font-sans text-[#E8E8ED] tracking-[-0.01em] antialiased">
        {children}
      </body>
    </html>
  );
}
