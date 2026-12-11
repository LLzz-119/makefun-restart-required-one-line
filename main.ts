import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Restart Required to Update: The Honest One-Line Popup
// One line, 1-199 characters.
const LINE =
  "Restart required to install updates — you have 40 unsaved tabs, 3 hours of work, and 10 minutes to say goodbye to all of it.";

// Keep the entry inside the bounty limit: one line, 1-199 characters.
if (LINE.length < 1 || LINE.length > 199 || LINE.includes("\n")) {
  throw new Error(`Entry must be one line of 1-199 characters, got ${LINE.length}.`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
