import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `Rouge-at-Home: Drops + Checkpoint Ladder. Original inspired-by Baccarat Rouge 540 style, not the commercial formula. No scale: one pipette, 100-drop concentrate.
Buy (e.g. Creating Perfume): ambroxan 10%, hedione, ethyl maltol 10% in DPG, cedarwood oil, fir balsam 10%, jasmine 10%, saffron accord 10%, oakmoss 10%, perfumer's alcohol, 10 ml spray bottle.
Day 0, heart/base: 35 drops ambroxan, 18 hedione, 14 ethyl maltol, 10 cedarwood, 8 fir balsam. Shake, rest dark 7 days. Checkpoint: warm amberwood/resin, sugar in background. Candy-sweet? +5 ambroxan, +3 cedarwood.
Day 7, top late for sparkle: 7 jasmine, 6 saffron, 2 oakmoss (=100 drops). Shake, rest 48h. Checkpoint, blotter at 10 min: saffron sparkle, jasmine, burnt sugar over amberwood. Too woody/sharp: +4 ethyl maltol, +2 jasmine. Flat: +2 saffron, wait 48h.
Dilute 40 drops concentrate (~2 ml) + 8 ml alcohol = ~20% parfum. Macerate 2 weeks dark, shake every few days; cloudy? chill overnight, paper-filter.
Wear 2 sprays, pulse points, don't rub. Store cool/dark. Patch-test first; oakmoss a trace; alcohol is flammable.`;

/* Technique: drops-based two-phase build - base/heart macerates a week before the saffron-jasmine top goes in, with a smell checkpoint and a fix-it branch at each stage; drops sum to 100, dilution is 2 ml in 10 ml total. */
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe);
