import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const line =
  "★★☆☆☆ Third packet this week, boiled at 2am, eaten from the unwashed mug, assignment due at nine blank — he swore “last time,” then whispered “we’ve got this” to us both. See you tomorrow.";

if (line.length < 1 || line.length > 199 || /[\r\n]/.test(line) || line.trim() === "") {
  throw new Error(`entry must be one line of 1-199 characters, got ${line.length}`);
}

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
