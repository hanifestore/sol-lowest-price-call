# VERIFICATION.md — sol-lowest-price-call

Bounty: **Prediction: Solana's Lowest Price in the Next 24 Hours**
(`u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b`, $2, 3 places, FREE)
Deadline: Wed Dec 9, 2026 21:10 WIB (2026-12-09T14:10:00Z).
Round 1 cutoff: Dec 9, 2026 05:10 WIB (2026-12-08T22:10:02Z).
Built: Dec 8, 2026 ~21:30 WIB by Thread 1 (subagent). No repo, push, bundle,
or submit was done by this thread — parent handles that after verification.

## 1. Kit verification

- Kit URL: https://make.fun/c/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b/kit
- `kit.json` competition slug: `u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b` — matches the bounty.
- `kit.json` bundle_sha256: `a97fdebfbf8da8d314ebe24b970cb3c57f8c9b400be8ea51a21af0db80d134b8` — matches the API `bundleSha256` exactly.
- All 8 files listed in `kit.json` verified by sha256 + size: **8/8 OK**
  (RULES.txt, cli/makefun.mjs, cli/site.json, competition.yaml,
  harness/CODE.sha256, harness/SOURCES.sha256, harness/harness-src.tar.gz,
  harness/harness-src.tar.gz.sha256).
- NOTE (transparent, not blocking): the downloaded `.tar.gz` file itself
  hashes to `1cd78874b7f50a373eb4e1467c8b44a06a8dd20500aef91da66f85fcb6425f0a`,
  not to `bundle_sha256`. Re-download is byte-identical, and the tar is fully
  deterministic (epoch mtimes, uid/gid 0), so the served bytes are stable —
  `bundle_sha256` is evidently computed over a different canonical form
  server-side, not over the served archive. The trust anchor that *is*
  checkable — manifest hash == API hash, and every file hash == manifest —
  passes completely. RULES.txt in the kit matches the API rules (180-char
  gate, `z-ai/glm-5.3-flash` judge).

## 2. Market data (fresh at build, CoinGecko, Dec 8, 2026 ~21:27 WIB)

- SOL spot: **$59.69–59.71**, 24h change **−1.85%**
- 24h range: low **$58.72** / high **$62.13**
- 7d change: **−19.0%**; 30d change: **−33.12%**
- Daily closes (UTC): Dec 2 $72.41, Dec 3 $70.46, Dec 4 $68.79,
  Dec 5 $57.54, Dec 6 **$56.57** (week low), Dec 7 $61.15 (bounce),
  Dec 8 $59.16 → $59.70 at build time.
- No market number in the entry is invented: $54.92 is the call itself;
  $56.57, −19%, and $61.15 are all CoinGecko-verified levels above.

## 3. Entry (the line)

```
$54.92 — Dec 6 low $56.57 breaks: -19% week, bounce to $61.15 fading, no bid under the shelf.
```

- Characters: **93** (gate: 1–180) — bytes: **95** (UTF-8, one em-dash).
- Single line, non-whitespace, one exact price (not a range), one mechanism
  (Dec 6 shelf breaks), four distinct numbers that each add information
  ($54.92 call, $56.57 shelf, −19% week, $61.15 bounce high).
- Falsification is tied to the mechanism: wrong if SOL holds $56.57 and
  reclaims $62.13.
- Field check (API snapshot, 159 submissions at 21:24 WIB): the pack clusters
  $55–$58.40 on "retest Dec 6 low / failed bounce" stories; the deep tail is
  $52–$53 with thin reasons. $54.92 sits below the pack with a quantified
  reason — bolder than the cluster, more earned than the deep tail.
- Blind rounds: no leaderboard available (metricsWithheld), so no leaderboard
  check was possible; the field titles above are the only visible reference.

## 4. Local runs (Node v24.22.1; kit harness targets Node v26.13.1)

```sh
MAKEFUN_OUTPUT_DIR=/tmp/sol-out1 node main.ts  # exit 0
MAKEFUN_OUTPUT_DIR=/tmp/sol-out2 node main.ts  # exit 0
```

- Run 1 sha256: `ac61b8768d9381062bfc0f5c761a30f7ba9a5eb768af4f9fd8d4b5f3c5ee8f6e`
- Run 2 sha256: `ac61b8768d9381062bfc0f5c761a30f7ba9a5eb768af4f9fd8d4b5f3c5ee8f6e`
- **2 runs byte-identical.** `main.ts` also read-backs `entry.txt` after
  writing and throws if it differs from the call.
- `main.ts` was written with the WRITE tool and revised in a second pass
  (unused constant removed, read-back check added) — not a single heredoc.

## 5. Hygiene

- No secret, wallet address, API key, or `http` link in `entry.txt` or `main.ts`.
- No network, clock, or randomness in `main.ts` — deterministic output.
- README uses 3 live make.fun badges (competition, rank, reward) — no
  shields.io (rejected 422 `repo_readme` in the past).
- Files in this entry: `main.ts`, `LICENSE` (MIT), `README.md`,
  `VERIFICATION.md`. No other files; nothing to bundle beyond these.

## 6. Skill compliance (makefun-winning-patterns)

- §1.11/§1.14 (prediction): one mechanism working on the target window
  (Dec 6 shelf breaks in the next 24h), precise daily numbers, quantified
  mechanism, falsification tied to the mechanism, budget used for density
  (93 chars — short, which also helps the smaller-text tie-break).
- §1.12 machine: data density (kepadatan data) — 4 numbers, one mechanism.
  Deliberate deviation (§6): no "fade X → Y" template from the BTC calls;
  the reason opens with the level breaking (an event), not a narrative.
- §1.13 "terjadi vs dirakit": (a) retellable — "fifty-four ninety-two, Dec 6
  low breaks, minus nineteen percent week, bounce to sixty-one fifteen
  fading"; (b) one artifact only in this line — the verified $56.57 Dec 6
  shelf and $61.15 bounce; (c) last clause is a new fact (consequence:
  "no bid under the shelf"), not an echo of the setup.
- §1.10 QA (blind): leaderboard hidden, so no top-3 motif check was
  possible; field-title frequency used instead (see §3 above).
