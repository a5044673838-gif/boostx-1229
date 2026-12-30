// boostx-1229 — validator and copier for the make.fun daily Boost X entry.
//
// What this program does, in plain terms:
//   1. It reads POSTS.json from the bot directory.
//   2. It checks the file has exactly the shape the contest expects:
//      a single "posts" key holding exactly four quote-post URLs,
//      each pointing at a status from the ibx1112599 account,
//      with no repeats.
//   3. If everything checks out, it copies the file byte-for-byte
//      into the output directory, creating that directory if needed.
//
// It uses only the Node 22 standard library and never touches the
// network, so it is safe to run in a sealed sandbox. Any problem is
// reported on stderr with a human-readable reason and exit code 1;
// success is quiet apart from a short confirmation and exit code 0.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Directory that holds the input POSTS.json. The contest harness sets
// MAKEFUN_BOT_DIR; locally we fall back to /bot as documented.
const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";

// Directory the validated file is copied into. Same idea: the harness
// sets MAKEFUN_OUTPUT_DIR, otherwise /output is the default home.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Every entry must be an https status URL for this one account, with a
// purely numeric status id. Anchored at both ends so nothing sneaks in.
const STATUS_PATTERN = /^https:\/\/x\.com\/ibx1112599\/status\/\d+$/;

// Small helper so every failure path behaves identically: explain the
// problem on stderr, then exit non-zero so callers notice.
function fail(reason: string): never {
  console.error(`boostx-1229: ${reason}`);
  process.exit(1);
}

// Read the raw bytes first. We keep them untouched because the copy we
// emit later must be byte-identical to the input, formatting included.
const inputPath = join(botDir, "POSTS.json");
let raw: Buffer;
try {
  raw = readFileSync(inputPath);
} catch {
  fail(`could not read ${inputPath}`);
}

// Parse the JSON. A syntax error here means the entry is malformed,
// so we stop before doing anything else.
let parsed: unknown;
try {
  parsed = JSON.parse(raw.toString("utf8"));
} catch {
  fail("POSTS.json is not valid JSON");
}

// The top level must be a plain object — not an array, not a string,
// not null — because we are about to inspect its keys.
if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
  fail("POSTS.json must contain a JSON object");
}

// Exactly one key, and that key must be "posts". Extra keys usually
// mean someone pasted the wrong file, so they are rejected outright.
const keys = Object.keys(parsed as Record<string, unknown>);
if (keys.length !== 1 || keys[0] !== "posts") {
  fail('POSTS.json must have a single "posts" key');
}

const posts = (parsed as Record<string, unknown>).posts;

// The value must be an array of exactly four entries: this round of
// Boost X asks for four quote posts, no more and no fewer.
if (!Array.isArray(posts)) {
  fail('"posts" must be an array');
}
if (posts.length !== 4) {
  fail(`"posts" must contain exactly 4 entries, found ${posts.length}`);
}

// Validate each entry in turn: it has to be a string, and it has to
// match the status URL pattern for the ibx1112599 account.
for (const entry of posts) {
  if (typeof entry !== "string") {
    fail("every entry in \"posts\" must be a string");
  }
  if (!STATUS_PATTERN.test(entry)) {
    fail(`entry is not an ibx1112599 status URL: ${entry}`);
  }
}

// Duplicates would waste a slot and look like padding — the same quote
// post counted twice helps nobody — so all four URLs must be distinct.
if (new Set(posts).size !== posts.length) {
  fail('"posts" must not contain duplicates');
}

// Validation passed. Make sure the output directory exists, then copy
// the original bytes across unchanged.
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "POSTS.json");
writeFileSync(outputPath, raw);

console.log(`boostx-1229: validated 4 posts, wrote ${outputPath}`);
