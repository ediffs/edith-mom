import sanitizeHtml from "sanitize-html";
import type { Block } from "@/lib/posts";

export function HtmlBlock({ block }: { block: Block }) {
  const clean = sanitizeHtml(String(block.html ?? ""), {
    allowedTags: [
      "p", "br", "hr", "a", "b", "strong", "i", "em", "u", "s", "strike", "small", "sub", "sup",
      "blockquote", "ul", "ol", "li", "h1", "h2", "h3", "h4", "pre", "code", "img", "figure", "figcaption",
    ],
    allowedAttributes: { a: ["href", "title"], img: ["src", "alt", "width", "height"] },
    allowedSchemes: ["https", "http", "mailto"],
    transformTags: {
      a: sanitizeHtml.simpleTransform("a", { rel: "noopener noreferrer", target: "_blank" }),
    },
  });
  return <div className="npf-html space-y-3" dangerouslySetInnerHTML={{ __html: clean }} />;
}
