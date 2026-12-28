import { PageHeading } from "@/components/ui";
import About from "@/components/about";
export const metadata = { title: "About" };
export default function Page() {
  return (
    <>
      <PageHeading
        title="About me"
        eyebrow="THE ENGINEER BEHIND THE WORK"
        description="How I work, what I build, and the experience that shapes my approach."
      />
      <About />
    </>
  );
}
