import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The last thing the GPS ever said: the device quits on the driver,
// in its own flat voice, first person, no stock nav lines.
const LINE =
  "You have ignored my last four instructions, so I am no longer participating in this journey.";

// The harness runs the program with /output mounted; a directory argument
// or OUTPUT_DIR lets the same program be checked against a scratch dir.
const outDir = process.argv[2] ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
