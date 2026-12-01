import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY = `One Pack, One Seriously Upgraded Bowl

Broth boost: 500 ml water + 1 pack seasoning, 1 tsp soy sauce, 1 tsp sesame oil, 1/2 tsp chilli flakes, 1 clove garlic (smashed), squeeze of lime.

Protein & veg: 1 egg, 80 g sliced chicken or tofu, 1 handful spinach, 2 spring onions, 1 small carrot (julienned).

Cook: boil water on high (2 min). Add garlic, carrot and noodles; cook 2 min on medium. Stir in seasoning, soy and chilli; add chicken or tofu, simmer 2 min. Crack in the egg, cover, low heat 2 min until just set. Off heat, add spinach and sesame oil; rest 1 min.

Top: spring onions, chilli flakes, crispy shallots.

Variations: (1) Creamy peanut — stir in 1 tbsp peanut butter + extra lime. (2) Tom yum-ish — add 1 tbsp tom yum paste + mushrooms instead of carrot.

Tips: (1) Don't overcook — noodles go in last-ish and rest off heat. (2) Balance salty-sour-spicy: taste, then adjust lime and chilli. (3) Add greens at the end so they stay bright, never soggy.`;

function checkLength(entry: string): void {
  if (entry.length < 1 || entry.length > 1000) {
    throw new Error(`ENTRY must be 1-1000 characters, got ${entry.length}`);
  }
}

function checkNonWhitespace(entry: string): void {
  if (entry.trim().length === 0) {
    throw new Error("ENTRY must not be whitespace only");
  }
}

function validate(entry: string): void {
  checkLength(entry);
  checkNonWhitespace(entry);
}

validate(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = `${outDir}/entry.txt`;
writeFileSync(outPath, ENTRY, "utf-8");
console.log(`Wrote ${ENTRY.length} characters to ${outPath}`);
