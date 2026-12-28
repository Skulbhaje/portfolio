"use client";
import { useEffect, useState } from "react";
import { projects, type Project } from "@/content/projects";
import { ProjectVisual } from "./visuals";
import { Tags, ProjectActions, ProjectLiveLink } from "./ui";
import Dialog from "./dialog";
const categories = [
  "All",
  ...new Set(projects.map((project) => project.category)),
];
export default function Work() {
  const [filter, setFilter] = useState("All"),
    [selected, setSelected] = useState<Project | null>(null);
  useEffect(() => {
    const sync = () => {
      const p = projects.find((p) => p.id === location.hash.slice(1));
      if (p) {
        setFilter("All");
        setSelected(p);
      }
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  const open = (p: Project) => {
    setSelected(p);
    history.replaceState(null, "", "#" + p.id);
  };
  const close = () => {
    setSelected(null);
    history.replaceState(null, "", location.pathname);
  };
  return (
    <>
      <div className="filter-bar" aria-label="Filter projects">
        {categories.map((c) => (
          <button
            key={c}
            className={"filter " + (filter === c ? "selected" : "")}
            aria-pressed={filter === c}
            onClick={() => setFilter(c)}
          >
            {c}
            <span>
              {c === "All"
                ? projects.length
                : projects.filter((p) => p.category === c).length}
            </span>
          </button>
        ))}
      </div>
      <div className="featured-grid work-grid">
        {projects
          .filter((p) => filter === "All" || p.category === filter)
          .map((p) => (
            <article key={p.id} id={p.id} className="project-card">
              <button
                className="project-preview-button"
                onClick={() => open(p)}
                aria-label={"Open " + p.title + " case study"}
              >
                <ProjectVisual type={p.type} />
              </button>
              <div className="project-copy">
                <div className="card-meta">
                  <span>{p.company}</span>
                  <span>{p.category}</span>
                </div>
                <h2>{p.title}</h2>
                <p>{p.summary}</p>
                <Tags items={p.tags} />
                <ProjectActions project={p} onCaseStudy={() => open(p)} />
              </div>
            </article>
          ))}
      </div>
      <Dialog
        title={selected?.title ?? "Case study"}
        open={!!selected}
        onClose={close}
        className="case-dialog"
      >
        {selected && (
          <div className="case-content">
            <ProjectVisual type={selected.type} />
            <div className="card-meta">
              <span>{selected.company}</span>
              <span>{selected.category}</span>
            </div>
            <h3>Overview</h3>
            <p>{selected.summary}</p>
            <p className="muted">{selected.role}</p>
            <h3>Challenge</h3>
            <p>{selected.challenge}</p>
            <h3>My contribution</h3>
            <ul className="check-list">
              {selected.contributions.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
            <h3>Technology</h3>
            <Tags items={selected.tags} />
            <ProjectLiveLink project={selected} />
            <p className="disclaimer">
              {selected.liveUrl
                ? "The preview is an illustration. Open the live website to see the actual design."
                : "Visuals are original illustrative interfaces, not screenshots of proprietary applications. No client data is shown."}
            </p>
          </div>
        )}
      </Dialog>
    </>
  );
}
