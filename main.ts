import { writeFileSync, readFileSync, chmodSync, mkdirSync, statSync } from "node:fs";
import { join } from "node:path";

// Last Cookie Excuse: a denial dressed up as a lab report. The
// speaker never ate the cookie; it was pulled for quality control
// and simply failed to come back from inspection.
const LINE =
  "I didn't eat the last cookie; it was a quality-control sample, and it failed inspection.";

const outDir = process.argv[2] ?? process.env.OUTPUT_DIR ?? "/output";

// Gate: 1..120 characters, exactly one line. Refuse to emit
// anything outside the gate instead of shipping a bad entry.
if (LINE.length < 1 || LINE.length > 120) {
  console.error(`entry line is ${LINE.length} chars, outside the 1..120 gate`);
  process.exit(1);
}
if (/[\r\n]/.test(LINE)) {
  console.error("entry must be a single line");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE + "\n", "utf8");
// The grader reads as another identity; a strict umask would
// leave this 0600, so force world-readable and verify it stuck.
chmodSync(outFile, 0o644);

const back = readFileSync(outFile, "utf8");
if (back !== LINE + "\n") {
  console.error("read-back differs from the entry line");
  process.exit(1);
}
const mode = statSync(outFile).mode & 0o777;
if (mode !== 0o644) {
  console.error(`output mode is ${mode.toString(8)}, expected 644`);
  process.exit(1);
}
console.log(`ok: ${LINE.length} chars, mode 644 -> ${outFile}`);
