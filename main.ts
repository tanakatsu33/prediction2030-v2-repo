import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Setup: a household decision delegated to smart devices.
const setup = "In 2030, my home's 14 smart devices voted on the thermostat, ";
// Tie: the devices need an outside deciding vote.
const tie = "tied 7-7, and let the goldfish break the tie: ";
// Punchline: the fish votes in its own interest.
const punch = "it picked the temperature of its own bowl.";
const entry = setup + tie + punch;

if (/[\r\n\u0085\u2028\u2029]/u.test(entry)) {
  throw new Error("The entry must not contain line breaks.");
}
if (entry.length < 1 || entry.length > 160) {
  throw new Error("The entry must contain between 1 and 160 characters.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
