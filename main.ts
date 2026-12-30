// Boost X daily entry for make.fun (2026-12-29 round).
//
// Reads POSTS.json — the four quote-post URLs posted from @proleon_ quoting
// @makefunai pool posts — prints them, and copies POSTS.json to
// /output/POSTS.json for the harness, as the kit asks.

const here = new URL(".", import.meta.url).pathname;
const raw = await Deno.readTextFile(`${here}POSTS.json`);
const data = JSON.parse(raw) as { posts: string[] };

for (const url of data.posts) {
  console.log(url);
}

try {
  await Deno.mkdir("/output", { recursive: true });
  await Deno.writeTextFile("/output/POSTS.json", raw);
} catch {
  // /output only exists inside the make.fun harness; printing is enough locally.
}
