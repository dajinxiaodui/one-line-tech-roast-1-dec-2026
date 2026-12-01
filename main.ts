// Entry for u-hamsyh-one-line-tech-roast-9db19b54: writes one short
// tech roast to /output/entry.txt. Deterministic, no network, no randomness.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { strict as assert } from "node:assert";

// One original line roasting AI: it sets up the familiar hallucinated
// citation, then snaps the joke somewhere unexpected — the model does not
// apologise or retract, it volunteers to peer-review its own fiction,
// which is exactly the kind of confident nonsense the roast is about.
const line =
  "My AI cited a paper that doesn't exist, then offered to peer-review it.";

// Gate: entry.txt must be UTF-8 text of 1 to 160 characters, not only
// whitespace - an entry outside the gate is never judged.
assert.ok(line.length >= 1 && line.length <= 160, `entry.txt gate is 1-160 characters; this roast is ${line.length} characters`);
assert.ok(line.trim().length > 0, "entry.txt gate requires non-whitespace text");
assert.ok(!line.includes("\n"), "entry.txt gate requires a single line");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line + "\n", "utf8");

// Read the file back and verify it holds exactly the entry line: a
// silent short write or a stray character would otherwise go unnoticed.
const written = readFileSync(outPath, "utf8");
assert.equal(written, line + "\n", "entry.txt does not round-trip the entry line");
console.error(`wrote ${line.length}-character entry to ${outPath}`);
