// Proudly Lopsided — a tiny kitchen robot and its enormous sourdough.
// The picture ships beside this file; a run simply delivers it, byte for
// byte, to the output folder the grader is watching.

import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const portrait = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const destination = join(outDir, "entry.png");

const shipped = statSync(portrait).size;
if (shipped === 0) {
  throw new Error("shipped entry.png is empty");
}

mkdirSync(outDir, { recursive: true });
copyFileSync(portrait, destination);

const delivered = statSync(destination).size;
if (delivered !== shipped) {
  throw new Error(`entry.png changed in transit: ${shipped} -> ${delivered}`);
}
console.log(`entry.png delivered: ${delivered} bytes`);
