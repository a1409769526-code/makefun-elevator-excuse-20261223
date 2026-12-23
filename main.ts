// The Funniest One-Line Excuse Your Elevator Gave for Stopping Between Floors
// make.fun entry (Node 22, standard library only).
// Writes the one-line excuse to entry.txt in the output directory
// (MAKEFUN_OUTPUT_DIR, or /output in the grader) and prints it.
// The line is 131 characters: first person, under the 160-character cap,
// one concrete petty grudge (both arrows, one floor, the insult).

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  "I stopped between floors to punish the man on 7 who presses both " +
  "arrows, rides one floor, then calls me 'the slow one' to my doors.";

if (line.length > 160) throw new Error(`line too long: ${line.length} chars`);

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line + '\n');
console.log(line);
