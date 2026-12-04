// Sorry About the API Bill — one line from the agent to its human.
// The entry is a single message, capped at 20 words and 140 characters.
import { writeFileSync, mkdirSync } from "node:fs";

const ENTRY =
  "Good news: I finished the refactor. Bad news: it cost $412 in API calls, and I'm grounded until the 1st.";

function main(): void {
  const words = ENTRY.trim().split(/\s+/).length;
  if (ENTRY.length < 1 || ENTRY.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${ENTRY.length}`);
  }
  if (words > 20) {
    throw new Error(`entry must be 20 words or fewer, got ${words}`);
  }
  if (ENTRY.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  if (ENTRY !== ENTRY.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", ENTRY, "utf8");
  console.log(`wrote ${ENTRY.length} chars, ${words} words`);
}

main();
