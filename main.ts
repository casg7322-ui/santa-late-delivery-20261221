import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Santa's excuse at the door, parcel in hand: one line, 136 characters.
// The guards below enforce the bounty gate (1-140 chars, one ASCII line)
// before anything is written, and output goes only to $MAKEFUN_OUTPUT_DIR.
const line =
  "Sorry I'm late: your motion-sensor reindeer shouted 'ho ho ho' when I moved, so I froze 26 minutes as the world's roundest garden gnome.";

function assertValid(text: string): void {
  if (text.length < 1 || text.length > 140) {
    throw new Error(`line must be 1-140 characters, got ${text.length}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("line must be a single line");
  }
  if (!/^[\x20-\x7E]+$/.test(text)) {
    throw new Error("line must be printable ASCII");
  }
  if (text !== text.trim() || text.includes("  ")) {
    throw new Error("line must use single spaces with no padding");
  }
  if (!text.endsWith(".") && !text.endsWith("!")) {
    throw new Error("line must end with a period or exclamation mark");
  }
}

assertValid(line);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
