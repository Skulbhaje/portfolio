import { profile } from "@/content/profile";
import { PageHeading, ButtonLink, ContactBand, Tags } from "@/components/ui";
import {
  BriefcaseBusiness,
  Layers3,
  ShieldCheck,
  Users,
  Mail,
  Phone,
  FileText,
  MapPin,
} from "lucide-react";
export const metadata = { title: "Hire me" };
const services = [
  {
    title: "Frontend architecture",
    icon: Layers3,
    body: "Microfrontend systems, reusable components, REST API integration and scalable frontend boundaries.",
  },
  {
    title: "Enterprise delivery",
    icon: BriefcaseBusiness,
    body: "Financial and enterprise application development from requirements through deployment.",
  },
  {
    title: "Technical leadership",
    icon: Users,
    body: "Team delivery, technical planning, cross-functional coordination and code reviews.",
  },
  {
    title: "Quality & modernization",
    icon: ShieldCheck,
    body: "Testing, CI/CD, maintainable components, defect resolution and production support.",
  },
];
export default function Page() {
  return (
    <>
      <PageHeading
        title="Let's build together."
        eyebrow="HIRE ME"
        description="Senior frontend engineering, technical leadership and scalable enterprise product development. Open to opportunities across India."
      >
        <div className="actions">
          <ButtonLink href={"mailto:" + profile.email} primary>
            <Mail size={18} /> Email me
          </ButtonLink>
          <ButtonLink href="/resume/">
            <FileText size={18} /> View résumé
          </ButtonLink>
        </div>
      </PageHeading>
      <section className="container section">
        <div className="hire-layout">
          <div>
            <h2>How I can contribute</h2>
            <div className="service-grid">
              {services.map(({ title, icon: Icon, body }) => (
                <article className="card" key={title}>
                  <Icon size={27} />
                  <h3>{title}</h3>
                  <p>{body}</p>
                </article>
              ))}
            </div>
          </div>
          <aside className="card hire-card">
            <span className="availability">
              <i /> Open to opportunities
            </span>
            <h2>{profile.name}</h2>
            <p>{profile.role}</p>
            <Tags items={profile.roles} />
            <hr />
            <p>
              <MapPin size={18} /> {profile.location}
            </p>
            <p>
              <Mail size={18} />{" "}
              <a href={"mailto:" + profile.email}>{profile.email}</a>
            </p>
            <p>
              <Phone size={18} />{" "}
              <a href={"tel:" + profile.phone.replaceAll(" ", "")}>
                {profile.phone}
              </a>
            </p>
            <div className="social-links">
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
            </div>
          </aside>
        </div>
        <div className="section">
          <h2>Frequently asked questions</h2>
          <div className="faqs">
            {[
              [
                "Which roles are you targeting?",
                "SDE II / III, Senior Software Engineer, Technical Lead and Frontend Architect.",
              ],
              [
                "What industries have you worked in?",
                "Banking, financial services, enterprise monitoring, ERP and web development.",
              ],
              [
                "What technologies do you work with?",
                "Angular, React, TypeScript, microfrontend architecture, REST APIs and modern delivery tooling.",
              ],
              [
                "Where are you open to opportunities?",
                "Across India, based in Pune.",
              ],
            ].map(([q, a]) => (
              <details className="card" key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
        <ContactBand />
      </section>
    </>
  );
}
