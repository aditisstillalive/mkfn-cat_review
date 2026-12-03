// One-Star Review, Written by the Cat — make.fun entry.
// Writes a house cat's one-star review of its owner's work-from-home setup to /output/entry.txt.
// Gate: UTF-8, 1 to 130 characters, not only white space. Brief: roughly 20 words.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "One star. Nine tiny humans live in his laptop; he talks to them all day, but I sit on them once and I'm 'unprofessional.'";

const MAX_CHARS = 130;
const MAX_WORDS = 24; // "roughly 20 words"

function checkGate(text: string): void {
  const chars = [...text].length;
  const words = text.trim().split(/\s+/).length;
  if (text.trim().length === 0) throw new Error("review is only white space");
  if (chars > MAX_CHARS) throw new Error(`review is ${chars} chars; gate allows ${MAX_CHARS}`);
  if (words > MAX_WORDS) throw new Error(`review is ${words} words; brief wants about 20`);
  if (/[\r\n]/.test(text)) throw new Error("review must be one line");
}

checkGate(REVIEW);
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), REVIEW, "utf8");
console.log(`wrote ${[...REVIEW].length} chars, ${REVIEW.trim().split(/\s+/).length} words`);
