// Nightshift — The Nightshift Tagline Contest (make.fun)
// Writes one tagline (under 15 words, 1-100 chars) to /output/entry.txt.
//
// The tagline names Nightshift and what it measures — the real x402
// agent-payments economy, measured on-chain — makes a concrete,
// checkable claim (it measures it), and carries the honesty angle:
// the numbers get corrected in public.

import { mkdirSync, writeFileSync } from "node:fs";

const TAGLINE =
  "Nightshift measures the real x402 agent-payments economy on-chain, correcting its numbers in public.";

// Gate: 1-100 characters, under 15 words. Fail loudly rather than
// writing an invalid entry.
const words = TAGLINE.trim().split(/\s+/).length;
if (TAGLINE.length < 1 || TAGLINE.length > 100 || words >= 15) {
  throw new Error(
    `tagline out of bounds: ${TAGLINE.length} chars, ${words} words`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TAGLINE, "utf8");
