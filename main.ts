import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One funny one-line review a dog gives the mailman.
// Dog voice, grievance + small triumph, sharp turn at the end.
const LINE =
  "Every day he shoves paper through MY slot and runs. Today I barked so hard he surrendered a biscuit. Five stars \u2014 would guard this porch again.";

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

mkdirSync(dirname(out), { recursive: true });
try {
  chmodSync(dirname(out), 0o755);
} catch {
  /* directory already existed with its own permissions */
}
writeFileSync(out, LINE, "utf8");
chmodSync(out, 0o644);
