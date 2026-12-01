// Sell Ice to a Penguin in One Line — make.fun entry.
// Writes a single pitch line (max 199 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Attention, penguin: your iceberg is melting, so stock up on my premium glacier cubes — colder than your ex, crunchier than your commute, and the only ice on Earth with a lifetime no-melt guarantee!";

const charCount = [...line].length; // count Unicode code points, not UTF-16 units
if (charCount > 199) {
  throw new Error(`line is ${charCount} characters, over the 199 limit`);
}
if (!line.trim()) {
  throw new Error("line must not be blank");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
console.log(`(${charCount} characters)`);
