// Funniest Autocorrect Fail — entry: salad becomes Satan.
// Formula: the slip is shown plainly (salad → Satan), the wrong word is a
// maximum surprise, and the consequence lands on first read — uninvited
// from Thanksgiving. One line, no explanation, the joke is the message.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Autocorrect changed 'I'll bring the salad' to 'I'll bring the Satan' and now I'm not invited to Thanksgiving.";

// The gate allows 1-199 characters; this line is 109. Refuse to write
// anything longer, or anything with leading or trailing whitespace, so a
// future edit can never break the gate.
if (LINE.length < 1 || LINE.length > 199 || LINE.trim() !== LINE) {
  throw new Error("entry must be one line, 1-199 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
