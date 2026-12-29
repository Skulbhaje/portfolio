import type { ArticleBlock, ArticleSection } from "@/content/articles";

function ArticleContentBlock({ block }: { block: ArticleBlock }) {
  switch (block.type) {
    case "paragraph":
      return <p>{block.text}</p>;
    case "code":
      return (
        <figure className="article-code">
          <figcaption>{block.label}</figcaption>
          <pre dir="ltr" translate="no" className="notranslate"><code>{block.text}</code></pre>
        </figure>
      );
    case "list": {
      const List = block.ordered ? "ol" : "ul";
      return <List className="article-list-block">{block.items.map((item, index) => <li key={index}>{item}</li>)}</List>;
    }
    case "flow":
      return (
        <figure className="article-flow">
          <figcaption>{block.label}</figcaption>
          <ol>
            {block.steps.map((step, index) => (
              <li key={index}>
                <div><strong>{step.title}</strong><span>{step.description}</span></div>
              </li>
            ))}
          </ol>
        </figure>
      );
    case "links":
      return (
        <ul className="article-reference-list">
          {block.items.map((link) => <li key={link.href}><a href={link.href}>{link.label}</a></li>)}
        </ul>
      );
  }
}

export default function ArticleSectionContent({ section }: { section: ArticleSection }) {
  return (
    <>
      <p>{section.body}</p>
      {section.blocks?.map((block, index) => <ArticleContentBlock key={index} block={block} />)}
    </>
  );
}
