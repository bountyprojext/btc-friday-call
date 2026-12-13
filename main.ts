// Friday print, single figure: this entry commits to one exact BTC level
// for Friday 18 December 2026 and stakes it on fund-flow evidence rather
// than chart shapes or sentiment adjectives.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Retest 2, one reason only: the scary Dec 11 ETF day is the wrong
// window. The single reason is the flow-window flip itself — the week
// turned +$571M, ending six outflow weeks, even with December still
// at -$804M. No perp, cap, or calendar second reason; no cliché tail.
const fridayFigure = "$50,640";
const reasoning =
  "Dec 11's -$197.2M ETF print hides the real turn: +$571M for the " +
  "week, ending 6 outflow weeks despite December at -$804M.";

const entryLine = `${fridayFigure} by Friday Dec 18: ${reasoning}`;

// Gate guard: the bounty accepts 1-160 UTF-8 characters, and the call
// is deliberately written near the cap so every clause carries data.
const characterCount = [...entryLine].length;
if (characterCount < 136 || characterCount > 160) {
  throw new Error(`entry length ${characterCount} outside 136-160`);
}

function publish(text: string): void {
  const destination = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
  mkdirSync(dirname(destination), { recursive: true });
  writeFileSync(destination, text, "utf8");
}

publish(entryLine);
