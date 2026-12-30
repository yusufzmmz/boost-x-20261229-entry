// Boost-x entry program: hand the post list to the grader unchanged.
// The four quote posts on X are the entry; this file only copies POSTS.json
// from the repository root into the output directory and exits cleanly.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const repoDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const source = join(repoDir, "POSTS.json");
const target = join(outDir, "POSTS.json");

const parsed = JSON.parse(readFileSync(source, "utf8")) as { posts?: unknown };
if (!Array.isArray(parsed.posts) || parsed.posts.length < 1 || parsed.posts.length > 4) {
  throw new Error("POSTS.json must list between one and four post addresses");
}
mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);
