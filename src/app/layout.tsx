import type { Metadata } from "next";
import { Fraunces, Nunito } from "next/font/google";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

const display = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["SOFT", "WONK", "opsz"],
});

const body = Nunito({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: {
    default: "The Bond Between — Adoption UI Demo",
    template: "%s · Bond Between Demo",
  },
  description:
    "A pitch demo: custom adoption browsing powered by Shelterluv, designed to live inside Wix — no second iframe required.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} h-full`}>
      <body className="flex min-h-full flex-col bg-foam text-ink antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-full focus:bg-mint focus:px-4 focus:py-2 focus:text-teal"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <footer className="border-t border-teal/10 px-4 py-6 text-center text-sm text-ink-soft">
          Unofficial demo · Live animal data via Shelterluv · Built with love for
          The Bond Between
        </footer>
      </body>
    </html>
  );
}
