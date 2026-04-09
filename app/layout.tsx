import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { AppHeader } from "@/components/layout/AppHeader";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL 
  ? process.env.NEXT_PUBLIC_SITE_URL 
  : process.env.VERCEL_URL 
    ? `https://${process.env.VERCEL_URL}` 
    : "https://space-x-ten-omega.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "Aerospace Mission Directory",
    template: "%s · Aerospace Mission Directory",
  },
  description:
    "SpaceX launch directory and analytics powered by the public SpaceX API.",
  openGraph: {
    title: "Aerospace Mission Directory",
    description: "Explore the fascinating history of SpaceX launches. Real-time mission directory, analytics, and rocket data powered by the public SpaceX API.",
    url: "/",
    siteName: "Aerospace Mission Directory",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aerospace Mission Directory",
    description: "Explore the fascinating history of SpaceX launches. Real-time mission directory, analytics, and rocket data.",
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
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-linear-to-b from-sky-900 via-sky-950 to-slate-950 font-sans text-slate-100">
        <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden>
          <div className="space-nebula" />
          <div className="space-stars space-stars--near" />
          <div className="space-stars space-stars--far" />
        </div>
        <ThemeProvider>
          <AppHeader />
          <main className="flex-1">{children}</main>
          <footer className="glass-panel mt-8 py-8 text-center text-sm text-slate-300">
            Data from{" "}
            <a
              href="https://github.com/r-spacex/SpaceX-API"
              className="font-medium text-cyan-300 underline-offset-2 hover:text-cyan-200 hover:underline"
              target="_blank"
              rel="noreferrer"
            >
              SpaceX API
            </a>
            . Built with Next.js.
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
