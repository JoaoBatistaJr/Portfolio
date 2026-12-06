import { messages, type Locale } from "@/lib/i18n";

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
const gameTechnologies = ["Godot", "GDScript"];

export function ProfileSection({ locale }: { locale: Locale }) {
  const copy = messages[locale].home;
  const sectionTitleId = `education-title-${locale}`;

  return (
    <section
      className="section profile-section"
      aria-labelledby={sectionTitleId}
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <h2 className="section-title" id={sectionTitleId}>
          {copy.educationTitle}
        </h2>

        <div className="profile-grid">
          <div className="education-list">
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

          <div className="profile-technologies">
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
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
