import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { personalConfig, siteConfig } from "@/data/config";
import { themeInitScript } from "@/lib/theme";
import { BackgroundGlow } from "@/components/layout/BackgroundGlow";
import "./globals.css";
import "@/components/ui/SpotlightCard.css";
import "@/components/ui/GooeyNav.css";
import "@/components/ui/TrueFocus.css";
import "@/components/ui/GradientASCII.css";

const inter = localFont({ src: "./fonts/inter-latin.woff2", variable: "--font-body", weight: "100 900", preload: false });
const instrumentSerif = localFont({ src: "./fonts/instrument-serif.woff2", variable: "--font-serif", style: "italic", weight: "400", preload: false });
const spaceGrotesk = localFont({ src: "./fonts/space-grotesk.woff2", variable: "--font-display", weight: "300 700" });
const manrope = localFont({ src: "./fonts/manrope.woff2", variable: "--font-sans", weight: "200 800" });
const geistMono = localFont({ src: "./fonts/geist-mono.woff2", variable: "--font-mono", weight: "100 900" });

export const viewport: Viewport = {
  themeColor: "#070707",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  // Base for every relative URL below (canonical, OG image, sitemap).
  metadataBase: new URL(siteConfig.siteUrl),
  title: "Rishabh Jain - Computer Science Engineer � Data Science",
  description:
    "Portfolio of Rishabh Jain - B.Tech CSE (Data Science) at VIT Vellore. Building and deploying AI applications, developer tools, and data-driven systems.",
  keywords: [
    "Rishabh Jain",
    "Computer Science",
    "Data Science",
    "Machine Learning",
    "Generative AI",
    "VIT Vellore",
    "PCPilot",
    "EvalAI",
    "Next.js Portfolio",
  ],
  authors: [{ name: "Rishabh Jain" }],
  creator: "Rishabh Jain",
  robots: { index: true, follow: true },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.siteUrl,
    siteName: "Rishabh Jain Portfolio",
    title: "Rishabh Jain - Computer Science Engineer � Data Science",
    description:
      "B.Tech CSE (Data Science) portfolio of Rishabh Jain - AI applications, developer tools, and data-driven systems.",
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: "Rishabh Jain - Computer Science Engineer � Data Science",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rishabh Jain - Computer Science Engineer � Data Science",
    description:
      "B.Tech CSE (Data Science) portfolio of Rishabh Jain - AI applications, developer tools, and data systems.",
    images: [siteConfig.ogImage],
  },
  /*
   * No `icons` entry on purpose: app/favicon.ico exists, and the App Router
   * file convention serves it at /favicon.ico with its own <link> tag, so an
   * explicit icons key would only duplicate it.
   */
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    /*
     * No `scroll-smooth` here: Lenis already owns scroll easing, and a CSS
     * scroll-behavior on the document makes the two compete for the same
     * gesture. It also fights browser/OS reduced-motion preferences.
     */
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${instrumentSerif.variable} ${spaceGrotesk.variable} ${manrope.variable} ${geistMono.variable}`}
    >
      <head>
        <script id="portfolio-theme" dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] font-sans antialiased selection:bg-[var(--accent-primary-muted)] selection:text-[var(--text-primary)] transition-colors duration-700 ease-in-out">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 z-50 px-4 py-2 bg-[var(--accent-primary)] text-[var(--bg-primary)] font-semibold rounded-md">
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "Person",
                "@id": `${siteConfig.siteUrl}#person`,
                name: siteConfig.name,
                url: siteConfig.siteUrl,
                image: new URL(personalConfig.avatarUrl, siteConfig.siteUrl).toString(),
                jobTitle: siteConfig.role,
                description: personalConfig.shortBio,
                email: siteConfig.email,
                telephone: siteConfig.phone,
                affiliation: {
                  "@type": "CollegeOrUniversity",
                  name: "Vellore Institute of Technology",
                  alternateName: "VIT Vellore",
                },
                address: {
                  "@type": "PostalAddress",
                  addressLocality: "Vellore",
                  addressRegion: "Tamil Nadu",
                  addressCountry: "IN",
                },
                sameAs: [siteConfig.github, siteConfig.linkedin],
                knowsAbout: [
                  "Data Science",
                  "Generative AI",
                  "Machine Learning",
                  "Developer Tools",
                ],
              },
              {
                "@context": "https://schema.org",
                "@type": "EducationalOrganization",
                "@id": `${siteConfig.siteUrl}#education`,
                name: "Vellore Institute of Technology",
                alternateName: "VIT Vellore",
                url: "https://vit.ac.in",
                address: {
                  "@type": "PostalAddress",
                  addressLocality: "Vellore",
                  addressRegion: "Tamil Nadu",
                  addressCountry: "IN",
                },
              },
            ]).replace(/</g, "\\u003c"),
          }}
        />
        <BackgroundGlow />
        {children}
      </body>
    </html>
  );
}
