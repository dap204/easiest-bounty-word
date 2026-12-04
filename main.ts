// The Easiest Bounty in the World: the entry is exactly one word.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const THE_ONE_WORD = "Sonder";
const OUTPUT_PATH = "/output/entry.txt";

function writeEntry(): void {
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  // No trailing newline: the file holds the one word and nothing else.
  writeFileSync(OUTPUT_PATH, THE_ONE_WORD, "utf8");
}

writeEntry();
