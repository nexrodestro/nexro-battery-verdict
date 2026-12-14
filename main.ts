import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The battery's verdict, deadpan: one specific detail from an
// ordinary night does all the work, no stacked complaints.
const line = "You plugged me in last night, minus the wall; I'm at 3%.";

// Gate self-check: 1-200 chars, one line, at most 25 words.
const words = line.trim().split(/\s+/).length;
if (line.length < 1 || line.length > 200) {
  throw new Error(`entry length ${line.length} outside 1-200`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (words > 25) {
  throw new Error(`entry has ${words} words, over the 25-word cap`);
}
if (line.length !== 56) {
  throw new Error(`expected the 56-character verdict, got ${line.length}`);
}

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
// No trailing newline: the file is exactly the 56-byte line.
writeFileSync(out, line, "utf8");
