// The Funniest Excuse for Missing a Meeting
// One sentence, spoken to the boss, admitting the forgetfulness
// with a twist: the mind attended, the body never got the memo.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The apology opener: direct, sheepish, addressed to the boss —
// and it names the meeting, so the excuse is unmistakably on-topic.
function opening(): string {
  return "Sorry boss, I attended the meeting in my head";
}

// The punchline: the rest of the employee was left behind.
function twist(): string {
  return "and forgot to bring the rest of me.";
}

// Assemble the full excuse as a single crisp sentence.
function buildExcuse(): string {
  return `${opening()} ${twist()}`;
}

// Competition form rules: 1-150 characters, at most 20 words.
function validate(line: string): void {
  const words = line.trim().split(/\s+/).filter(Boolean);
  if (line.length < 1 || line.length > 150) {
    throw new Error(`entry must be 1-150 chars, got ${line.length}`);
  }
  if (words.length > 20) {
    throw new Error(`entry must be at most 20 words, got ${words.length}`);
  }
}

const line = buildExcuse();
validate(line);

// Write to the grader-provided output directory, defaulting to /output.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");

console.log(line);
