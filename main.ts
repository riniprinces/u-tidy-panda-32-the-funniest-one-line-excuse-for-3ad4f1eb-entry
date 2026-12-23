/**
 * Funniest one-line excuse — final submission script.
 *
 * The scene: a cat has occupied both shoes and is conducting what can
 * only be described as a silent performance review. The human is late,
 * the cat is patient, and the empty bowl from last night is Exhibit A.
 *
 * Why the wording earns its place:
 *  - It sounds like an actual text. Starting mid-apology drops the
 *    reader straight into a real morning instead of a joke premise.
 *  - Causality beats randomness. The stare is not decoration; it is
 *    leverage, held until an apology for the missed dinner arrives.
 *  - Four verbs, one coup. Sitting becomes staring, staring extracts
 *    an apology, and the apology buys a release — on the cat's terms.
 *  - The payoff is saved for the end. "In socks" confirms total defeat
 *    more vividly than any description of the cat's expression could.
 *  - Economy matters. Every clause either raises the stakes or pays
 *    them off; nothing is present merely to sound funny.
 *
 * Alternatives that lost out: landlord-and-rent angles felt borrowed,
 * warm-shoe versions were too cosy to be funny, office-policy lines
 * left the doorstep behind, and any version explaining the negotiation
 * traded a shown scene for a told summary.
 */

import * as fs from "node:fs";
import * as path from "node:path";

const CHARACTER_LIMIT: number = 160;
const ENTRY_FILE: string = "/output/entry.txt";

const entry: string =
  "Sorry I'm late: my cat sat on my shoes, stared unblinking until I apologised for last night's empty bowl, then released me in socks.";

const errors: Array<string> = [];

if (entry.length === 0) {
  errors.push("entry is empty");
}

if (entry.length > CHARACTER_LIMIT) {
  errors.push(
    "entry runs to " + entry.length + " characters, past the " +
      CHARACTER_LIMIT + " character ceiling",
  );
}

if (entry.indexOf("\n") !== -1 || entry.indexOf("\r") !== -1) {
  errors.push("entry spans more than one line");
}

if (entry.trim().length !== entry.length) {
  errors.push("entry carries leading or trailing whitespace");
}

if (errors.length !== 0) {
  console.error("Cannot submit: " + errors.join("; "));
  process.exit(1);
}

const outputDirectory: string = path.dirname(ENTRY_FILE);
fs.mkdirSync(outputDirectory, { recursive: true });
fs.writeFileSync(ENTRY_FILE, entry + "\n", { encoding: "utf-8" });

console.log(entry);
console.log("chars: " + entry.length + "/" + CHARACTER_LIMIT);
console.log("saved: " + ENTRY_FILE);
