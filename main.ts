// One Line to Your Past Self Before That Trade, one line only
// A warning to the past self moments before one specific trade:
// a "guaranteed 10x" coin at $0.42 that dumps 90% by Tuesday and
// eats the rent money. One line, at most 280 characters,
// written to /output/entry.txt.
// Local check: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

function flag(name: string, fallback: string): string {
  const i = process.argv.indexOf(`--${name}`);
  if (i >= 0 && i + 1 < process.argv.length) return process.argv[i + 1]!;
  const eq = process.argv.find((a) => a.startsWith(`--${name}=`));
  return eq === undefined ? fallback : eq.slice(name.length + 3);
}

const line =
  "Past me, before you hit buy on that $0.42 'guaranteed 10x' — it crashes 90% by Tuesday, eats your rent, and future you is still explaining it to the landlord. Walk away.";

if (line.length < 1 || line.length > 280) {
  process.stderr.write(`line: line is ${line.length} characters, outside the 1-280 cap\n`);
  process.exit(1);
}

const outDir = flag('output', process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), line);
process.stdout.write(`line: wrote ${join(outDir, 'entry.txt')} (${line.length} characters)\n`);
