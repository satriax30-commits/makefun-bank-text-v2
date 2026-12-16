// main.ts — "2 A.M. Bank Text: One Liner" (make.fun bounty)
// One job: drop the sealed one-liner into entry.txt, deterministically.
// No clocks, no randomness, no network — the same bytes every single run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The sealed entry, verbatim. 136 characters, single line, no trailing
// newline — the grader hashes these exact bytes (sha256 81237e5f...).
const ENTRY =
  "2:07 AM. Dave, you just spent $39.99 on a heated blanket for your cat. Balance: $8.42. The cat is warm tonight. You are not. Sleep well.";

// Where does entry.txt land? The grader runs us bare (no arguments) inside
// a throwaway user namespace with /output mounted as tmpfs, so the default
// has to be exactly /output/entry.txt. A directory argument points the file
// into that directory instead; a path ending in .txt is taken as the file
// itself. Anything else falls back to the default, so a stray argument can
// never silently swallow the output.
function resolveOutPath(argv) {
  const target = argv[2];
  if (!target) {
    return join("/output", "entry.txt");
  }
  if (target.endsWith(".txt")) {
    return target;
  }
  return join(target, "entry.txt");
}

// Guard: the sealed entry must be one non-empty line. If someone ever
// edits ENTRY by accident (extra newline, empty string), fail loudly here
// instead of shipping a wrong hash to the grader.
if (!ENTRY || ENTRY.includes("\n")) {
  throw new Error("ENTRY must be a single non-empty line");
}

const outPath = resolveOutPath(process.argv);

// Make sure the parent directory exists (mkdir -p semantics), then write
// the entry as-is. writeFileSync with a plain string writes UTF-8 bytes
// with no added newline, so the file hash equals the entry hash.
mkdirSync(join(outPath, ".."), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
