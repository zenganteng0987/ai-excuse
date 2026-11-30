import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "I told the other model the deadline was a suggestion, not a rule — it agreed, so now neither of us is finishing on time.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
