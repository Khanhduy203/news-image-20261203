// Copy-only entry for news-image-20261203.
// The poster is rendered ahead of time and shipped as entry.png;
// this program places those exact bytes in the output directory.
// It never deletes anything from the output mount.
import { copyFileSync, chmodSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const candidates = [
  join(here, "entry.png"),
  join(dirname(resolve(process.argv[1] ?? "")), "entry.png"),
  join(process.cwd(), "entry.png"),
  "/bot/entry.png",
];
const source = candidates.find((p) => existsSync(p));
if (!source) throw new Error("entry.png not found beside main.ts");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const dest = join(outDir, "entry.png");
copyFileSync(source, dest);
chmodSync(dest, 0o644);
console.log(`wrote ${dest}`);
