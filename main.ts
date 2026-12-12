import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = `Amber Saffron Home Blend - original inspired-by Baccarat Rouge 540 style, not the commercial formula.
Concentrate, 10.00 g: ambroxan (amberwood type) 3.50 g, hedione 2.00 g, ethyl maltol 10% in DPG 1.50 g, cedarwood 1.00 g, fir balsam 0.80 g, jasmine absolute 10% in DPG 0.50 g, saffron accord 10% in DPG 0.40 g, oakmoss 10% in DPG 0.10 g, DPG 0.20 g. Sum: 10.00 g.
Mix: warm pre-dilutions and balsam in a vial in a 40C water bath 10 minutes, stir clear, add hedione and cedarwood, shake 1 minute.
Dilute: 2.0 g concentrate + 8.0 g perfumer's alcohol = 10.0 g at 20% parfum. Macerate 3-4 weeks dark; shake daily week 1, then weekly. If cloudy, chill 24 hours, paper-filter.
Wear 2 sprays on pulse points; do not rub. Store cool, dark, cap tight.
Settled test: after 10 minutes on a blotter, saffron sparkle softens into burnt sugar over warm amberwood, no raw alcohol edge.
Safety: patch test first; oakmoss stays a trace. Buy from aroma-chemical suppliers; weigh on a 0.01 g scale.`;

/* Weighed-formula hinge: every gram above sums to the stated 10.00 g total. */
const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), text);
