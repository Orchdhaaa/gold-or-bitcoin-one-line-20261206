// Gold or Bitcoin: One Line, One Year Out — make.fun entry.
// Writes the single entry line to /output/entry.txt (or MAKEFUN_OUTPUT_DIR).
//
// The line (130 chars, one line, no trailing newline). Grounded in prices
// checked 2026-12-06 ~00:10 WIB: Bitcoin ~$43,162, down 14.7% in 24h and
// about half its value over the past year (CoinGecko; Finnhub -49.6% 1y),
// after a flash crash to ~$41,679 with billions in liquidated longs; gold
// ~$3,795/oz, down ~11% on the year, up on the week while Bitcoin crashed.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Gold: Bitcoin halved in a year and fell 15% in a day as longs were liquidated; gold fell a fifth as far and rose while it crashed.";

// Each gate rule the sealed scorer enforces on /output/entry.txt, as a
// named check over the text. A rule that fails names itself in the error.
const RULES: Array<{ name: string; ok: (text: string) => boolean }> = [
  { name: "length", ok: (t) => t.length >= 1 && t.length <= 140 },
  { name: "not-blank", ok: (t) => t.trim().length > 0 },
  { name: "single-line", ok: (t) => !t.includes("\n") && !t.includes("\r") },
  {
    name: "no-control-chars",
    ok: (t) => [...t].every((ch) => ch.charCodeAt(0) >= 0x20 || ch === "\t"),
  },
];

for (const rule of RULES) {
  if (!rule.ok(ENTRY)) {
    throw new Error(`entry fails gate rule ${rule.name} (${ENTRY.length} chars)`);
  }
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
