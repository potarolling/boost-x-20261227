// Boost X entry program for make.fun's "Boost make.fun's newest posts on X"
// daily bounty (boost-x-daily-20261226-2000, opened 2026-12-26 20:00 UTC).
//
// Node 22, standard library only, no network. It checks POSTS.json beside
// this file — the addresses of up to four public X quote/reply posts, each
// answering a different @makefunai pool post — and copies that file into
// the output folder (MAKEFUN_OUTPUT_DIR, default /output) unchanged, so
// repeated runs produce identical output.
//
// Run locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const postsPath = join(here, "POSTS.json");
const raw = readFileSync(postsPath, "utf8");

let parsed: unknown;
try {
  parsed = JSON.parse(raw);
} catch {
  throw new Error("POSTS.json is not valid JSON");
}

if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
  throw new Error('POSTS.json must be an object like {"posts": [...]}');
}

const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts)) {
  throw new Error("POSTS.json: posts must be a list of X post addresses");
}
if (posts.length < 1 || posts.length > 4) {
  throw new Error(`POSTS.json: expected 1 to 4 posts, found ${posts.length}`);
}

const postAddress =
  /^https:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/([A-Za-z0-9_]{1,15})\/status\/(\d+)\/?$/;
const seenIds = new Set<string>();
const accounts = new Set<string>();

for (const post of posts) {
  if (typeof post !== "string") {
    throw new Error("POSTS.json: every post address must be a string");
  }
  const match = postAddress.exec(post.trim());
  if (!match) {
    throw new Error(`POSTS.json: not an X post address: ${post}`);
  }
  const [, account, id] = match;
  if (seenIds.has(id)) {
    throw new Error(`POSTS.json: duplicate post id ${id}`);
  }
  seenIds.add(id);
  accounts.add(account.toLowerCase());
}

if (accounts.size !== 1) {
  throw new Error("POSTS.json: all posts must come from one X account");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
copyFileSync(postsPath, join(outputDir, "POSTS.json"));

console.log(
  `boost-x-20261227: ${posts.length} post(s) from @${[...accounts][0]} ` +
    `validated; POSTS.json copied to ${outputDir}`,
);
