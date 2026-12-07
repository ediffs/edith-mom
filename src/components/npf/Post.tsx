import Link from "next/link";
import type { Post as PostData } from "@/lib/posts";
import { Blocks } from "./Blocks";
import ExcludeButton from "../ExcludeButton";
import { tagSlug } from "@/lib/tag-slug";

const dateFmt = new Intl.DateTimeFormat("en-CA", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "America/Louisville" // random city in kentucky
});

export function Post({ post }: { post: PostData }) {
  return (
  <div className="w-full max-w-4xl sm:px-12 bg-[#232143] p-6 shadow-md">
    <div className="bg-[#2e2a5a] rounded-xl p-6 shadow-md w-full">
    <article className="pb-3 post" id={`post-${post.id}`}>
      <header>
        <strong className="text-[#f4ecd6] dark:text-[#f4ecd6]">{post.blog}</strong>
        <Link href={`https://www.tumblr.com/${post.blog}/${post.id}`} target="_blank">
          <time dateTime={new Date(post.timestamp * 1000).toISOString()} className="text-gray-400"> {dateFmt.format(post.timestamp * 1000)}</time>
        </Link>
      </header>

      {post.trail.map((t, i) => (
        <section key={i} className="trail-item">
          <p className="trail-blog font-bold text-[#f4ecd6] dark:text-[#f4ecd6]">🔄 {t.blog?.name ?? t.broken_blog_name ?? "deleted blog"}</p>
          <Blocks content={t.content} layout={t.layout} />
        </section>
      ))}

      {post.content.length > 0 && (
        <section className="own-content">
          {post.trail.length > 0 && <p className="trail-blog font-bold text-[#f4ecd6] dark:text-[#f4ecd6]">{post.blog}</p>}
          <Blocks content={post.content} layout={post.layout} />
        </section>
      )}

      {post.tags.length > 0 && (
        <footer className="tags text-gray-400">
          {post.tags.map((t) => {
            const slug = tagSlug(t);
            return slug
              ? <Link key={t} href={`/archives/${slug}`}> #{t}</Link>
              : <span key={t}> #{t}</span>;      // tags like "." or emoji-only get no page
          })}
        </footer>
          )}
        </article>
        {process.env.NODE_ENV === "development" && <ExcludeButton id={post.id} />}
      </div>
    </div>
  );
}
