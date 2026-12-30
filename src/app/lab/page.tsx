import { ArrowUpRight } from "lucide-react";
import Lab from "@/components/lab";
import { ButtonLink, PageHeading } from "@/components/ui";

export const metadata = { title: "Lab" };

export default function Page() {
  return (
    <>
      <PageHeading
        title="The Lab"
        eyebrow="BUILD · TEST · EXPERIMENT"
        description="A live space for exploring design systems, frontend patterns and interactive components."
      />
      <Lab />
      <section className="container section">
        <div className="lab-engineering-guide">
          <div>
            <p className="eyebrow">HOW THIS SITE IS BUILT</p>
            <h2>Explore the engineering behind this portfolio</h2>
            <p>
              See the technologies, project structure, SDD workflow, and
              validation and deployment practices behind the site.
            </p>
          </div>
          <ButtonLink href="/engineering/" primary>
            Read the engineering guide <ArrowUpRight size={17} />
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
