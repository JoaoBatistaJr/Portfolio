import Image from "next/image";
import { messages, type Locale } from "@/lib/language";
import type { PortfolioProject } from "@/lib/projects";

export function ProjectCard({
  project,
  locale,
}: {
  project: PortfolioProject;
  locale: Locale;
}) {
  const copy = messages[locale].card;
  const primaryCategory = project.categories.includes("professional")
    ? "professional"
    : project.categories[0];
  const displayName =
    locale === "en" ? project.displayNameEn : project.displayName;
  const summary = locale === "en" ? project.summaryEn : project.summary;
  const status =
    locale === "en" ? project.statusEn ?? project.status : project.status;

  return (
    <article className="project-card">
      <div className="project-card__cover">
        {project.previewImage ? (
          <Image
            src={project.previewImage}
            alt={`${copy.previewAlt}: ${displayName}`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1023px) 50vw, 33vw"
          />
        ) : (
          <div className="project-card__placeholder" aria-hidden="true" />
        )}
      </div>
      <div className="project-card__content">
        <div className="project-card__meta">
          <div className="project-card__identity">
            {primaryCategory && (
              <span
                className="project-card__category"
                data-category={primaryCategory}
              >
                {copy.categories[primaryCategory]}
              </span>
            )}
            {status && (
              <span className="project-card__status">{status}</span>
            )}
            {project.stargazers_count > 0 && (
              <span
                className="project-card__stars"
                aria-label={copy.stars(project.stargazers_count)}
              >
                ★ {project.stargazers_count}
              </span>
            )}
          </div>
          {project.technologies.length > 0 && (
            <ul
              className="technology-tags project-card__technology-list"
              aria-label={`${copy.technologiesLabel}: ${project.technologies.join(", ")}`}
            >
              {project.technologies.map((technology) => (
                <li className="technology-tag" key={technology}>
                  {technology}
                </li>
              ))}
            </ul>
          )}
        </div>

        <h2 className="project-card__title">{displayName}</h2>
        <p className="project-card__description">{summary}</p>

        <div className="project-card__actions">
          <a
            className="button-secondary project-card__button"
            href={project.html_url}
            target="_blank"
            rel="noreferrer"
          >
            {copy.sourceCode} <span aria-hidden="true">↗</span>
          </a>
          {project.homepage && (
            <a
              className="button-primary project-card__button"
              href={project.homepage}
              target="_blank"
              rel="noreferrer"
            >
              {copy.liveDemo} <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
