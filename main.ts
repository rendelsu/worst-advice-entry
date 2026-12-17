import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

process.umask(0o022);

// The confession: advice quoted, followed, and paid for in public.
const line =
  "'Just wing it, nerves make it authentic.' My best-man toast then authentically called the bride by his ex's name. Twice.";

const characters = [...line].length;
const words = line.split(/\s+/).filter(Boolean).length;

if (characters < 1 || characters > 140) {
  throw new Error(`Entry must be 1-140 characters, got ${characters}.`);
}
if (line.trim() !== line || /[\r\n]/.test(line)) {
  throw new Error("Entry must be exactly one line with no surrounding space.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true, mode: 0o755 });

const outputPath = join(outputDir, "entry.txt");
const contents = line + "\n";
writeFileSync(outputPath, contents, { encoding: "utf8", mode: 0o644 });

const readBack = readFileSync(outputPath, "utf8");
if (readBack !== contents) {
  throw new Error("Read-back mismatch: entry.txt does not hold the entry.");
}

console.log(
  `entry.txt written and verified: ${words} words, ${characters} characters (limit 140).`
);
