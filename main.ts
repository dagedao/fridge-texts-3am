import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "3:07 a.m. Fourth visit, still no decision. I'm a fridge, not a search engine — the answer isn't behind the pickles. Take the cheese and go to bed.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(`entry.txt (${line.length} chars): ${line}`);
