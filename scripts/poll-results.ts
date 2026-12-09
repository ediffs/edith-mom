import { Block, StoredPost, loadPosts, sleep, DELAY_MS } from "./ingest";

function pollHasEnded(poll: Block): boolean {
  const started = poll.timestamp ?? (poll.created_at ? Date.parse(poll.created_at) / 1000 : 0);
  const length = poll.settings?.expire_after ?? 7 * 24 * 60 * 60; // 7 days
  return started > 0 && started + length < Date.now() / 1000;
}

async function addPollResults(post: StoredPost) {
  // results are looked up under whichever post originally had the poll.
  const sources = [
    { blog: post.blog, id: post.id, blocks: post.content },
    ...post.trail.map((t: any) => ({ blog: t.blog?.name, id: t.post?.id, blocks: t.content ?? [] })),
  ];

  for (const { blog, id, blocks } of sources) {
    if (!blog || !id) continue;
    for (const poll of blocks) {
      if (poll.type !== "poll" || poll.results_checked || !pollHasEnded(poll)) continue;

      const url = `https://api.tumblr.com/v2/polls/${blog}/${id}/${poll.client_id}/results?api_key=${API_KEY}`;
      try {
        const res = await fetch(url);
        if (res.ok) {
          const json = await res.json();
          if (json.response?.results) poll.results = json.response.results;
          poll.results_checked = true; // only mark done on success
        } else {
          console.warn(`  poll results for ${blog}/${id}: HTTP ${res.status}`);
          if (res.status === 404) poll.results_checked = true; // post or poll is gone
        }
      } catch (err) {
        console.warn(`poll results for ${blog}/${id}: ${(err as Error).message}`);
      }
      await sleep(DELAY_MS);
    }
  }
}

async function main() {
  const posts = await loadPosts();

  for (const post of posts) {
    for (const block of post.content) { // for each block
      if (block.type !== "poll") continue;
      await addPollResults(post);
    }
  }

}

async function main() {
  const known = new Map((await loadPosts()).map((p) => [p.id, p]));
  // remove unwanted
  for (const [id, p] of known) if (!keep({ id_string: id, tags: p.tags, trail: p.trail })) known.delete(id);

  const failed: string[] = [];

    const before = new Set(known.keys());
    try {
      await ingestBlog(blog, known);
    } catch (err) {
      console.error(`${blog}: FAILED: ${(err as Error).message}`);
      failed.push(blog);
      // drop this blog's partial results
      for (const id of known.keys()) if (!before.has(id)) known.delete(id);
    }
    // save after every blog so a crash never loses finished work
    await savePosts(known);
  }

  if (failed.length) {
    console.error(`\nfailed blogs: ${failed.join(", ")}`);
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
