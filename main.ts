import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One killer line: the review a cat would write about its human's life
// choices. The career, the hours, the money and the relationships all
// go through feline judgment: wealth is measured in kibble quality,
// weekends are judged by whose lap is empty, and a partner is judged
// by whether she sneezes at the reviewer. The closer flips the usual
// adoption story — the cat adopted the human, and would not do it again.
// Deterministic: the same literal is written on every run. No trailing
// newline is appended, so the file is exactly 139 bytes — one line,
// one review, nothing else.
const LINE =
  "He earns six figures and still buys the cheap kibble, works weekends, and dates a woman who sneezes at me. One star. Would not adopt again.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
