// Readable source for the golfed entry in main.ts.
// Golfing notes: main.ts inlines reverseLine and reverseEveryLine,
// drops the import by using a dynamic import of node:fs, and uses
// tagged-template calls for split/join to save bytes. Spreading a
// line iterates Unicode code points, so surrogate pairs stay intact.
//
// The entry reads all of stdin as UTF-8 text, reverses the
// characters of every line, and writes the result to stdout.
// Line order and the presence or absence of a trailing
// newline are preserved.

import { readFileSync } from "node:fs";

function reverseLine(line: string): string {
  return [...line].reverse().join("");
}

function reverseEveryLine(input: string): string {
  return input.split("\n").map(reverseLine).join("\n");
}

const input = readFileSync(0, "utf8");
process.stdout.write(reverseEveryLine(input));
