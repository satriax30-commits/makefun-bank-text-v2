// 2 A.M. Bank Text: One Liner (v2 leaf) — make.fun entry.
// The bank account speaks in the first person, in its own voice, at 2:07 AM,
// right after an impulse purchase. Node 22 stdlib only, fully deterministic:
// the same bytes are written on every run.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

// The entry: one line, first-person as the account (never the word "bank").
// Beats: 2:07 AM timestamp, name Dave, $39.99 heated blanket for the cat,
// $8.42 balance, and the turn — the cat is warm tonight, you are not.
// (v1 leaf died on an EISDIR crash: resolveOutPath returned "/output" as a
// file when run without argv[2]. This leaf defaults to /output/entry.txt.)
const ENTRY =
  "2:07 AM. Dave, you just spent $39.99 on a heated blanket for your cat. Balance: $8.42. The cat is warm tonight. You are not. Sleep well.";

function resolveOutPath(argv: string[]): string {
  const arg = argv[2];
  if (!arg) return join("/output", "entry.txt");
  if (arg.endsWith(".txt")) return resolve(arg);
  return join(resolve(arg), "entry.txt");
}

const outPath = resolveOutPath(process.argv);
mkdirSync(join(outPath, ".."), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");

// Read-back self-check: the sealed gate is 1–179 characters, one line,
// not only whitespace. Fail loudly instead of shipping a bad artifact.
const written = readFileSync(outPath, "utf8");
const chars = [...written].length;
if (chars < 1 || chars > 179) {
  throw new Error(`entry is ${chars} characters, gate is 1-179`);
}
if (written.trim().length === 0 || written.includes("\n")) {
  throw new Error("entry must be a single non-blank line");
}
if (written !== ENTRY) {
  throw new Error("read-back mismatch: entry.txt differs from ENTRY");
}
console.log(`wrote ${outPath} (${chars} chars, ${Buffer.byteLength(written)} bytes)`);
