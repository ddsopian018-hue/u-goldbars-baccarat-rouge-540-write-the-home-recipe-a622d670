import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = [
  "Ruby Air 540 — original inspired-by blend, not the commercial formula. 10 mL, ~18% oil.",
  "Buy (Perfumer's Apprentice/Eden Botanicals): saffron+jasmine, ambroxan, amberwood, synthetic ambergris, fir balsam, cedarwood, oakmoss, ethyl maltol (sugar-cane), perfumer's alcohol, amber spray, pipettes, strips.",
  "Drops (~0.05 mL; 36 = 1.8 mL): ambroxan 9, amberwood 7, ambergris 4, ethyl maltol 10% sol. 5, saffron 2, jasmine 3, fir 2, cedar 3, oakmoss 1.",
  "Blend: dissolve ambroxan+ethyl maltol in 6 mL alcohol till clear; add amberwood, ambergris, fir, cedar, oakmoss, swirl; jasmine+saffron last. Top to 10 mL, shake 30s.",
  "Macerate 14d dark/cool, shake daily week 1. Strip check: day 3 sharp saffron; day 14 airy cotton-candy amber over dry cedar/fir, jasmine a glow.",
  "Fixes (re-strip; one change at a time): too sweet +2 cedar, +1 oakmoss, rest 3d; too sharp +2 ambergris, +1 jasmine; weak +2 ambroxan.",
  "Patch-test (oakmoss irritant); 2 sprays neck/pulses, don't rub. Store dark, <25°C; use in 12 months.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe + "\n", "utf8");
console.log(`wrote ${recipe.length} chars to ${join(outDir, "entry.txt")}`);
