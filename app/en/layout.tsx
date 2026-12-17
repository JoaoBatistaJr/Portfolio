import type { Metadata, Viewport } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SkipLink } from "@/components/skip-link";
import { inter, openMonoNerd } from "@/lib/fonts";
import { siteUrl } from "@/lib/site";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "João Batista Júnior | Software Developer",
    template: "%s | João Batista Júnior",
  },
  description:
    "Portfolio of João Batista Júnior, a software developer focused on front-end with React, Next.js, and TypeScript.",
  authors: [{ name: "João Batista Júnior", url: siteUrl }],
  creator: "João Batista Júnior",
  publisher: "João Batista Júnior",
  icons: {
    icon: "/img/favicon.ico",
  },
  keywords: [
    "João Batista Júnior",
    "software developer",
    "front-end developer",
    "Next.js",
    "React",
    "TypeScript",
    "web development",
    "portfolio",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "João Batista Júnior",
    title: "João Batista Júnior | Software Developer",
    description:
      "Software developer focused on front-end with React, Next.js, and TypeScript.",
    images: ["/assets/preview.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: "João Batista Júnior | Software Developer",
    description:
      "Software developer focused on front-end with React, Next.js, and TypeScript.",
    images: ["/assets/preview.webp"],
  },
  alternates: {
    canonical: "/en",
    languages: {
      "pt-BR": "/",
      en: "/en",
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#080808",
  width: "device-width",
  initialScale: 1,
};

export default function EnglishRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${openMonoNerd.variable} ${inter.variable}`}>
        <SkipLink />
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
