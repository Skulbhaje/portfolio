import type { Metadata } from "next";
import EngineeringGuide from "@/components/engineering-guide";
import { PageHeading } from "@/components/ui";

export const metadata: Metadata = { title: "Engineering" };

export default function Page() {
  return (
    <>
      <PageHeading
        title="Inside the portfolio"
        eyebrow="ENGINEERING GUIDE"
        description="A practical tour of the technology, structure, and engineering practices behind this site."
      >
        <div className="engineering-heading-badges">
          <span>Static-first</span>
          <span>Typed content</span>
          <span>Verified workflow</span>
        </div>
      </PageHeading>
      <EngineeringGuide />
    </>
  );
}
