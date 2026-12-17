import type { Metadata } from "next";
import { HomePageContent } from "@/components/home-page-content";
import {
  getHomeProjects,
  getProjects,
  type PortfolioProject,
} from "@/lib/projects";

export const metadata: Metadata = {
  title: "Software Developer | Front-end Focus",
  description:
    "Portfolio of João Batista Júnior, a software developer focused on front-end with React, Next.js, and TypeScript. Professional work and personal projects.",
  alternates: {
    canonical: "/en",
    languages: {
      "pt-BR": "/",
      en: "/en",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "João Batista Júnior",
    title: "João Batista Júnior | Software Developer",
    description:
      "Software developer focused on front-end, React, Next.js, and TypeScript. Professional work and personal projects.",
    url: "/en",
    images: ["/assets/preview.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: "João Batista Júnior | Software Developer",
    description:
      "Software developer focused on front-end, React, Next.js, and TypeScript.",
    images: ["/assets/preview.webp"],
  },
};

export default async function EnglishHomePage() {
  let projects: PortfolioProject[] = [];
  let featuredProjects: PortfolioProject[] = [];
  let projectsWarning: string | undefined;
  let projectsError = false;

  try {
    const catalog = await getProjects();
    projects = catalog.projects;
    featuredProjects = getHomeProjects(catalog.projects);
    projectsWarning = catalog.warning;
  } catch (error) {
    console.error("Could not load the homepage projects.", error);
    projectsError = true;
  }

  return (
    <HomePageContent
      locale="en"
      projects={projects}
      featuredProjects={featuredProjects}
      projectsError={projectsError}
      projectsWarning={projectsWarning}
    />
  );
}
