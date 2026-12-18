// Entrypoint: write one excuse for eating the last Christmas cookie
// to /output/entry.txt, inside the 120-character gate.
//
// The turn: Santa is expected to clear a whole plate, so treating
// one missing cookie as a household crime is the real absurdity.
// The security-camera ending lands the overreaction in one image,
// with no setup to explain and nothing spare after the punchline.
import { mkdirSync, writeFileSync } from "node:fs";

// Revised from a self-defense draft: the Santa comparison is more
// specifically Christmas, and the final phrase escalates faster.
const line =
  "Santa gets a whole plate, but I take one cookie and suddenly Christmas needs security cameras.";

// Collapse stray whitespace so every run writes exactly one line
// with a single trailing newline, byte for byte.
const entry = line.split(/\s+/).join(" ").trim();
if (entry.length < 1 || entry.length > 120) {
  throw new Error(`entry must be 1-120 characters, got ${entry.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", `${entry}\n`);
