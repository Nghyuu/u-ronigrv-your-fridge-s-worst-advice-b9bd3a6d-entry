import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const LINE = "Since you keep opening me at 2am, I recommend moving your bed into the kitchen so we can both stop pretending this is a midnight snack.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
try {
  chmodSync(outPath, 0o644);
} catch {
  // Best effort only; the file is already written.
}
