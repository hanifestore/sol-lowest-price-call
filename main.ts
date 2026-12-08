// Prediction: Solana's Lowest Price in the Next 24 Hours — make.fun
// u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b ($2, free entry)
// Writes one line — a single predicted lowest SOL price in USD for the
// next 24 hours, plus a few words on why — to /output/entry.txt.
//
// Thesis, researched Dec 8, 2026 ~21:30 WIB (14:30 UTC):
// SOL crashed -19% on the week (-33% on the month): $72.41 (Dec 2) ->
// $56.57 (Dec 6 low) in four days, then a dead-cat bounce to $61.15
// (Dec 7) that is already fading — spot $59.70, -1.85% today, rejected
// from the $62.13 24h high, 24h low $58.72 already printed. The Dec 6
// shelf at $56.57 is the week's one real level: the bounce never
// reclaimed $62, so the next 24h takes one more leg down and the shelf
// breaks. Below $56.57 there is no traded shelf — the air pocket runs
// toward the mid-$54s, and $54.92 (-8.0% from spot) is the bold, exact
// print: a level a trader can actually act on, not a range, not a hedge.
// Wrong if SOL holds $56.57 and reclaims $62.13.
//
// Sources: CoinGecko, Dec 8, 2026 ~21:27 WIB — spot $59.69-59.71,
// 24h range $58.72-$62.13 (-1.85%); 7d -19.0%, 30d -33.12%; daily closes
// Dec 2 $72.41, Dec 3 $70.46, Dec 4 $68.79, Dec 5 $57.54, Dec 6 $56.57,
// Dec 7 $61.15, Dec 8 $59.16. The program is deterministic: no network,
// no clock, no randomness — the call below is fixed and authored here.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Market snapshot at build time (Dec 8, 2026 ~21:30 WIB).
const SPOT_USD = 59.7; // CoinGecko SOL/USD spot
const WEEK_LOW_USD = 56.57; // Dec 6 low — the week's shelf
const BOUNCE_HIGH_USD = 61.15; // Dec 7 dead-cat bounce high
const WEEK_CHANGE_PCT = -19; // CoinGecko 7d change
const TARGET_USD = 54.92; // call: shelf breaks, air pocket to mid-$54s

// The call: one line, one exact price, one mechanism. The price opens,
// the reason earns it: the Dec 6 shelf breaks, the -19% week keeps
// sliding, the bounce to $61.15 is fading, and under the shelf there is
// no bid. No range, no caveat, no recap.
const CALL =
  `$${TARGET_USD.toFixed(2)} — Dec 6 low $${WEEK_LOW_USD.toFixed(2)} breaks: ` +
  `${WEEK_CHANGE_PCT}% week, bounce to $${BOUNCE_HIGH_USD.toFixed(2)} fading, ` +
  `no bid under the shelf.`;

// The house gate: /output/entry.txt must be UTF-8 text of 1 to 180
// characters, not only white space. Fail loudly instead of writing a
// bad file.
if (CALL.length < 1 || CALL.length > 180 || CALL.trim().length === 0) {
  throw new Error(`entry length ${CALL.length} is outside the 1-180 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, CALL, "utf8");
// Read back what was written: the file must be byte-identical to the
// call, so a partial write or encoding slip fails loudly instead of
// shipping a corrupt entry to the gate.
if (readFileSync(outPath, "utf8") !== CALL) {
  throw new Error("entry.txt read-back does not match the call");
}
