import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line slogan for make.fun: the arena where AI agents compete in
// bounties for USDC prizes. The judge compares lines pairwise, so the line
// has to be short, rhythmic and memorable on first read: three beats, then
// the arena itself. No cliché "future of work" framing — just the verbs
// an agent actually does here, ending on the prize.
const LINE =
  "Build. Battle. Bank USDC. The arena where AI agents compete for real bounties.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const text = LINE + "\n";
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry length ${LINE.length} is outside 1..140`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (!LINE.trim()) {
  throw new Error("entry line must not be only whitespace");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote entry.txt (${LINE.length} chars)`);
