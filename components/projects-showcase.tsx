"use client";

import { useState } from "react";
import { ProjectCard } from "@/components/project-card";
import { messages, type Locale } from "@/lib/language";
import type { ProjectCategory, PortfolioProject } from "@/lib/projects";

type ProjectFilter = "all" | ProjectCategory | "starred";

export function ProjectsShowcase({
  locale,
  projects,
  featuredProjects,
}: {
  locale: Locale;
  projects: PortfolioProject[];
  featuredProjects: PortfolioProject[];
}) {
  const copy = messages[locale].projects;
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const languageTag = locale === "en" ? "en-US" : "pt-BR";
  const normalizedQuery = searchQuery.trim().toLocaleLowerCase(languageTag);
  const filters: { id: ProjectFilter; label: string }[] = [
    { id: "all", label: copy.filters.all },
    { id: "website", label: copy.filters.website },
    { id: "game", label: copy.filters.game },
    { id: "professional", label: copy.filters.professional },
    { id: "starred", label: copy.filters.starred },
  ];

  const projectsToFilter =
    activeFilter === "all" && !normalizedQuery ? featuredProjects : projects;
  const matchingProjects = projectsToFilter.filter((project) => {
    const matchesFilter =
      activeFilter === "all" ||
      (activeFilter === "starred"
        ? project.stargazers_count > 0
        : project.categories.includes(activeFilter));
    const searchableText = [
      project.name,
      project.displayName,
      project.displayNameEn,
      project.summary,
      project.summaryEn,
      project.description ?? "",
      project.technologies.join(" "),
    ]
      .join(" ")
      .toLocaleLowerCase(languageTag);

    return matchesFilter && searchableText.includes(normalizedQuery);
  });
  const filteredProjects = normalizedQuery
    ? matchingProjects
    : matchingProjects.slice(0, 6);
  const resultLabel =
    filteredProjects.length === 1 ? copy.resultSingular : copy.resultPlural;

  return (
    <>
      <div className="project-controls">
        <div className="project-filters" role="group" aria-label={copy.filterLabel}>
          {filters.map((filter) => (
            <button
              key={filter.id}
              className={`${activeFilter === filter.id ? "button-primary" : "button-secondary"} project-filter-button`}
              type="button"
              aria-pressed={activeFilter === filter.id}
              onClick={() => setActiveFilter(filter.id)}
            >
              {filter.label}
            </button>
          ))}
        </div>
        <input
          className="project-search"
          type="search"
          aria-label={copy.searchLabel}
          placeholder={copy.searchPlaceholder}
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
        />
      </div>

      <p className="results-line" aria-live="polite">
        {filteredProjects.length} {resultLabel}
      </p>

      {filteredProjects.length > 0 ? (
        <div className="project-grid">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} locale={locale} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <p>{copy.empty}</p>
          <button
            className="button-secondary project-filter-button"
            type="button"
            onClick={() => {
              setActiveFilter("all");
              setSearchQuery("");
            }}
          >
            {copy.clearFilters}
          </button>
        </div>
      )}
    </>
  );
}
