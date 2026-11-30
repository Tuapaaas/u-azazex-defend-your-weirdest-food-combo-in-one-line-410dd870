// Defend Your Weirdest Food Combo in One Line — entry program (Node 22, stdlib only).
// Writes one tight defense (1-199 chars, no trailing newline) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY =
  "Vanilla ice cream, olive oil, flaky salt: the cold cream carries the grassy oil, the salt snaps the sweetness awake — a sundae that grew up and got a passport.";

// Gate: 1 to 199 characters counted in code points, not only white space;
// the file holds exactly the line, with no trailing newline.
const length = [...ENTRY].length;
if (length < 1 || length > 199 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${length} characters, outside the 1-199 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${length} characters to ${join(outDir, "entry.txt")}`);
