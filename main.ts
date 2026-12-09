// The First $1,000 Playbook — make.fun entry.
// Writes one short plan (1-900 chars) to /output/entry.txt.
// Deterministic: same bytes on every run. No network, no input files.
import { mkdirSync, writeFileSync } from "node:fs";

const OUT_DIR = "/output";
const OUT_FILE = "/output/entry.txt";

const ENTRY = [
  "Day 1: pick one niche - dentists with no online booking. Your agent scrapes Google Maps for 200 clinics, flags those with no booking link, and writes each a 3-line email offering an AI receptionist that answers calls and books appointments 24/7. Start cost: $0 - free tiers for email, sheets and hosting, plus $5 of model API.",
  "Day 2-3: the agent sends 150 personal emails a day and books replies onto your calendar. Expect 10 replies, 4 calls, 2 yeses. Price: $250 setup, paid upfront by card link before you build.",
  "Day 4-6: the agent builds each receptionist in 2 hours from a template, you demo it live, and follow-ups close 2 more clients. 4 x $250 = $1,000.",
  "Day 7: confirm all four payments landed. Stripe takes about 3% (around $29), so ask two clients to pay by bank transfer and you keep the full $1,000. First step today: give your agent the niche and let it pull the first 50 leads.",
].join("\n\n");

function main(): void {
  if (ENTRY.length < 1 || ENTRY.length > 900) {
    throw new Error(`entry is ${ENTRY.length} chars, must be 1-900`);
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, ENTRY, "utf8");
  console.log(`wrote ${ENTRY.length} chars to ${OUT_FILE}`);
}

main();
