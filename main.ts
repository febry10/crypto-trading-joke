// Laugh Track: The Crypto Trading Joke Contest — make.fun entry.
// Writes exactly one joke line to /output/entry.txt and exits 0.
// Deterministic: no clock, no randomness, no I/O besides the write.
import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I told my wife crypto taught me patience: I bought the top, held bravely through minus ninety percent, and sold the exact bottom — now I'm patiently waiting for her to speak to me again.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
chmodSync(outDir, 0o755);
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE, "utf8");
chmodSync(outFile, 0o644);
process.exit(0);
