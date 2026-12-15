import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line for "Quick Fix, Three Days Later": the fix grew a team,
// a doc, and a calendar date that still does not exist.
const ENTRY_LINE =
  "Update: the one-character date fix now has its own onboarding doc and two maintainers, and the date still reads Tuesday the 32nd — shipping Friday, as promised, just not which Friday.";

function writeEntry(outputDir: string): string {
  mkdirSync(outputDir, { recursive: true });
  const target = join(outputDir, "entry.txt");
  writeFileSync(target, ENTRY_LINE + "\n", "utf8");
  return target;
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
writeEntry(outputDir);
