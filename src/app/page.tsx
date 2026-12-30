import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Layers3,
  ShieldCheck,
  Sparkles,
  BriefcaseBusiness,
  Clock3,
  MapPin,
  FileText,
  Mail,
  FlaskConical,
} from "lucide-react";
import { profile, experience } from "@/content/profile";
import { projects } from "@/content/projects";
import { articles } from "@/content/articles";
import {
  ButtonLink,
  ContactBand,
  SectionTitle,
  Tags,
  ProjectActions,
} from "@/components/ui";
import { HeroVisual, ProjectVisual } from "@/components/visuals";
export default function Home() {
  return (
    <>
      <section className="hero container">
        <div className="hero-copy">
          <div className="hero-meta">
            <img
              className="hero-avatar"
              src={profile.portrait}
              alt="Shailendra Kulbhaje"
              width="48"
              height="48"
            />
            <span className="availability">
              <i /> Open to senior roles
            </span>
            <span className="location">
              <MapPin size={14} /> Pune, India
            </span>
          </div>
          <h1>
            Complex systems.
            <br /> <span>Simple experiences.</span>
          </h1>
          <p className="hero-intro">
            I'm <strong>Shailendra Kulbhaje</strong>, Senior Front-End & Full-Stack Engineer. For <strong>9+ years</strong> of experience driving end-to-end ownership of<strong> Enterprise, Banking, HR and Fintech products </strong>
            in Angular, React and Javascript, on Java, Node and AWS: with Best <strong>AI Development Practices</strong>.
          </p>
          <p className="hero-sub">
            9+ years in engineering · frontend architecture · microfrontends ·
            team leadership.
          </p>
          <div className="actions">
            <ButtonLink href="/work/" primary>
              Explore my work{" "}
            </ButtonLink>
            <ButtonLink href="/resume/">
              <FileText size={17} /> Résumé
            </ButtonLink>
          </div>
          <div className="hero-social">
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>
          <div className="hero-current">
            <span className="current-avatar">C</span>
            <div>
              <small>Currently at</small>
              <strong>Citi · Senior Software Developer</strong>
            </div>
          </div>
        </div>
        <HeroVisual />
      </section>
      <section
        className="container stat-strip"
        aria-label="Experience overview"
      >
        <div>
          <strong>
            {profile.experience}
            <span> years</span>
          </strong>
          <small>Building software</small>
        </div>
        <div>
          <strong>
            {profile.banking}
            <span> years</span>
          </strong>
          <small>Banking & finance</small>
        </div>
        <div>
          <strong>{profile.companies}</strong>
          <small>Companies in my journey</small>
        </div>
        <div>
          <strong>End-to-end</strong>
          <small>Architecture to deployment</small>
        </div>
      </section>
      <section className="container section">
        <SectionTitle
          eyebrow="SELECTED WORK"
          title="Engineering for real business needs."
          description="A closer look at enterprise products, complex workflows and independent websites."
          action={<ButtonLink href="/work/">All projects </ButtonLink>}
        />
        <div className="featured-grid">
          {projects.slice(0, 3).map((p) => (
            <Link href={"/work/#" + p.id} key={p.id} className="project-card">
              <ProjectVisual type={p.type} />
              <div className="project-copy">
                <div className="card-meta">
                  <span>{p.company}</span>
                  <span>{p.category}</span>
                </div>
                <h3>{p.title}</h3>
                <p>{p.summary}</p>
                <Tags items={p.tags.slice(0, 3)} />
                <span className="project-link">View case study </span>
              </div>
            </Link>
          ))}
        </div>
        <div className="independent-projects">
          <h3>Independent websites</h3>
          <div className="featured-grid website-grid">
            {projects
              .filter((p) => p.liveUrl)
              .map((p) => (
                <article className="project-card" key={p.id}>
                  <Link
                    className="project-preview-button"
                    href={"/work/#" + p.id}
                    aria-label={"Open " + p.title + " case study"}
                  >
                    <ProjectVisual type={p.type} />
                  </Link>
                  <div className="project-copy">
                    <div className="card-meta">
                      <span>{p.company}</span>
                      <span>{p.category}</span>
                    </div>
                    <h3>{p.title}</h3>
                    <p>{p.summary}</p>
                    <Tags items={p.tags} />
                    <ProjectActions project={p} />
                  </div>
                </article>
              ))}
          </div>
        </div>
      </section>
      <section className="container section">
        <SectionTitle
          eyebrow="HOW I WORK"
          title="Architecture meets execution."
        />
        <div className="bento-grid">
          <div className="bento-card bento-wide">
            <Layers3 size={28} />
            <h3>Modular frontends that scale with teams</h3>
            <p>
              Microfrontend boundaries, reusable components and predictable
              contracts help teams ship independently and keep the product
              consistent.
            </p>
            <div className="mini-flow">
              <span>Features</span>
              <span>Shared UI</span>
              <span>API layer</span>
              <span>Delivery</span>
            </div>
          </div>
          <div className="bento-card accent-card">
            <ShieldCheck size={28} />
            <h3>Quality built into delivery</h3>
            <p>
              Automated testing, code reviews, monitoring and CI/CD support
              reliable releases.
            </p>
            <Tags items={["Vitest", "Playwright", "SonarQube", "Jenkins"]} />
          </div>
          <div className="bento-card">
            <Sparkles size={27} />
            <h3>AI-assisted development</h3>
            <p>
              Spec-driven planning and implementation with GitHub Copilot and
              Devin.
            </p>
          </div>
          <div className="bento-card bento-wide">
            <Code2 size={27} />
            <h3>Hands-on engineering lab</h3>
            <p>
              Try color palettes, accessibility settings, form patterns and live
              component previews.
            </p>
            <Link className="text-link" href="/lab/">
              Explore the Lab <FlaskConical size={16} />
            </Link>
          </div>
        </div>
      </section>
      <section className="container section split-section">
        <div>
          <SectionTitle
            eyebrow="CAREER"
            title="A journey from UI to engineering leadership."
            description="Across six companies, I've worked on web interfaces, enterprise products and financial platforms."
          />
          <ButtonLink href="/about/#career">Full career timeline</ButtonLink>
        </div>
        <div className="mini-timeline">
          {experience.slice(0, 4).map((e) => (
            <div key={e.company}>
              <span className="timeline-dot" />
              <small>{e.period}</small>
              <div className="experience-company">
                <img src={e.logo} alt="" width={44} height={44} />
                <h3>{e.company}</h3>
              </div>
              <p>{e.role}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="container section">
        <SectionTitle
          eyebrow="ENGINEERING NOTES"
          title="Thoughts on building better software."
          action={<ButtonLink href="/writing/">All notes</ButtonLink>}
        />
        <div className="articles-grid">
          {articles.slice(0, 3).map((a) => (
            <Link
              href={"/blog/" + a.slug + "/"}
              className="article-card"
              key={a.slug}
            >
              <div className="card-meta">
                <span>{a.category}</span>
                <span>
                  <Clock3 size={13} /> {a.minutes} min
                </span>
              </div>
              <h3>{a.title}</h3>
              <p>{a.summary}</p>
              <span className="text-link">Read note </span>
            </Link>
          ))}
        </div>
      </section>
      <div className="container section">
        <ContactBand />
      </div>
    </>
  );
}
