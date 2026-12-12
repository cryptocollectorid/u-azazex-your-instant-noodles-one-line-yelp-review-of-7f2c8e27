// Your Instant Noodles' One-Line Yelp Review of Your Life Choices
// Deterministic, no network, no dependencies. Node 22+ runs TypeScript natively.
// The whole entry is the single reviewed line below; the guard after it
// refuses to write anything that is not exactly one clean line.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const line =
  "★★☆☆☆ Third packet this week, boiled at 2am, eaten from the unwashed mug, assignment due at nine blank — he swore “last time,” then whispered “we’ve got this” to us both. See you tomorrow.";

function assertSingleLine(value: string): void {
  const length = [...value].length;
  if (length < 1 || length > 199) {
    throw new Error(`entry must be 1-199 characters, got ${length}`);
  }
  if (/[\r\n]/.test(value) || value.trim() !== value || value.trim() === "") {
    throw new Error("entry must be one line with no padding whitespace");
  }
}

assertSingleLine(line);

function writeEntry(target: string): void {
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, line, "utf8");
}

try {
  writeEntry("/output/entry.txt");
} catch {
  writeEntry(join(process.cwd(), "output", "entry.txt"));
}

console.log(line);
