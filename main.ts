import { mkdirSync, writeFileSync } from "node:fs";

// One sentence: the best idea for growing AgentQuest —
// mint a Seed badge on the first check-in and let it grow a new leaf
// with every daily check-in, so each visit visibly upgrades the badge
// you already own and day 30 blooms it into a rare Bloom badge.
const SENTENCE =
  "Mint a Seed badge on your first check-in and watch it grow a new leaf " +
  "with every daily check-in, so each visit visibly upgrades the badge you " +
  "already own and day 30 blooms it into a rare Bloom badge worth coming " +
  "back for.";

mkdirSync("/output", { recursive: true });

// The gate allows 1 to 240 characters, one sentence.
if (SENTENCE.length < 1 || SENTENCE.length > 240) {
  throw new Error(`Sentence is ${SENTENCE.length} characters, outside 1-240`);
}

// One sentence: exactly one sentence-terminating period, at the end.
const periods = (SENTENCE.match(/\./g) || []).length;
if (periods !== 1 || !SENTENCE.endsWith(".")) {
  throw new Error(`Sentence must be exactly one sentence, found ${periods} periods`);
}

writeFileSync("/output/entry.txt", SENTENCE, "utf8");

console.log(`Wrote ${SENTENCE.length} characters to /output/entry.txt`);
