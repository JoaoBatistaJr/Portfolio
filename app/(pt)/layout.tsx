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
    default: "João Batista Júnior | Desenvolvedor de software",
    template: "%s | João Batista Júnior",
  },
  description:
    "Portfólio de João Batista Júnior, desenvolvedor de software com foco em front-end e projetos em React, Next.js e TypeScript.",
  authors: [{ name: "João Batista Júnior", url: siteUrl }],
  creator: "João Batista Júnior",
  publisher: "João Batista Júnior",
  icons: {
    icon: "/img/favicon.ico",
  },
  keywords: [
    "João Batista Júnior",
    "desenvolvedor de software",
    "desenvolvedor front-end",
    "Next.js",
    "React",
    "TypeScript",
    "desenvolvimento web",
    "design de interfaces",
    "portfólio",
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "João Batista Júnior",
    title: "João Batista Júnior | Desenvolvedor de software",
    description:
      "Desenvolvedor de software com foco em front-end, React, Next.js e TypeScript. Projetos próprios e trabalho profissional.",
    images: ["/assets/preview.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: "João Batista Júnior | Desenvolvedor de software",
    description:
      "Desenvolvedor de software com foco em front-end, React, Next.js e TypeScript.",
    images: ["/assets/preview.webp"],
  },
  alternates: {
    canonical: "/",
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

export default function PortugueseRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${openMonoNerd.variable} ${inter.variable}`}>
        <SkipLink />
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
