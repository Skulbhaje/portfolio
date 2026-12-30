import {
  ArrowUpRight,
  Braces,
  CheckCheck,
} from "lucide-react";
import { engineeringGuide } from "@/content/engineering-guide";

const guideSections = [
  { id: "technology", label: "Technology choices" },
  { id: "structure", label: "Project structure" },
  { id: "sdd", label: "Spec-Driven Development" },
  { id: "harness", label: "Harness Engineering" },
  { id: "delivery", label: "From change to deployment" },
];

export default function EngineeringGuide() {
  return (
    <div className="container section engineering-guide">
      <nav
        className="engineering-guide-index"
        aria-label="Engineering guide sections"
      >
        <span className="eyebrow">On this page</span>
        {guideSections.map((section) => (
          <a key={section.id} href={"#" + section.id}>
            {section.label}
          </a>
        ))}
      </nav>

      <section
        className="engineering-section"
        id="technology"
        aria-labelledby="engineering-technology-title"
      >
        <div className="engineering-section-heading">
          <p className="eyebrow">THE STACK</p>
          <h2 id="engineering-technology-title">Technology choices</h2>
          <p>
            This is a static-first portfolio: familiar frontend tools build a
            small, self-contained site, while Node.js stays in the build and
            validation workflow.
          </p>
        </div>
        <div className="engineering-tech-grid">
          {engineeringGuide.technologies.map((technology) => (
            <article className="engineering-card" key={technology.name}>
              <span className="engineering-card-label">{technology.role}</span>
              <h3>{technology.name}</h3>
              <p>{technology.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        className="engineering-section"
        id="structure"
        aria-labelledby="engineering-structure-title"
      >
        <div className="engineering-section-heading">
          <p className="eyebrow">WHERE THINGS LIVE</p>
          <h2 id="engineering-structure-title">Project structure</h2>
          <p>
            Clear ownership keeps route composition, reusable UI, content, and
            validation separate and easier to change.
          </p>
        </div>
        <div className="engineering-structure-list">
          {engineeringGuide.repositoryAreas.map((area) => (
            <div className="engineering-structure-row" key={area.path}>
              <code translate="no">{area.path}</code>
              <p>{area.responsibility}</p>
            </div>
          ))}
        </div>
      </section>

      <section
        className="engineering-section"
        id="sdd"
        aria-labelledby="engineering-sdd-title"
      >
        <div className="engineering-section-heading">
          <p className="eyebrow">FROM INTENT TO EVIDENCE</p>
          <h2 id="engineering-sdd-title">Spec-Driven Development</h2>
          <p>
            SDD makes the intended outcome and its proof visible before
            implementation. In this repository, feature artifacts live under{" "}
            <code translate="no">specs/</code> and guide each change.
          </p>
        </div>
        <ol className="engineering-step-list">
          {engineeringGuide.sddStages.map((stage, index) => (
            <li className="engineering-step" key={stage.title}>
              <span className="engineering-step-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3>{stage.title}</h3>
                <p>{stage.description}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="engineering-callout">
          <Braces size={22} aria-hidden="true" />
          <p>
            <strong>For example:</strong> this guide has its own{" "}
            <code translate="no">spec.md</code>,{" "}
            <code translate="no">plan.md</code>, and{" "}
            <code translate="no">tasks.md</code> in{" "}
            <code translate="no">specs/005-portfolio-engineering-guide/</code>.
          </p>
        </div>
      </section>

      <section
        className="engineering-section"
        id="harness"
        aria-labelledby="engineering-harness-title"
      >
        <div className="engineering-section-heading">
          <p className="eyebrow">THE DEVELOPMENT ENVIRONMENT AROUND THE CODE</p>
          <h2 id="engineering-harness-title">Harness Engineering</h2>
          <p>
            The harness is the combination of project instructions, guardrails,
            tools, tests, and release controls that makes the intended workflow
            repeatable for people and AI coding agents.
          </p>
        </div>
        <div className="engineering-practice-grid">
          {engineeringGuide.harnessPractices.map((practice, index) => (
            <article
              className="engineering-card engineering-practice-card"
              key={practice.title}
            >
              <span className="engineering-step-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{practice.title}</h3>
              <p>{practice.description}</p>
            </article>
          ))}
        </div>
        <p className="engineering-difference">
          <strong>How they fit together:</strong> SDD describes what a change
          should achieve. Harness Engineering supplies the repeatable rules and
          checks that help implement and review it safely.
        </p>
      </section>

      <section
        className="engineering-section"
        id="delivery"
        aria-labelledby="engineering-delivery-title"
      >
        <div className="engineering-section-heading">
          <p className="eyebrow">A CHANGE THROUGH RELEASE</p>
          <h2 id="engineering-delivery-title">From change to deployment</h2>
          <p>
            Validation and publishing are separate. A pull request gets checks,
            while GitHub Pages publishes only through the configured
            main-branch or authorized manual workflow.
          </p>
        </div>
        <ol className="engineering-delivery-list">
          {engineeringGuide.deliveryStages.map((stage, index) => (
            <li className="engineering-delivery-step" key={stage.title}>
              <span className="engineering-delivery-number">{index + 1}</span>
              <div>
                <h3>{stage.title}</h3>
                <p>{stage.description}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="engineering-validation">
          <span className="engineering-validation-icon">
            <CheckCheck size={21} aria-hidden="true" />
          </span>
          <div>
            <h3>One local validation entry point</h3>
            <p>
              <code translate="no">npm run validate</code> runs policy lint, TypeScript,
              unit tests, a production static export, integration checks, and
              browser tests. CI runs the same gate at the deployed{" "}
              <code translate="no">/portfolio</code> base path.
            </p>
          </div>
        </div>
      </section>

      <section
        className="engineering-section engineering-references"
        aria-labelledby="engineering-references-title"
      >
        <div className="engineering-section-heading">
          <p className="eyebrow">GO DEEPER</p>
          <h2 id="engineering-references-title">Project references</h2>
          <p>
            These repository documents are the source for the practices
            described above.
          </p>
        </div>
        <ul className="engineering-reference-list">
          {engineeringGuide.references.map((reference) => (
            <li key={reference.href}>
              <a href={reference.href}>
                {reference.label}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
