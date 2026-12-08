import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry I'm late — my fridge emailed that its door was open, so I drove home to apologize to it.";

const length = [...LINE].length;
if (length < 1 || length > 140) {
  throw new Error(`entry must be 1..140 code points, got ${length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (LINE.trim() === "") {
  throw new Error("entry must not be whitespace-only");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

console.log(LINE);
console.log(`length: ${length}`);
