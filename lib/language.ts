export type Locale = "pt" | "en";
export type PageKey = "home";

export const messages = {
  pt: {
    common: {
      role: "Desenvolvedor de software · foco em front-end",
      footerRole: "Desenvolvedor de software",
      skipLink: "Pular para o conteúdo",
      switchTo: "Switch to English",
      languageButton: "EN",
      socialProfiles: "Perfis profissionais",
      sectionNavigation: "Navegação por seções",
      home: "Início",
      projects: "Projetos",
      education: "Formação",
      contact: "Contato",
      openMenu: "Abrir menu",
      closeMenu: "Fechar menu",
    },
    home: {
      titleLead: "Desenvolvedor",
      titleAccent: "de software",
      description:
        "Trabalho principalmente com React, Next.js e TypeScript no desenvolvimento de interfaces e aplicações web. Tenho atenção à experiência do usuário, à usabilidade e à qualidade do código, buscando criar soluções funcionais e bem estruturadas.",
      projectsTitle: "Projetos",
      projectLoadError: "Não foi possível carregar os projetos agora.",
      emptyProjects: "Os projetos em destaque serão exibidos aqui.",
      projectsWarning:
        "A lista de projetos do GitHub está incompleta no momento.",
      educationTitle: "Formação",
      degreeTitle: "Análise e Desenvolvimento de Sistemas",
      degreeInstitution: "Descomplica Faculdade Digital",
      degreeStatus: "Java, Spring Boot, SQL, Git e arquitetura de software.",
      frontendTrainingTitle: "Formação em front-end",
      frontendTrainingProvider: "Origamid",
      frontendTrainingDescription:
        "React, JavaScript, CSS, responsividade e UI Design.",
      technologiesTitle: "Conhecimentos",
      technologyGroups: {
        web: "Web",
        games: "Games",
        skills: "Desenvolvimento",
      },
      contactEyebrow: "Vamos conversar",
      nextTitle: "Aberto a oportunidades em desenvolvimento de software",
    },
    projects: {
      filterLabel: "Filtrar projetos",
      filters: {
        all: "Todos",
        website: "Sites",
        game: "Games",
        professional: "Profissionais",
        starred: "Com estrelas",
      },
      searchLabel: "Buscar projetos por nome, descrição ou tecnologia",
      searchPlaceholder: "Buscar projetos...",
      resultSingular: "projeto",
      resultPlural: "projetos",
      empty: "Nenhum projeto encontrado com esses filtros.",
      clearFilters: "Limpar filtros",
    },
    card: {
      categories: {
        professional: "Profissional",
        game: "Game",
        website: "Web",
      },
      technologiesLabel: "Tecnologias",
      sourceCode: "Código",
      liveDemo: "Ver projeto",
      previewAlt: "Captura de tela do projeto",
      stars: (count: number) => `${count} estrelas`,
    },
  },
  en: {
    common: {
      role: "Software developer · front-end focus",
      footerRole: "Software developer",
      skipLink: "Skip to content",
      switchTo: "Mudar para português",
      languageButton: "PT",
      socialProfiles: "Professional profiles",
      sectionNavigation: "Section navigation",
      home: "Home",
      projects: "Projects",
      education: "Education",
      contact: "Contact",
      openMenu: "Open menu",
      closeMenu: "Close menu",
    },
    home: {
      titleLead: "Software",
      titleAccent: "developer",
      description:
        "I primarily use React, Next.js, and TypeScript to develop web interfaces and applications. I pay close attention to user experience, usability, and code quality, aiming to create functional, well-structured solutions.",
      projectsTitle: "Projects",
      projectLoadError: "Projects could not be loaded right now.",
      emptyProjects: "Featured projects will appear here.",
      projectsWarning:
        "The GitHub project list is incomplete right now.",
      educationTitle: "Education",
      degreeTitle: "Systems Analysis and Development",
      degreeInstitution: "Descomplica Faculdade Digital",
      degreeStatus: "Course completed; degree conferral pending.",
      frontendTrainingTitle: "Front-end training",
      frontendTrainingProvider: "Origamid",
      frontendTrainingDescription:
        "React, JavaScript, CSS, responsive design, and UI design.",
      technologiesTitle: "Technical Skills",
      technologyGroups: {
        web: "Web",
        games: "Games",
        skills: "Development"
      },
      contactEyebrow: "Let's connect",
      nextTitle: "Open to software development opportunities",
    },
    projects: {
      filterLabel: "Filter projects",
      filters: {
        all: "All",
        website: "Websites",
        game: "Games",
        professional: "Professional",
        starred: "Starred",
      },
      searchLabel: "Search projects by name, description, or technology",
      searchPlaceholder: "Search projects...",
      resultSingular: "project",
      resultPlural: "projects",
      empty: "No projects match these filters.",
      clearFilters: "Clear filters",
    },
    card: {
      categories: {
        professional: "Professional",
        game: "Game",
        website: "Web",
      },
      technologiesLabel: "Technologies",
      sourceCode: "Code",
      liveDemo: "View project",
      previewAlt: "Project screenshot",
      stars: (count: number) => `${count} stars`,
    },
  },
} as const;

const paths: Record<Locale, Record<PageKey, string>> = {
  pt: {
    home: "/",
  },
  en: {
    home: "/en",
  },
};

const pagesByPath: Record<string, PageKey> = {
  "/": "home",
  "/en": "home",
};

export function localeFromPath(pathname: string | null): Locale {
  return pathname?.startsWith("/en") ? "en" : "pt";
}

export function pathForPage(locale: Locale, page: PageKey): string {
  return paths[locale][page];
}

export function switchLocalePath(
  pathname: string | null,
  targetLocale: Locale,
): string {
  const normalizedPath = pathname?.replace(/\/+$/, "") || "/";
  const page = pagesByPath[normalizedPath] ?? "home";
  return pathForPage(targetLocale, page);
}
