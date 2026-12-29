import Link from "next/link";
import {
  BookOpen,
  BookOpenCheck,
  Braces,
  Download,
  FileText,
  Server,
  Terminal,
} from "lucide-react";
import {
  learningResources,
  resourceCategories,
  resourcePdfUrl,
  resourceRoute,
  resourceSize,
  type LearningResource,
} from "@/content/resources";
import { Tags } from "./ui";

const categoryIcons = { Frontend: Braces, Backend: Server, DevOps: Terminal };

export function ResourceDownload({
  resource,
  primary = false,
}: {
  resource: LearningResource;
  primary?: boolean;
}) {
  return (
    <a
      className={"button " + (primary ? "primary" : "secondary")}
      href={resourcePdfUrl(resource)}
      download={resource.filename}
      aria-label={"Download " + resource.title + " PDF"}
    >
      <Download size={17} /> Download PDF
    </a>
  );
}

export function LearningLibrary() {
  return (
    <div className="resource-library">
      {resourceCategories.map((category) => {
        const Icon = categoryIcons[category];
        const resources = learningResources.filter(
          (resource) => resource.category === category,
        );
        return (
          <section
            key={category}
            className={
              "resource-group" +
              (resources.length > 1 ? " resource-group-wide" : "")
            }
            aria-labelledby={"resource-category-" + category.toLowerCase()}
          >
            <div className="resource-group-heading">
              <div className="skill-icon">
                <Icon size={23} />
              </div>
              <h2 id={"resource-category-" + category.toLowerCase()}>
                {category}
              </h2>
              <span className="muted">
                {resources.length}{" "}
                {resources.length === 1 ? "document" : "documents"}
              </span>
            </div>
            <div className="resource-grid">
              {resources.map((resource) => (
                <article className="card resource-card" key={resource.slug}>
                  <div className="resource-card-top">
                    <div className="resource-file-icon">
                      <FileText size={23} />
                      <span>PDF</span>
                    </div>
                    <div className="resource-meta">
                      <span>{resource.pages} pages</span>
                      <span>{resourceSize(resource.bytes)}</span>
                    </div>
                  </div>
                  <h3>{resource.title}</h3>
                  <p className="muted">{resource.description}</p>
                  <Tags items={resource.tags} />
                  <div className="resource-card-actions">
                    <Link
                      className="button primary"
                      href={resourceRoute(resource)}
                      aria-label={"Read " + resource.title}
                    >
                      <BookOpen size={17} /> Read PDF
                    </Link>
                    <ResourceDownload resource={resource} />
                  </div>
                </article>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}

export function LearningLibraryCallout() {
  const totalPages = learningResources.reduce(
    (sum, resource) => sum + resource.pages,
    0,
  );
  return (
    <div className="card learning-library-callout">
      <div className="skill-icon">
        <BookOpenCheck size={25} />
      </div>
      <div>
        <h2>Learning resource library</h2>
        <p className="muted">
          Study guides, interview questions and practical examples. Read{" "}
          {learningResources.length} PDFs on the website or download them for
          offline study.
        </p>
        <span className="resource-meta">
          {totalPages} pages · Frontend, Backend &amp; DevOps
        </span>
      </div>
      <Link href="/learning/resources/" className="button primary">
        <BookOpen size={18} /> Browse learning resources
      </Link>
    </div>
  );
}
