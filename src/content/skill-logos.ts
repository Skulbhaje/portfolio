import { skills } from "./profile";

/** Logo data extends the profile's existing skills instead of duplicating the catalogue. */
export type SkillGlyph =
  | "code" | "layers" | "server" | "cloud" | "check" | "spark"
  | "blocks" | "panel" | "file" | "palette" | "network" | "database"
  | "workflow" | "scaling" | "review" | "checklist" | "message";

type SkillDefinition = {
  name: string;
  logo?: string;
  glyph?: SkillGlyph;
  detail?: string;
  projectIds?: readonly string[];
};

const independentSites = ["nirvana-ayurved", "forged-fitness", "aai-egovernance-services"] as const;

/** Keys match src/content/profile.ts. Add a logo and detail here for a new skill.
 *  Concepts and skills without a verified brand mark use a semantic Lucide icon.
 */
const logoBySkill: Record<string, readonly SkillDefinition[]> = {
  "Angular 21 / 15+": [
    { name: "Angular", logo: "angular.svg", detail: "Angular 21 and earlier versions: enterprise frontend delivery, reusable components, and microfrontend architecture.", projectIds: ["wealth-studio", "credit-memo", "hancock-whitney", "cavisson", "utiliko"] },
  ],
  "React 18+": [
    { name: "React", logo: "react.svg", detail: "React 18+ component-based frontend development." },
  ],
  TypeScript: [
    { name: "TypeScript", logo: "typescript.svg", detail: "Typed frontend development and API contracts for scalable enterprise applications.", projectIds: ["wealth-studio"] },
  ],
  "JavaScript ES6+": [
    { name: "JavaScript", logo: "javascript.svg", detail: "Modern JavaScript for interactive web interfaces and frontend application development.", projectIds: ["hancock-whitney", ...independentSites] },
  ],
  "HTML5 & CSS3": [
    { name: "HTML5", logo: "html5.svg", detail: "Semantic markup and responsive web interfaces.", projectIds: independentSites },
    { name: "CSS3", logo: "css3.svg", detail: "Responsive layouts, visual styling, and reusable interface patterns.", projectIds: independentSites },
  ],
  "Material UI": [
    { name: "Material UI", logo: "materialui.svg", detail: "Reusable Material Design components for consistent frontend interfaces." },
  ],
  "Microfrontend architecture": [
    { name: "Microfrontends", glyph: "layers", detail: "Shared application shells and independent frontend domains for complex financial journeys.", projectIds: ["wealth-studio", "credit-memo"] },
  ],
  "Monolithic architecture": [
    { name: "Monolithic apps", glyph: "panel", detail: "Engineering and maintaining integrated application architectures." },
  ],
  "Reusable components": [
    { name: "Reusable UI", glyph: "blocks", detail: "Reusable, optimized components that support maintainability across applications.", projectIds: ["wealth-studio", "peseva"] },
  ],
  Highcharts: [
    { name: "Highcharts", logo: "highcharts.svg", detail: "Dynamic charts and data-driven monitoring interfaces.", projectIds: ["cavisson"] },
  ],
  "PDF generation": [
    { name: "PDF generation", glyph: "file", detail: "Generating document outputs from application workflows." },
  ],
  "Design systems": [
    { name: "Design systems", glyph: "palette", detail: "Consistent components, tokens and interface conventions for maintainable products." },
  ],
  "Node.js (foundational)": [
    { name: "Node.js (foundational)", logo: "nodejs.svg", detail: "Foundational backend knowledge; I am continuing to deepen Node.js skills." },
  ],
  "REST APIs": [
    { name: "REST APIs", glyph: "network", detail: "Integrating backend services and typed data into frontend application journeys.", projectIds: ["wealth-studio", "credit-memo", "cavisson"] },
  ],
  "OAuth & JWT": [
    { name: "OAuth", logo: "oauth.svg", detail: "Authorization concepts and application authentication flows." },
    { name: "JWT", logo: "jwt.svg", detail: "Token-based authentication concepts." },
  ],
  "OpenAPI / Swagger": [
    { name: "OpenAPI", logo: "openapi.svg", detail: "Structured API descriptions and integration contracts." },
    { name: "Swagger", logo: "swagger.svg", detail: "Understanding and working with documented API endpoints." },
  ],
  "API Gateway": [
    { name: "API Gateway", glyph: "network", detail: "API routing and gateway architecture concepts." },
  ],
  SQL: [
    { name: "SQL", glyph: "database", detail: "Relational database concepts in enterprise and core banking environments.", projectIds: ["hancock-whitney"] },
  ],
  "Core Java (OOP)": [
    { name: "Core Java", logo: "java.svg", detail: "Object-oriented Java fundamentals and experience in a Java/J2EE banking environment.", projectIds: ["hancock-whitney"] },
  ],
  "AWS EC2, S3, RDS": [
    { name: "AWS EC2", logo: "aws-ec2.svg", detail: "AWS compute and infrastructure concepts." },
    { name: "AWS S3", logo: "aws-s3.svg", detail: "AWS object storage concepts." },
    { name: "AWS RDS", logo: "aws-rds.svg", detail: "AWS managed relational database concepts." },
  ],
  "ELB & Auto Scaling": [
    { name: "AWS ELB", logo: "aws-elb.svg", detail: "Load balancing and distributing traffic across services." },
    { name: "Auto Scaling", glyph: "scaling", detail: "Elastic infrastructure and scaling concepts." },
  ],
  "Jenkins / CI/CD": [
    { name: "Jenkins", logo: "jenkins.svg", detail: "Build automation and application delivery pipelines.", projectIds: ["hancock-whitney"] },
    { name: "CI/CD", glyph: "workflow", detail: "Build, testing, release and deployment workflows.", projectIds: ["wealth-studio", "hancock-whitney"] },
  ],
  Docker: [
    { name: "Docker", logo: "docker.svg", detail: "Container-based application packaging and delivery." },
  ],
  NGINX: [
    { name: "NGINX", logo: "nginx.svg", detail: "Web serving and reverse proxy concepts." },
  ],
  OpenShift: [
    { name: "OpenShift", logo: "openshift.svg", detail: "Application deployment in an enterprise container platform.", projectIds: ["hancock-whitney"] },
  ],
  Git: [
    { name: "Git", logo: "git.svg", detail: "Version control and collaborative development workflows." },
  ],
  Vitest: [
    { name: "Vitest", logo: "vitest.svg", detail: "Modern JavaScript and TypeScript unit testing." },
  ],
  Playwright: [
    { name: "Playwright", logo: "playwright.svg", detail: "Browser automation and end-to-end testing." },
  ],
  SonarQube: [
    { name: "SonarQube", logo: "sonarqube.svg", detail: "Static code analysis and quality checks." },
  ],
  BlackDuck: [
    { name: "BlackDuck", glyph: "check", detail: "Software composition analysis and dependency security checks." },
  ],
  "Code reviews": [
    { name: "Code reviews", glyph: "review", detail: "Engineering collaboration, maintainability and implementation quality." },
  ],
  "Agile / Scrum": [
    { name: "Agile / Scrum", glyph: "checklist", detail: "Iterative planning, collaboration and team delivery." },
  ],
  "Jira / Confluence": [
    { name: "Jira", logo: "jira.svg", detail: "Work tracking and delivery coordination." },
    { name: "Confluence", logo: "confluence.svg", detail: "Team documentation and knowledge sharing." },
  ],
  "GitHub Copilot": [
    { name: "GitHub Copilot", logo: "githubcopilot.svg", detail: "AI-assisted requirement analysis, implementation and spec-driven delivery.", projectIds: ["wealth-studio"] },
  ],
  Devin: [
    { name: "Devin", logo: "devin.svg", detail: "AI-assisted planning and development within spec-driven engineering workflows.", projectIds: ["wealth-studio"] },
  ],
  "Spec-driven development": [
    { name: "Spec-driven development", glyph: "file", detail: "Translate requirements into implementation plans and verifiable acceptance criteria.", projectIds: ["wealth-studio"] },
  ],
  "Prompt engineering": [
    { name: "Prompt engineering", glyph: "message", detail: "Write structured prompts for AI-assisted engineering tasks." },
  ],
};

const categoryLabels: Record<string, string> = {
  code: "Frontend",
  layers: "Architecture",
  server: "Backend",
  cloud: "Cloud & DevOps",
  check: "Quality",
  spark: "AI",
};

export type SkillItem = SkillDefinition & {
  id: string;
  source: string;
  category: string;
  logoUrl?: string;
  glyph: SkillGlyph;
};

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const skillSections = skills.map((group, groupIndex) => ({
  id: group.icon,
  title: group.title,
  filter: categoryLabels[group.icon] ?? group.title,
  glyph: group.icon as SkillGlyph,
  items: group.items.flatMap((source, itemIndex) => {
    const entries: readonly SkillDefinition[] = logoBySkill[source] ?? [{ name: source }];
    return entries.map((item, index): SkillItem => ({
      ...item,
      id: `${groupIndex}-${itemIndex}-${index}`,
      source,
      category: group.title,
      glyph: item.glyph ?? (group.icon as SkillGlyph),
      logoUrl: item.logo ? `${basePath}/assets/skills/${item.logo}` : undefined,
    }));
  }),
}));

export const skillItemCount = skillSections.reduce((sum, section) => sum + section.items.length, 0);
