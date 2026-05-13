import type { Metadata } from "next";
import { DM_Sans, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import PageWrapper from "@/components/marketing/PageWrapper";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://pulseassist.ai"),
  title: {
    default: "PulseAssist — Autonomous AI Assistant",
    template: "%s | PulseAssist",
  },
  description:
    "An autonomous AI assistant that develops its own personality, controls your computer, makes phone calls, and evolves to serve you.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/icons/icon-192x192.png", type: "image/png", sizes: "192x192" },
      { url: "/icons/icon-512x512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
  },
  openGraph: {
    siteName: "PulseAssist",
    type: "website",
    locale: "en_US",
    images: ["/Logo.png"],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/Logo.png"],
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
      className={`${dmSans.variable} ${jetbrainsMono.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <head>
        <meta name="theme-color" content="#070a10" />
      </head>
      <body className="min-h-full flex flex-col bg-[var(--bg-deep)] text-[var(--text-primary)] font-[var(--font-dm-sans)]">
        <PageWrapper>{children}</PageWrapper>
      </body>
    </html>
  );
}
