import { HomePageContent } from "@/components/home-page-content";
import {
  getHomeProjects,
  getProjects,
  type PortfolioProject,
} from "@/lib/projects";

export default async function HomePage() {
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
    console.error("Não foi possível carregar os projetos da página inicial.", error);
    projectsError = true;
  }

  return (
    <HomePageContent
      locale="pt"
      projects={projects}
      featuredProjects={featuredProjects}
      projectsError={projectsError}
      projectsWarning={projectsWarning}
    />
  );
}
