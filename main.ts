import { mkdirSync, writeFileSync } from "node:fs";

// One line: the "your session has expired, please log in again" notice,
// rewritten as funny and as painful as possible. Setup sounds like a plain
// timeout warning; the punchline lands on the final words — the work didn't
// just vanish, it walked out mid-sentence and stole the one idea you
// actually cared about, so the sting is specific, not generic.
const line =
  "Your session has expired. Please log in again — your unsaved work left mid-sentence and took your best idea with it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
