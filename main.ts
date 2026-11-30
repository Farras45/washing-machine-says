import { mkdirSync, writeFileSync } from "node:fs";

// The funniest thing this washing machine would say: boots went in with
// the delicates under the label "a quick wash", so the lace is pressing
// charges and the machine — the only witness in the room — has to testify.
const entry =
  "You threw your boots in with the delicates and called it a quick wash. The lace is pressing charges — and I am its only witness.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
