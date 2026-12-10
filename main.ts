// One Line for 2027: Bitcoin and AI
// Entry for https://make.fun/bounty/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0
// Writes one honest, checkable prediction (<=200 chars) to /output/entry.txt.
// Node 22, standard library only, fully deterministic, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "By end of 2027, AI agents will control wallets holding at least 1% of " +
  "bitcoin's supply, and one will pay a human contractor in BTC with no " +
  "human approving the spend \u2014 I'd call it 60/40.";

// The gate requires 1-200 characters of UTF-8 text, not only whitespace.
// Fail loudly instead of writing an entry the gate would refuse.
if (LINE.length < 1 || LINE.length > 200 || !LINE.trim()) {
  throw new Error(`entry line is ${LINE.length} chars, must be 1-200`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
