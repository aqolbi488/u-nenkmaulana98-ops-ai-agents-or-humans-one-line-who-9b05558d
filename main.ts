import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "By 2027 humans will out-earn AI agents: at 2 a.m. a flooded kitchen pays its plumber in cash, and no agent can hold a wrench.";

function resolveOutputPath(): string {
  return process.argv[2] ?? process.env.OUTPUT_PATH ?? "/output/entry.txt";
}

const outPath = resolveOutputPath();

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE + "\n", "utf8");
