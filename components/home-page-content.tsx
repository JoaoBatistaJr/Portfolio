import Image from "next/image";
import { JsonLd } from "@/components/json-ld";
import { EducationSection } from "@/components/education-section";
import { ProjectsShowcase } from "@/components/projects-showcase";
import { messages, pathForPage, type Locale } from "@/lib/language";
import type { PortfolioProject } from "@/lib/projects";
import { siteUrl } from "@/lib/site";

export function HomePageContent({
  locale,
  projects,
  featuredProjects,
  projectsError,
  projectsWarning,
}: {
  locale: Locale;
  projects: PortfolioProject[];
  featuredProjects: PortfolioProject[];
  projectsError: boolean;
  projectsWarning?: string;
}) {
  const copy = messages[locale].home;
  const common = messages[locale].common;
  const language = locale === "en" ? "en" : "pt-BR";
  const contentId = `conteudo-${locale}`;
  const projectsHeadingId = `projects-heading-${locale}`;
  const contactHeadingId = `contact-heading-${locale}`;

  return (
    <main id={contentId}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Person",
              "@id": `${siteUrl}/#person`,
              name: "João Batista Júnior",
              url: siteUrl,
              image: `${siteUrl}/img/foto-perfil-cor.png`,
              jobTitle: common.role,
              email: "mailto:joaob.dev@gmail.com",
              sameAs: [
                "https://github.com/JoaoBatistaJr",
                "https://www.linkedin.com/in/jbjunior03/",
              ],
              knowsAbout: [
                "Web development",
                "Front-end development",
                "Next.js",
                "React",
                "TypeScript",
                "Tailwind CSS",
                "Web accessibility",
                "Godot",
                "GDScript",
                "Game development",
                "Prisma",
                "Auth.js",
              ],
            },
            {
              "@type": "WebSite",
              "@id": `${siteUrl}/#website`,
              name: "João Batista Júnior Portfolio",
              url: `${siteUrl}${pathForPage(locale, "home")}`,
              inLanguage: language,
              publisher: { "@id": `${siteUrl}/#person` },
            },
          ],
        }}
      />
      <section
        id="home"
        className="hero mx-auto w-full max-w-6xl px-5 sm:px-8"
      >
        <div
          className="hero-copy fade-in-down"
          style={{ animationDelay: "400ms" }}
        >
          <h1 className="hero-title">
            {copy.titleLead}
            <br />
            <span className="hero-title__accent">
              {copy.titleAccent.split(" ").map((word, index, words) => (
                <span key={word} data-spaced={index < words.length - 1}>
                  {word}
                </span>
              ))}
            </span>
          </h1>
          <p className="hero-description">{copy.description}</p>
        </div>
        <div
          className="hero-visual fade-in-down"
          style={{ animationDelay: "800ms" }}
        >
          <div className="hero-photo-frame">
            <Image
              src="/img/foto-perfil-cor.png"
              alt="João Batista Júnior"
              width={800}
              height={1200}
              priority
              sizes="(max-width: 640px) 65vw, (max-width: 900px) 288px, 352px"
            />
          </div>
          <nav className="hero-social-links" aria-label={common.socialProfiles}>
            <a
              className="button-secondary hero-social-link"
              href="https://www.linkedin.com/in/jbjunior03/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Image
                src="/img/svg/linkedin-icon-light.svg"
                alt=""
                aria-hidden="true"
                width={40}
                height={40}
              />
            </a>
            <a
              className="button-secondary hero-social-link"
              href="https://github.com/JoaoBatistaJr"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Image
                src="/img/svg/github-icon-light.svg"
                alt=""
                aria-hidden="true"
                width={40}
                height={40}
              />
            </a>
            <a
              className="button-secondary hero-social-link"
              href="https://www.instagram.com/joaob.dev/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <Image
                src="/img/svg/intagram-icon-light.svg"
                alt=""
                aria-hidden="true"
                width={40}
                height={40}
              />
            </a>
          </nav>
        </div>
      </section>

      <section
        id="projects"
        className="section section-muted"
        aria-labelledby={projectsHeadingId}
      >
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <div className="section-heading">
            <h2
              className="section-title fade-in-down"
              id={projectsHeadingId}
              style={{ animationDelay: "400ms" }}
            >
              {copy.projectsTitle}
            </h2>
          </div>

          <div className="fade-in-down" style={{ animationDelay: "600ms" }}>
            {projectsError ? (
              <div className="error-state">
                <p>{copy.projectLoadError}</p>
              </div>
            ) : projects.length > 0 ? (
              <ProjectsShowcase
                locale={locale}
                projects={projects}
                featuredProjects={featuredProjects}
              />
            ) : (
              <div className="empty-state">
                <p>{copy.emptyProjects}</p>
              </div>
            )}
          </div>
          {projectsWarning && (
            <p className="source-warning" role="status">
              {copy.projectsWarning}
            </p>
          )}
        </div>
      </section>

      <EducationSection locale={locale} />

      <section
        id="contact"
        className="section contact-section"
        aria-labelledby={contactHeadingId}
      >
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <div
            className="contact-panel fade-in-down"
            style={{ animationDelay: "400ms" }}
          >
            <div className="contact-panel__copy">
              <p className="contact-panel__eyebrow">{copy.contactEyebrow}</p>
              <h2 id={contactHeadingId}>{copy.nextTitle}</h2>
            </div>
            <a
              className="button-primary contact-panel__button"
              href="mailto:joaob.dev@gmail.com"
            >
              joaob.dev@gmail.com <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
