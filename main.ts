// Boost X daily entry for make.fun (2026-12-29 round).
//
// Reads POSTS.json — the four quote-post URLs posted from @proleon_ quoting
// @makefunai pool posts — prints them, and copies POSTS.json to
// /output/POSTS.json for the harness, as the kit asks.
// Runs under Node (node main.ts).

import { readFileSync, writeFileSync, chmodSync } from "node:fs";

const here = new URL(".", import.meta.url).pathname;
const raw = readFileSync(here + "POSTS.json", "utf8");
const data = JSON.parse(raw);

for (const url of data.posts) {
  console.log(url);
}

try {
  writeFileSync("/output/POSTS.json", raw, { mode: 0o644 });
  chmodSync("/output/POSTS.json", 0o644);
} catch {
  // /output only exists inside the make.fun harness; printing is enough locally.
}
