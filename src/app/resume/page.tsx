import { profile, experience, skills } from "@/content/profile";
import { projects } from "@/content/projects";
import PrintButton from "@/components/print-button";
import { PageHeading } from "@/components/ui";
export const metadata = { title: "Résumé" };
export default function Page() {
  return (
    <>
      <div className="no-print">
        <PageHeading
          title="Résumé"
          description="A concise overview of my professional experience, technical skills and education."
        >
          <PrintButton />
        </PageHeading>
      </div>
      <section className="container section resume-section">
        <div className="resume-sheet">
          <h1>{profile.name}</h1>
          <h2>
            {profile.role} · {profile.specialization}
          </h2>
          <p>
            {profile.email} · {profile.phone} · {profile.location}
          </p>
          <h3>Profile</h3>
          <p>
            {profile.summary} {profile.approach}
          </p>
          <h3>Core skills</h3>
          {skills.map((s) => (
            <p key={s.title}>
              <strong>{s.title}:</strong> {s.items.join(", ")}
            </p>
          ))}
          <h3>Experience</h3>
          {experience.map((e) => (
            <div key={e.company} className="resume-entry">
              <div className="experience-company">
                <img src={e.logo} alt="" width={44} height={44} />
                <h4>
                  {e.role} · {e.company}
                </h4>
              </div>
              <p>
                {e.period} · {e.location}
              </p>
              <ul>
                {e.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
          ))}
          <h3>Selected projects</h3>
          {projects.map((p) => (
            <p key={p.id}>
              <strong>
                {p.title} ({p.company}):
              </strong>{" "}
              {p.summary}
            </p>
          ))}
          <h3>Education</h3>
          <p>
            {profile.education.degree} · {profile.education.institution} ·{" "}
            {profile.education.period} · {profile.education.result}
          </p>
          <h3>Languages</h3>
          <p>{profile.languages.join(" · ")}</p>
        </div>
      </section>
    </>
  );
}
