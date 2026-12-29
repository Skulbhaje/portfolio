"use client";
import { useState, useEffect } from "react";
import {
  MapPin,
  GraduationCap,
  Languages,
  Mail,
  CalendarDays,
  BriefcaseBusiness,
} from "lucide-react";
import { profile, experience, skills } from "@/content/profile";
import { icons, Tags, ButtonLink } from "./ui";
import { IntroductionVideo, LinkedInRecommendations } from "./about-highlights";
const tabs = ["Story", "Skills", "Career", "Archive"];
export default function About() {
  const [tab, setTab] = useState("Story");
  useEffect(() => {
    const fn = () => {
      const t = tabs.find((t) => t.toLowerCase() === location.hash.slice(1));
      if (t) setTab(t);
    };
    fn();
    window.addEventListener("hashchange", fn);
    return () => window.removeEventListener("hashchange", fn);
  }, []);
  const select = (t: string) => {
    setTab(t);
    history.replaceState(null, "", "#" + t.toLowerCase());
  };
  return (
    <>
      <div className="page-tabs" role="tablist" aria-label="About sections">
        {tabs.map((t) => (
          <button
            key={t}
            role="tab"
            aria-selected={tab === t}
            onClick={() => select(t)}
          >
            {t}
          </button>
        ))}
      </div>
      <div role="tabpanel" className="container section">
        {tab === "Story" && (
          <>
            <div className="about-grid">
              <div className="profile-card">
                <div className="profile-art">
                  <img
                    src={profile.portrait}
                    alt="Professional portrait of Shailendra Kulbhaje"
                    width="768"
                    height="768"
                  />
                </div>
                <h2>{profile.name}</h2>
                <p className="muted">{profile.role}</p>
                <span className="availability">
                  <i /> Open to opportunities
                </span>
              </div>
              <div className="about-details">
                <h2>From requirements to production.</h2>
                <p>{profile.summary}</p>
                <p>{profile.approach}</p>
                <div className="info-grid">
                  <div>
                    <MapPin size={22} />
                    <span>
                      <small>Location</small>
                      <strong>{profile.location}</strong>
                    </span>
                  </div>
                  <div>
                    <GraduationCap size={22} />
                    <span>
                      <small>Education</small>
                      <strong>B.E. Information Technology</strong>
                    </span>
                  </div>
                  <div>
                    <Languages size={22} />
                    <span>
                      <small>Languages</small>
                      <strong>{profile.languages.join(" · ")}</strong>
                    </span>
                  </div>
                  <div>
                    <Mail size={22} />
                    <span>
                      <small>Email</small>
                      <a href={"mailto:" + profile.email}>{profile.email}</a>
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <IntroductionVideo />
            <div className="feature-trio">
              <div className="card">
                <h3>Architecture first</h3>
                <p>
                  Clarify boundaries, interfaces and reusable components before
                  expanding the feature surface.
                </p>
              </div>
              <div className="card">
                <h3>Delivery ownership</h3>
                <p>
                  Collaborate with business analysts, backend engineers and
                  cross-functional teams through deployment.
                </p>
              </div>
              <div className="card">
                <h3>Continuous improvement</h3>
                <p>
                  Use code review, testing and thoughtful AI assistance to
                  maintain delivery quality.
                </p>
              </div>
            </div>
            <LinkedInRecommendations />
          </>
        )}
        {tab === "Skills" && (
          <>
            <h2>Technical skills</h2>
            <p className="muted">
              Experience and foundational knowledge, grouped by engineering
              discipline.
            </p>
            <div className="skill-grid">
              {skills.map((s) => {
                const Icon = icons[s.icon as keyof typeof icons];
                return (
                  <article className="card skill-card" key={s.title}>
                    <div className="skill-icon">
                      <Icon size={25} />
                    </div>
                    <h3>{s.title}</h3>
                    <Tags items={s.items} />
                  </article>
                );
              })}
            </div>
          </>
        )}
        {tab === "Career" && (
          <>
            <h2>Experience</h2>
            <div className="career-timeline">
              {experience.map((e) => (
                <article key={e.company}>
                  <div className="timeline-dot" />
                  <div className="career-date">
                    <CalendarDays size={15} />
                    {e.period} · {e.location}
                  </div>
                  <div className="card career-card">
                    <div className="experience-company">
                      <img src={e.logo} alt="" width={44} height={44} />
                      <h3>{e.company}</h3>
                    </div>
                    <strong>{e.role}</strong>
                    <ul className="check-list">
                      {e.details.map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                    </ul>
                    <Tags items={e.tags} />
                  </div>
                </article>
              ))}
            </div>
            <h2>Education</h2>
            <article className="card education">
              <GraduationCap size={32} />
              <div>
                <h3>{profile.education.degree}</h3>
                <p>
                  {profile.education.institution} · {profile.education.period} ·{" "}
                  {profile.education.result}
                </p>
              </div>
            </article>
          </>
        )}
        {tab === "Archive" && (
          <>
            <h2>Professional archive</h2>
            <div className="feature-trio">
              <article className="card">
                <h3>Résumé</h3>
                <p>
                  View my experience, skills and project history in a printable
                  format.
                </p>
                <ButtonLink href="/resume/">View résumé</ButtonLink>
              </article>
              <article className="card">
                <h3>Projects</h3>
                <p>Browse selected applications and my contributions.</p>
                <ButtonLink href="/work/">Work catalog</ButtonLink>
              </article>
              <article className="card">
                <h3>Connect</h3>
                <p>Professional profiles and contact.</p>
                <div className="social-links">
                  <a href={profile.linkedin} target="_blank" rel="noreferrer">
                    LinkedIn
                  </a>
                  <a href={profile.github} target="_blank" rel="noreferrer">
                    GitHub
                  </a>
                  <a href={"mailto:" + profile.email}>Email</a>
                </div>
              </article>
            </div>
          </>
        )}
      </div>
    </>
  );
}
