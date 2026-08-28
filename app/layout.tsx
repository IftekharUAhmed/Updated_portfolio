import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { siteConfig } from "@/data/portfolio";
import { VideoBackground } from "@/components/VideoBackground";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://ifti-portfolio.vercel.app";
const title = `${siteConfig.name} | ${siteConfig.role}`;
const description =
  "Portfolio of Iftekhar Uddin Ahmed — a Backend/Full-Stack Developer specializing in ASP.NET Core, Entity Framework Core, React, and PostgreSQL, delivering enterprise-grade systems with the AI-DLC methodology.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: `%s | ${siteConfig.name}`,
  },
  description,
  keywords: [
    "Iftekhar Uddin Ahmed",
    "Backend Developer",
    "Full-Stack Developer",
    "ASP.NET Core",
    "React Developer",
    "Entity Framework Core",
    "PostgreSQL",
    "AI-DLC",
    "Software Engineer Bangladesh",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    url: siteUrl,
    title,
    description,
    siteName: siteConfig.name,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#050B14",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  jobTitle: siteConfig.role,
  email: `mailto:${siteConfig.email}`,
  address: siteConfig.location,
  url: siteUrl,
  sameAs: [
    "https://github.com/IftekharUAhmed",
    "https://linkedin.com/in/iftekhar-uddin-ahmed-b75713266/",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <VideoBackground />
        {children}
      </body>
    </html>
  );
}
