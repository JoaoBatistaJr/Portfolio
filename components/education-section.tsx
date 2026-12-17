import { messages, type Locale } from "@/lib/language";

const webTechnologies = [
  "Next.js",
  "React",
  "TypeScript",
  "JavaScript",
  "Tailwind CSS",
  "CSS",
  "Prisma",
  "Auth.js",
];
const gameTechnologies = [
  "Godot",
  "GDScript",
  "Level Design",
  "Game Design",
  "2D Games",
];

const skillsTechnologies = [
  "UI Design",
  "Web Accessibility (WCAG)",
  "API Integration",
  "SOLID",
  "Design Patterns",
  "Kanban",
  "Scrum",
];

export function EducationSection({ locale }: { locale: Locale }) {
  const copy = messages[locale].home;
  const sectionTitleId = `education-title-${locale}`;

  return (
    <section
      id="education"
      className="section education-section"
      aria-labelledby={sectionTitleId}
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <h2
          className="section-title fade-in-down"
          id={sectionTitleId}
          style={{ animationDelay: "400ms" }}
        >
          {copy.educationTitle}
        </h2>

        <div className="education-grid">
          <div
            className="education-list fade-in-down"
            style={{ animationDelay: "600ms" }}
          >
            <article className="education-item">
              <h3>{copy.degreeTitle}</h3>
              <p className="education-item__provider">
                {copy.degreeInstitution}
              </p>
              <p>{copy.degreeStatus}</p>
            </article>
            <article className="education-item">
              <h3>{copy.frontendTrainingTitle}</h3>
              <p className="education-item__provider">
                {copy.frontendTrainingProvider}
              </p>
              <p>{copy.frontendTrainingDescription}</p>
            </article>
          </div>

          <div
            className="education-technologies fade-in-down"
            style={{ animationDelay: "800ms" }}
          >
            <h3>{copy.technologiesTitle}</h3>
            <div className="technology-groups">
              <div className="technology-group">
                <h4>{copy.technologyGroups.web}</h4>
                <ul className="technology-tags">
                  {webTechnologies.map((technology) => (
                    <li className="technology-tag" key={technology}>
                      {technology}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="technology-group">
                <h4>{copy.technologyGroups.games}</h4>
                <ul className="technology-tags">
                  {gameTechnologies.map((technology) => (
                    <li className="technology-tag" key={technology}>
                      {technology}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="technology-group">
                <h4>{copy.technologyGroups.skills}</h4>
                <ul className="technology-tags">
                  {skillsTechnologies.map((technology) => (
                    <li className="technology-tag" key={technology}>
                      {technology}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
