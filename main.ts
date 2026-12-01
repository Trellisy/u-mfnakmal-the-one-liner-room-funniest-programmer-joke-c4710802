import { mkdirSync, writeFileSync } from "node:fs";

// The One-Liner Room: Funniest Programmer Joke — one line, 1–140 characters.
// Setup: telling code to fail gracefully, the textbook advice.
// Payoff: it failed, then sent a calendar invite to discuss it — the code
// behaves like a passive-aggressive coworker, a twist from an angle the
// reader does not see coming, and every word earns its place.
const LINE =
  "I told my code to fail gracefully. It failed, then sent me a calendar invite to discuss it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
