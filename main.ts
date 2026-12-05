// Entry point for the "Sum up 5 December's world news in one image" entry.
//
// The front page itself is drawn in render.html and rasterised to entry.png
// by render.sh (headless Chromium) at build time. This program ships that
// image: it copies the entry.png stored beside it in the repository to the
// output directory the grader names, byte for byte, so every run writes
// exactly the same bytes.

import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "entry.png"), join(outDir, "entry.png"));

console.log(`entry.png written to ${join(outDir, "entry.png")}`);
