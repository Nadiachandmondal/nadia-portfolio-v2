
import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

/* ========================================
   WEBSITE INFORMATION
======================================== */

const siteName = "NADIA.DEV";

const siteTitle =
  "Nadia Chand Mondal | Software Developer";

const siteDescription =
  "Explore the portfolio of Nadia Chand Mondal, an MCA student and aspiring software developer skilled in React, Next.js, JavaScript, TypeScript, Node.js, and modern web development.";

// Local development URL.
// Replace with the actual Vercel URL through
// NEXT_PUBLIC_SITE_URL after deployment.

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "http://localhost:3000";

/* ========================================
   SEO METADATA
======================================== */

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: siteTitle,
    template: `%s | ${siteName}`,
  },

  description: siteDescription,

  applicationName: siteName,

  keywords: [
    "Nadia Chand Mondal",
    "NADIA.DEV",
    "Software Developer",
    "Frontend Developer",
    "React Developer",
    "Next.js Developer",
    "JavaScript",
    "TypeScript",
    "Node.js",
    "Web Development",
    "Portfolio",
    "MCA Student",
  ],

  authors: [
    {
      name: "Nadia Chand Mondal",
    },
  ],

  creator: "Nadia Chand Mondal",

  publisher: "Nadia Chand Mondal",

  /* ========================================
     CANONICAL URL
  ======================================== */

  alternates: {
    canonical: "/",
  },

  /* ========================================
     SEARCH ENGINE ROBOTS
  ======================================== */

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  /* ========================================
     OPEN GRAPH - SOCIAL PREVIEW
  ======================================== */

  openGraph: {
    type: "website",
    locale: "en_IN",

    siteName: siteName,

    title: siteTitle,

    description:
      "Explore the portfolio of Nadia Chand Mondal, an MCA student and aspiring software developer skilled in modern web development.",

    url: "/",

    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Nadia Chand Mondal - Software Developer Portfolio",
      },
    ],
  },

  /* ========================================
     TWITTER / X PREVIEW
  ======================================== */

  twitter: {
    card: "summary_large_image",

    title: siteTitle,

    description:
      "Building modern, interactive and meaningful digital experiences.",

    images: ["/og-image.png"],
  },

  /* ========================================
     FAVICON
  ======================================== */

  icons: {
    icon: "/favicon.ico",
  },

  category: "technology",
};

/* ========================================
   VIEWPORT
======================================== */

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#08090d",
};

/* ========================================
   ROOT LAYOUT
======================================== */

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
