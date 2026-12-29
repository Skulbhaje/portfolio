import Link from "next/link";
import { notFound } from "next/navigation";
import { articles } from "@/content/articles";
import ArticleSectionContent from "@/components/article-content";
import { profile } from "@/content/profile";
import { ButtonLink, Tags } from "@/components/ui";
import { ArrowLeft, Code2 } from "lucide-react";
export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return { title: articles.find((a) => a.slug === slug)?.title ?? "Article" };
}
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  if (!a) notFound();
  return (
    <article className="article-detail container section">
      <Link className="text-link" href="/writing/">
        <ArrowLeft size={17} /> All notes
      </Link>
      <div className="article-hero">
        <Tags items={[a.category]} />
        <h1>{a.title}</h1>
        <p>{a.summary}</p>
        <div className="muted">
          {profile.name} · Portfolio draft · {a.minutes} min read
        </div>
      </div>
      <div className="article-cover">
        <Code2 size={54} />
        <div>
          <p className="eyebrow">{a.category}</p>
          <h2>{a.title}</h2>
        </div>
        <div className="cover-pattern" />
      </div>
      <div className="article-prose">
        <aside className="card">
          <h3>In this note</h3>
          {a.sections.map((s, i) => (
            <a key={s.title} href={"#section-" + i}>
              {s.title}
            </a>
          ))}
        </aside>
        {a.sections.map((s, i) => (
          <section id={"section-" + i} key={s.title}>
            <h2>{s.title}</h2>
            <ArticleSectionContent section={s} />
          </section>
        ))}
        <p className="disclaimer">
          This original note was prepared as draft portfolio content for review.
        </p>
      </div>
      <ButtonLink href="/writing/">Back to notes</ButtonLink>
    </article>
  );
}
