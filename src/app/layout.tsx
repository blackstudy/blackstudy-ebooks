import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans, Source_Serif_4 } from "next/font/google";
import { siteUrl } from "@/lib/site";
import "./globals.css";

// Same three jobs as the main library: Plex Sans for UI and body, Source
// Serif for titles and book text, Plex Mono for real data only (codes, page
// numbers, counts). All self-hosted by next/font, so font-src stays 'self'.
const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const title = "BlackStudy Ebooks: the book you need, open where you left off";
const description =
  "A focused reader for the books your course runs on. EPUB and PDF, progress that follows you, highlights you can search, and study tools grounded in the page.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s · BlackStudy Ebooks",
  },
  description,
  applicationName: "BlackStudy Ebooks",
  authors: [{ name: "BlackStudy", url: "https://github.com/blackstudy" }],
  creator: "BlackStudy",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "BlackStudy Ebooks",
    title,
    description,
    url: "/",
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0d0c",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${plexSans.variable} ${plexMono.variable} ${sourceSerif.variable} antialiased`}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-lime focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:tracking-widest focus:text-ink"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
