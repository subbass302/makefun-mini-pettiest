// Entry for "The Pettiest Line a Program Ever Delivered" (make.fun Mini).
// Writes one line (109 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const PETTIEST_LINE = `The unsubscribe link made me log in first — to an account I never created — to stop emails I never asked for.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PETTIEST_LINE, "utf8");
