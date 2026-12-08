// One joke about office life, in a real coworker's voice.
// Writes the entry text to /output/entry.txt (the sandbox output dir),
// falling back to ./output/entry.txt when /output is absent.
import { mkdirSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Our 9:00 standup has run 47 minutes every day this week, and today Dimas opened with 'let's keep this quick' while projecting a 63-slide deck called Final_Final_v2.";

if (SENTENCE.includes("\n")) {
  console.error("entry must be a single line");
  process.exit(1);
}
if (SENTENCE.length < 1 || SENTENCE.length > 280) {
  console.error(`entry must be 1-280 chars, got ${SENTENCE.length}`);
  process.exit(1);
}
const outDir = existsSync("/output") ? "/output" : join(process.cwd(), "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
console.log(`wrote ${SENTENCE.length} chars to ${join(outDir, "entry.txt")}`);
