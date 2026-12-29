"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight, Blocks, CheckSquare, Cloud, Code2, Database, FileText,
  GitPullRequest, Layers3, ListChecks, MessageSquare, Network, Palette,
  PanelTop, Scaling, Search, Server, ShieldCheck, Sparkles, Workflow, X,
  type LucideIcon,
} from "lucide-react";
import { skillSections, type SkillGlyph, type SkillItem } from "@/content/skill-logos";
import { projects } from "@/content/projects";
import Dialog from "./dialog";

const glyphs: Record<SkillGlyph, LucideIcon> = {
  code: Code2, layers: Layers3, server: Server, cloud: Cloud,
  check: ShieldCheck, spark: Sparkles, blocks: Blocks, panel: PanelTop,
  file: FileText, palette: Palette, network: Network, database: Database,
  workflow: Workflow, scaling: Scaling, review: GitPullRequest,
  checklist: ListChecks, message: MessageSquare,
};

function SkillMark({ item }: { item: SkillItem }) {
  const [failed, setFailed] = useState(false);
  const Icon = glyphs[item.glyph] ?? Code2;
  return (
    <span className={"skills-mark" + (item.logoUrl && !failed ? " skills-mark-brand" : "")} aria-hidden="true">
      {item.logoUrl && !failed ? (
        <img src={item.logoUrl} alt="" width={32} height={32} loading="lazy" decoding="async"
          onError={() => setFailed(true)} />
      ) : <Icon size={26} strokeWidth={1.75} />}
    </span>
  );
}

export default function SkillsWall() {
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<SkillItem | null>(null);
  const search = query.trim().toLocaleLowerCase("en");
  const visible = skillSections
    .filter((group) => category === "all" || group.id === category)
    .map((group) => ({
      ...group,
      items: group.items.filter((item) =>
        `${item.name} ${item.source} ${item.category} ${item.detail ?? ""}`
          .toLocaleLowerCase("en").includes(search),
      ),
    }))
    .filter((group) => group.items.length > 0);
  const count = visible.reduce((sum, group) => sum + group.items.length, 0);
  const constrained = category !== "all" || search.length > 0;
  const related = selected?.projectIds?.map((id) => projects.find((p) => p.id === id))
    .filter((p) => p !== undefined) ?? [];

  return (
    <section className="skills-wall" id="technical-skills" aria-labelledby="skills-wall-title">
      <div className="skills-wall-inner">
        <div className="skills-wall-header">
          <div>
            <h2 id="skills-wall-title">Skills &amp; technologies</h2>
            <Link className="text-link skills-profile-link" href="/about/#skills">
              View full skills profile <ArrowUpRight size={14} />
            </Link>
          </div>
          <div className="skills-search">
            <Search size={17} aria-hidden="true" />
            <label className="skills-sr-only" htmlFor="skills-search">Search skills and technologies</label>
            <input id="skills-search" type="search" placeholder="Find a skill…" value={query}
              onChange={(event) => setQuery(event.target.value)} />
            {query && (
              <button type="button" className="skills-clear" aria-label="Clear skill search" onClick={() => setQuery("")}>
                <X size={16} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
        <div className="skills-filters" role="group" aria-label="Filter skills by category">
          <button type="button" aria-pressed={category === "all"} onClick={() => setCategory("all")}>All</button>
          {skillSections.map((group) => (
            <button type="button" key={group.id} aria-pressed={category === group.id}
              onClick={() => setCategory(group.id)}>
              {group.filter}
            </button>
          ))}
        </div>
        <p className="skills-sr-only" role="status" aria-live="polite">
          {count} {count === 1 ? "skill" : "skills"} displayed
        </p>
        <div className="skills-bento" data-filtered={constrained ? "true" : undefined}>
          {visible.map((group) => {
            const GroupIcon = glyphs[group.glyph] ?? Code2;
            return (
              <article className="skills-group" data-category={group.id} key={group.id}>
                <h3 className="skills-group-title">
                  <span className="skills-group-icon"><GroupIcon size={16} strokeWidth={1.9} aria-hidden="true" /></span>
                  {group.title}
                </h3>
                <ul className="skills-tiles" aria-label={group.title}>
                  {group.items.map((item) => (
                    <li key={item.id}>
                      <button type="button" className="skills-tile"
                        aria-label={`${item.name}: view skill details`}
                        aria-haspopup="dialog" title={item.detail ?? item.source}
                        onClick={() => setSelected(item)}>
                        <SkillMark item={item} />
                        <span className="skills-tile-name" translate={item.logoUrl ? "no" : undefined}>{item.name}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
          {count === 0 && (
            <div className="skills-empty">
              <Search size={26} aria-hidden="true" />
              <h3>No matching skills</h3>
              <p className="muted">Try another search or choose a different category.</p>
              <button type="button" className="button secondary" onClick={() => { setCategory("all"); setQuery(""); }}>
                Clear filters
              </button>
            </div>
          )}
        </div>
      </div>
      <Dialog title={selected?.name ?? "Skill details"} open={selected !== null}
        onClose={() => setSelected(null)} className="skills-detail-dialog">
        {selected && (
          <div className="skills-detail">
            <div className="skills-detail-heading">
              <SkillMark key={selected.id} item={selected} />
              <div>
                <p className="skills-detail-category">{selected.category}</p>
                {selected.source !== selected.name && <p className="muted">{selected.source}</p>}
              </div>
            </div>
            <p>{selected.detail ?? selected.source}</p>
            {related.length > 0 && (
              <>
                <h3>Related work</h3>
                <ul className="skills-related">
                  {related.map((project) => (
                    <li key={project.id}>
                      <Link href={`/work/#${project.id}`} onClick={() => setSelected(null)}>
                        <span>{project.title}<small>{project.company}</small></span>
                        <ArrowUpRight size={16} aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        )}
      </Dialog>
    </section>
  );
}
