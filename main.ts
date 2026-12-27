// Lumpy Batter Is the Secret — perfect pancakes, 27 Dec 2026.
// Revision pass: the recipe is a pipeline of stages, each stage carrying
// the exact quantity or cue a cook needs, folded left to right.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CEILING = 200;

type Stage = readonly [step: string, joiner: string];

// Wet meets dry in one whisk, both leaveners ride along (soda needs the
// buttermilk's acid), then rest, gentle heat, one flip, and the trick.
const pipeline: readonly Stage[] = [
  ["Whisk 2 cups flour, 1.5 cups buttermilk, 1 egg, 2 tsp baking powder and 0.5 tsp soda", ", "],
  ["rest 10 minutes", ", "],
  ["fry medium-low till bubbles pop and stay open", ", "],
  ["flip once", " — "],
  ["lumpy batter is the secret", "."],
];

function fold(stages: readonly Stage[]): string {
  return stages.reduce((acc, [step, joiner]) => acc + step + joiner, "");
}

function verify(text: string): void {
  // Quantities are the recipe; if any number drifts, the pancakes fail.
  const pinned = [
    "2 cups flour",
    "1.5 cups buttermilk",
    "1 egg",
    "2 tsp baking powder",
    "0.5 tsp soda",
    "rest 10 minutes",
    "bubbles pop and stay open",
    "flip once",
  ];
  for (const pin of pinned) {
    if (!text.includes(pin)) throw new Error(`recipe lost: ${pin}`);
  }
  if (text.length > CEILING) throw new Error(`${text.length} chars, ceiling ${CEILING}`);
  if (text.length === 0) throw new Error("empty recipe");
  if (/[\t\r\n]/.test(text) || text !== text.trim()) throw new Error("not one clean line");
  if (text.includes("  ")) throw new Error("double space");
  // Decimals like 1.5 are quantities, not sentence ends; count only
  // terminal marks followed by whitespace or the end of the string.
  const endings = text.match(/[.!?](?=\s|$)/g) ?? [];
  if (endings.length !== 1 || !text.endsWith(".")) throw new Error("must be one sentence");
}

const plated = fold(pipeline);
verify(plated);

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), plated, "utf8");
