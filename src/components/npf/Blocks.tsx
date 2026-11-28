import type { ReactElement } from "react";
import type { Block, LayoutEntry } from "@/lib/posts";
import { TextBlock } from "./TextBlock";
import Image from "next/image";

function ImageBlock({ block }: { block: Block }) {
  const m = block.media?.[0];
  if (!m) return null;
  const img = (
    <Image src={m.url} width={m.width} height={m.height} alt={block.alt_text ?? ""} loading="lazy" />
  );
  return (
    <figure className="npf-image">
      {block.attribution?.url ? <a href={block.attribution.url}>{img}</a> : img}
      {block.caption && <figcaption>{block.caption}</figcaption>}
    </figure>
  );
}

function LinkBlock({ block }: { block: Block }) {
  return (
    <a className="npf-link" href={block.url} rel="noopener noreferrer">
      {block.poster?.[0] && <Image src={block.poster[0].url} alt="" loading="lazy" />}
      <strong>{block.title ?? block.url}</strong>
      {block.description && <span>{block.description}</span>}
    </a>
  );
}

function MediaBlock({ block }: { block: Block }) {
  const poster = block.poster?.[0]?.url;
  // tumblr-hosted file (mirrored locally by the ingest script)
  if (block.media?.url) {
    return block.type === "audio" ? (
      <figure className="npf-audio">
        {(block.title || block.artist) && (
          <figcaption>{[block.title, block.artist].filter(Boolean).join(" · ")}</figcaption>
        )}
        <audio controls preload="none" src={block.media.url} />
      </figure>
    ) : (
      <video controls preload="none" poster={poster} src={block.media.url}
             width={block.media.width} height={block.media.height} />
    );
  }
  // third-party embed use iframe url
  if (block.embed_iframe?.url) {
    return (
      <iframe className="npf-embed" src={block.embed_iframe.url}
              width={block.embed_iframe.width} height={block.embed_iframe.height}
              loading="lazy" allowFullScreen
              sandbox="allow-scripts allow-same-origin allow-popups allow-presentation" />
    );
  }
  return block.url ? <a href={block.url}>{block.title ?? block.url}</a> : null;
}

function PollBlock({ block }: { block: Block }) {
  return (
    <div className="npf-poll">
      <strong>{block.question}</strong>
      <ul>{block.answers?.map((a: any, i: number) => <li key={i}>{a.answer_text}</li>)}</ul>
    </div>
  );
}

function SingleBlock({ block }: { block: Block }) {
  switch (block.type) {
    case "text": return <TextBlock block={block} />;
    case "image": return <ImageBlock block={block} />;
    case "link": return <LinkBlock block={block} />;
    case "audio":
    case "video": return <MediaBlock block={block} />;
    case "poll": return <PollBlock block={block} />;
    default:
      if (process.env.NODE_ENV !== "production") console.warn("unhandled NPF block", block.type);
      return null;
  }
}

// renders blocks in order, wrapping runs of list items in <ul>/<ol>.
function BlockRun({ blocks }: { blocks: Block[] }) {
  const out: ReactElement[] = [];
  for (let i = 0; i < blocks.length; i++) {
    const sub = blocks[i].subtype;
    if (sub === "ordered-list-item" || sub === "unordered-list-item") {
      const items: Block[] = [];
      while (i < blocks.length && blocks[i].subtype === sub) items.push(blocks[i++]);
      i--;
      const List = sub === "ordered-list-item" ? "ol" : "ul";
      out.push(<List key={i}>{items.map((b, j) => <TextBlock key={j} block={b} />)}</List>);
    } else {
      out.push(<SingleBlock key={i} block={blocks[i]} />);
    }
  }
  return <>{out}</>;
}

export function Blocks({ content, layout = [] }: { content: Block[]; layout?: LayoutEntry[] }) {
  const ask = layout.find((l) => l.type === "ask");
  const rows = layout.find((l) => l.type === "rows");
  const askSet = new Set<number>(ask?.blocks ?? []);

  // Asks: the listed blocks are the question, shown in a box with who asked.
  const askEl = ask && (
    <div className="npf-ask">
      <p className="npf-ask-from">
        {ask.attribution?.blog?.name ? `${ask.attribution.blog.name} asked:` : "Anonymous asked:"}
      </p>
      <BlockRun blocks={ask.blocks.map((i: number) => content[i])} />
    </div>
  );

  // rows: images placed side by side. Blocks not mentioned in any row are
  // rendered on their own, in order.
  if (rows?.display) {
    const inRow = new Set<number>(rows.display.flatMap((r: any) => r.blocks));
    const rest = content.map((b, i) => ({ b, i })).filter(({ i }) => !inRow.has(i) && !askSet.has(i));
    // truncate_after = the last block shown before a "keep reading" break;
    return (
      <>
        {askEl}
        {rows.display.map((r: any, k: number) => (
          <div key={k} className="npf-row" style={{ display: "flex", gap: 4 }}>
            {r.blocks.filter((i: number) => !askSet.has(i)).map((i: number) => (
              <SingleBlock key={i} block={content[i]} />
            ))}
          </div>
        ))}
        <BlockRun blocks={rest.map(({ b }) => b)} />
      </>
    );
  }

  return (
    <>
      {askEl}
      <BlockRun blocks={content.filter((_, i) => !askSet.has(i))} />
    </>
  );
}
