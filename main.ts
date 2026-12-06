// The Funniest AI Agent Joke
// Writes exactly one original one-liner about AI agents to entry.txt.
// The joke: an agent that apologizes, invents a source, and stays
// perfectly confident — the three habits, one punchline at the end.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const joke =
  "I asked my AI agent for one fact; it apologized three times, cited a paper that doesn't exist, and delivered it all with the confidence of a man who has never once been wrong.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), joke, "utf8");
