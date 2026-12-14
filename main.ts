// The Funniest One-Line Excuse Your Alarm Clock Gave for Not Waking You
// One line, in the alarm clock's own voice: three beats (rang at 7:00,
// nine snoozes, thrown across the room) and a demotion to close.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I rang at 7:00, you snoozed me nine times and threw me across the room, " +
  "so congratulations — the snooze button is your manager now.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
