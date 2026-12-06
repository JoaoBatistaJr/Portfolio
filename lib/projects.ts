const projectsApiUrl =
  process.env.PROJECTS_API_URL ?? "https://projetos-portfolio.vercel.app/api/repos";
const githubReposApiUrl =
  "https://api.github.com/users/JoaoBatistaJr/repos?per_page=100&type=owner";
const githubRepoApiUrl = "https://api.github.com/repos";
const githubPageSize = 30;

export type ProjectCategory = "website" | "game" | "professional";

export interface GitHubProject {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  stargazers_count: number;
  language: string | null;
  topics: string[];
  updated_at: string;
  fork: boolean;
  archived: boolean;
}

export interface PortfolioProject extends GitHubProject {
  categories: ProjectCategory[];
  displayName: string;
  displayNameEn: string;
  featured: boolean;
  summary: string;
  summaryEn: string;
  technologies: string[];
  priority: number;
  previewImage?: string;
  status?: string;
  statusEn?: string;
}

export interface ProjectCatalog {
  projects: PortfolioProject[];
  warning?: string;
}

interface ProjectCuration {
  displayName: string;
  displayNameEn: string;
  summary: string;
  summaryEn: string;
  categories: ProjectCategory[];
  technologies: string[];
  priority: number;
  featured?: boolean;
  previewImage?: string;
  status?: string;
  statusEn?: string;
}

const curatedProjects: Record<string, ProjectCuration> = {
  "apae-sao-rafael": {
    displayName: "APAE São Rafael",
    displayNameEn: "APAE São Rafael",
    summary:
      "Site institucional com informações sobre serviços, apoio, notícias, depoimentos e parceiros. Desenvolvido com Next.js e integrações de conteúdo e pagamento.",
    summaryEn:
      "Institutional website covering services, support, news, testimonials, and partners. Built with Next.js and content and payment integrations.",
    categories: ["professional", "website"],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    priority: 1,
    featured: true,
  },
  "portfolio": {
    displayName: "Portfólio pessoal",
    displayNameEn: "Personal Portfolio",
    summary:
      "Portfólio desenvolvido com Next.js, TypeScript e Tailwind CSS, com apresentação de projetos selecionados e dados atualizados a partir do GitHub.",
    summaryEn:
      "Portfolio built with Next.js, TypeScript, and Tailwind CSS, featuring selected project highlights and data refreshed from GitHub.",
    categories: ["website"],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    priority: 2,
    featured: true,
  },
  "apoia-dev": {
    displayName: "ApoiaDev",
    displayNameEn: "ApoiaDev",
    summary:
      "Protótipo de plataforma para criadores receberem apoio do público, com autenticação via GitHub, área de painel e persistência de dados com Prisma.",
    summaryEn:
      "Platform prototype for creators to receive audience support, with GitHub authentication, a dashboard, and data persistence with Prisma.",
    categories: ["website"],
    technologies: ["Next.js", "TypeScript", "Prisma"],
    priority: 3,
    featured: true,
    status: "Protótipo",
    statusEn: "Prototype",
  },
  "projetos-portfolio": {
    displayName: "API Projetos-Portfolio",
    displayNameEn: "Projects Portfolio API",
    summary:
      "API em Next.js que consulta repositórios públicos do GitHub e mantém os dados em cache para apresentar projetos selecionados no portfólio.",
    summaryEn:
      "Next.js API that fetches public GitHub repositories and caches the data used to present selected projects in the portfolio.",
    categories: ["website"],
    technologies: ["Next.js", "GitHub REST API", "Cache"],
    priority: 4,
  },
  "projeto-dogs-origamid": {
    displayName: "Dogs",
    displayNameEn: "Dogs",
    summary:
      "Aplicação React desenvolvida como projeto final do curso React Completo, da Origamid.",
    summaryEn:
      "React application built as the final project for Origamid's React Completo course.",
    categories: ["website"],
    technologies: ["React", "JavaScript", "CSS"],
    priority: 5,
    previewImage: "/img/Dogs.webp",
  },
  "threads-of-mana": {
    displayName: "Threads of Mana",
    displayNameEn: "Threads of Mana",
    summary:
      "Jogo em Godot com servidor dedicado, launcher com atualização automática e bots para testes de carga.",
    summaryEn:
      "Godot game with a dedicated server, an auto-updating launcher, and bots for load testing.",
    categories: ["game"],
    technologies: ["Godot", "GDScript"],
    priority: 6,
    status: "Em desenvolvimento",
    statusEn: "In development",
  },
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function parseProject(value: unknown): GitHubProject {
  if (
    !isRecord(value) ||
    typeof value.id !== "number" ||
    typeof value.name !== "string" ||
    typeof value.full_name !== "string" ||
    typeof value.html_url !== "string" ||
    typeof value.stargazers_count !== "number" ||
    typeof value.updated_at !== "string" ||
    typeof value.fork !== "boolean" ||
    typeof value.archived !== "boolean"
  ) {
    throw new Error("A API retornou um repositório com formato inesperado.");
  }

  const topics = Array.isArray(value.topics)
    ? value.topics.filter((topic): topic is string => typeof topic === "string")
    : [];

  return {
    id: value.id,
    name: value.name,
    full_name: value.full_name,
    description: typeof value.description === "string" ? value.description : null,
    html_url: value.html_url,
    homepage: typeof value.homepage === "string" ? value.homepage : null,
    stargazers_count: value.stargazers_count,
    language: typeof value.language === "string" ? value.language : null,
    topics,
    updated_at: value.updated_at,
    fork: value.fork,
    archived: value.archived,
  };
}

function getReadmeImageSources(markdown: string): string[] {
  const imagePattern =
    /!\[[^\]]*]\(\s*(?:<([^>]+)>|([^\s)]+))[^)]*\)|<img\b[^>]*\bsrc=["']([^"']+)["'][^>]*>/gi;

  return [...markdown.matchAll(imagePattern)]
    .map((match) => match[1] ?? match[2] ?? match[3])
    .filter((source): source is string => Boolean(source));
}

function resolveReadmeImageUrl(
  source: string,
  downloadUrl: string,
  readmePath: string,
  fullName: string,
): string | undefined {
  const readmeUrl = new URL(downloadUrl);
  const [owner, repository] = fullName.split("/");
  const readmeParts = readmeUrl.pathname.split("/").filter(Boolean);
  const encodedReadmePath = readmePath
    .split("/")
    .map((part) => encodeURIComponent(part))
    .join("/");

  if (
    readmeUrl.protocol !== "https:" ||
    readmeUrl.hostname !== "raw.githubusercontent.com" ||
    readmeParts[0]?.toLowerCase() !== owner?.toLowerCase() ||
    readmeParts[1]?.toLowerCase() !== repository?.toLowerCase() ||
    !readmeUrl.pathname.endsWith(`/${encodedReadmePath}`)
  ) {
    throw new Error("O GitHub retornou um endereço inesperado para o README.");
  }

  const repositoryRoot = new URL(
    readmeUrl.pathname.slice(0, -encodedReadmePath.length),
    readmeUrl.origin,
  );
  const isRepositoryRootPath =
    source.startsWith("/") && !source.startsWith("//");
  const normalizedSource = isRepositoryRootPath ? source.slice(1) : source;
  const imageBase = isRepositoryRootPath
    ? repositoryRoot
    : new URL(".", readmeUrl);
  if (!URL.canParse(normalizedSource, imageBase)) {
    return undefined;
  }
  const imageUrl = new URL(normalizedSource, imageBase);

  if (imageUrl.protocol !== "https:") {
    return undefined;
  }

  if (imageUrl.hostname === "raw.githubusercontent.com") {
    return imageUrl.pathname.startsWith(repositoryRoot.pathname)
      ? imageUrl.href
      : undefined;
  }

  if (imageUrl.hostname === "github.com") {
    if (imageUrl.pathname.startsWith("/user-attachments/assets/")) {
      return imageUrl.href;
    }

    const blobPath = imageUrl.pathname.match(
      /^\/([^/]+)\/([^/]+)\/blob\/(.+)$/,
    );
    if (
      blobPath &&
      blobPath[1].toLowerCase() === owner?.toLowerCase() &&
      blobPath[2].toLowerCase() === repository?.toLowerCase()
    ) {
      const rawImageUrl = new URL(
        `https://raw.githubusercontent.com/${blobPath[1]}/${blobPath[2]}/${blobPath[3]}`,
      );
      rawImageUrl.search = imageUrl.search;
      return rawImageUrl.href;
    }
  }

  return imageUrl.hostname === "user-images.githubusercontent.com"
    ? imageUrl.href
    : undefined;
}

async function getReadmePreviewImage(
  project: PortfolioProject,
): Promise<string | undefined> {
  const [owner, repository] = project.full_name.split("/");
  if (
    owner?.toLowerCase() !== "joaobatistajr" ||
    !repository ||
    !/^[\w.-]+$/.test(repository)
  ) {
    return undefined;
  }

  const response = await fetch(
    `${githubRepoApiUrl}/${encodeURIComponent(owner)}/${encodeURIComponent(repository)}/readme`,
    {
      headers: {
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
      },
      next: { revalidate: 3600 },
    },
  );

  if (response.status === 404) {
    return undefined;
  }

  if (!response.ok) {
    throw new Error(
      `O README de ${project.full_name} respondeu com status ${response.status}.`,
    );
  }

  const payload: unknown = await response.json();
  if (
    !isRecord(payload) ||
    typeof payload.content !== "string" ||
    payload.encoding !== "base64" ||
    typeof payload.download_url !== "string" ||
    typeof payload.path !== "string"
  ) {
    throw new Error(`O README de ${project.full_name} tem um formato inesperado.`);
  }

  const markdown = Buffer.from(
    payload.content.replace(/\s/g, ""),
    "base64",
  ).toString("utf8");

  for (const source of getReadmeImageSources(markdown)) {
    const previewImage = resolveReadmeImageUrl(
      source,
      payload.download_url,
      payload.path,
      project.full_name,
    );
    if (previewImage) {
      return previewImage;
    }
  }

  return undefined;
}

function getCategories(project: GitHubProject): ProjectCategory[] {
  const curated = curatedProjects[project.name.toLowerCase()];
  if (curated) {
    return curated.categories;
  }

  const topics = project.topics.map((topic) => topic.toLowerCase());
  const text =
    `${project.name} ${project.description ?? ""} ${project.language ?? ""}`.toLowerCase();
  const categories = new Set<ProjectCategory>();

  if (
    topics.some((topic) =>
      ["portfolio-professional", "professional", "freelance"].includes(topic),
    )
  ) {
    categories.add("professional");
  }

  if (
    topics.some((topic) =>
      ["portfolio-game", "game", "games", "jogo"].includes(topic),
    ) ||
    /\b(game|games|jogo|jogos)\b/.test(text) ||
    ["gdscript", "lua"].includes((project.language ?? "").toLowerCase())
  ) {
    categories.add("game");
  }

  if (
    topics.some((topic) =>
      ["portfolio-site", "website", "web", "site"].includes(topic),
    ) ||
    Boolean(project.homepage) ||
    ["html", "css", "scss", "javascript", "typescript", "php"].includes(
      (project.language ?? "").toLowerCase(),
    )
  ) {
    categories.add("website");
  }

  return [...categories];
}

function toPortfolioProject(project: GitHubProject): PortfolioProject {
  const curated = curatedProjects[project.name.toLowerCase()];
  const topics = project.topics.map((topic) => topic.toLowerCase());
  const displayName =
    curated?.displayName ??
    project.name.replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/[-_]+/g, " ");
  const displayNameEn = curated?.displayNameEn ?? displayName;
  const summary =
    curated?.summary ??
    project.description?.trim() ??
    `Projeto${project.language ? ` em ${project.language}` : ""}. Consulte o repositório para mais detalhes.`;
  const summaryEn =
    curated?.summaryEn ??
    project.description?.trim() ??
    `Project${project.language ? ` built with ${project.language}` : ""}. See the repository for more details.`;

  return {
    ...project,
    categories: getCategories(project),
    displayName,
    displayNameEn,
    featured:
      Boolean(curated?.featured) ||
      project.stargazers_count > 0 ||
      topics.includes("portfolio-featured"),
    summary,
    summaryEn,
    technologies: curated?.technologies ?? (project.language ? [project.language] : []),
    priority: curated?.priority ?? 100,
    previewImage: curated?.previewImage,
    status: curated?.status,
    statusEn: curated?.statusEn,
  };
}

function isCuratedProject(project: GitHubProject): boolean {
  return (
    Boolean(curatedProjects[project.name.toLowerCase()]) ||
    project.topics.some((topic) => topic.toLowerCase() === "portfolio-featured")
  );
}

export async function getProjects(): Promise<ProjectCatalog> {
  const response = await fetch(projectsApiUrl, {
    next: { revalidate: 3600 },
  });

  if (!response.ok) {
    throw new Error(`A API de projetos respondeu com status ${response.status}.`);
  }

  const payload: unknown = await response.json();
  if (!Array.isArray(payload)) {
    throw new Error("A API de projetos não retornou uma lista de repositórios.");
  }

  const apiProjects = payload.map(parseProject);
  const repositoriesByName = new Map(
    apiProjects.map((project) => [project.full_name.toLowerCase(), project]),
  );
  let warning: string | undefined;

  if (apiProjects.length >= githubPageSize) {
    let supplementalResponse: Response | undefined;

    try {
      supplementalResponse = await fetch(githubReposApiUrl, {
        headers: { Accept: "application/vnd.github+json" },
        next: { revalidate: 3600 },
      });
    } catch (error) {
      console.error("Não foi possível consultar a lista completa do GitHub.", error);
      warning =
        "A lista complementar do GitHub está indisponível; alguns projetos selecionados podem não aparecer.";
    }

    if (supplementalResponse && !supplementalResponse.ok) {
      console.error(
        `A consulta complementar do GitHub respondeu com status ${supplementalResponse.status}.`,
      );
      warning =
        "A lista complementar do GitHub está indisponível; alguns projetos selecionados podem não aparecer.";
    } else if (supplementalResponse) {
      const supplementalPayload: unknown = await supplementalResponse.json();
      if (!Array.isArray(supplementalPayload)) {
        throw new Error("A API do GitHub não retornou uma lista de repositórios.");
      }

      for (const value of supplementalPayload) {
        const project = parseProject(value);
        const key = project.full_name.toLowerCase();
        if (!repositoriesByName.has(key)) {
          repositoriesByName.set(key, project);
        }
      }
    }
  }

  const projects = [...repositoriesByName.values()]
    .filter(
      (project) =>
        !project.archived &&
        !project.fork &&
        project.full_name.toLowerCase() !== "joaobatistajr/joaobatistajr" &&
        isCuratedProject(project),
    )
    .map(toPortfolioProject)
    .sort(
      (left, right) =>
        left.priority - right.priority ||
        Number(right.categories.includes("professional")) -
          Number(left.categories.includes("professional")) ||
        Number(right.featured) - Number(left.featured) ||
        right.stargazers_count - left.stargazers_count ||
        right.updated_at.localeCompare(left.updated_at),
    );

  const readmePreviewFailures: string[] = [];
  const projectsWithPreviews = await Promise.all(
    projects.map(async (project) => {
      if (project.priority > 6) {
        return project;
      }

      try {
        const previewImage = await getReadmePreviewImage(project);
        return previewImage ? { ...project, previewImage } : project;
      } catch (error) {
        console.error(
          `Não foi possível ler a imagem do README de ${project.full_name}.`,
          error,
        );
        readmePreviewFailures.push(project.full_name);
        return project;
      }
    }),
  );

  if (readmePreviewFailures.length > 0) {
    const readmeWarning =
      "A imagem de preview de alguns projetos não pôde ser consultada no GitHub.";
    warning = warning ? `${warning} ${readmeWarning}` : readmeWarning;
  }

  return { projects: projectsWithPreviews, warning };
}

export function getHomeProjects(projects: PortfolioProject[]) {
  return projects.filter((project) => project.priority <= 6).slice(0, 6);
}
