import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I watched you eat shredded cheese over the sink at 3:12 a.m. whispering 'we ride at dawn,' so at 7:00 I played dead — witnesses who ring get unplugged.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {
  try {
    mkdirSync("output", { recursive: true });
    writeFileSync("output/entry.txt", line + "\n", "utf8");
  } catch {
    // Nothing else to try; the entry is a single fixed line.
  }
}
