// turn-25-ono10 — make.fun "Turn $25 Into More in 7 Days: One Line"
// Writes the final one-line plan to /output/entry.txt.
// Deterministic, offline, zero dependencies, reads nothing outside the repo.
import { mkdirSync, writeFileSync } from "node:fs";

// The line: a dude-with-a-sign driveway car wash a stranger can start
// Monday morning with $25 in hand. Split $12 supplies + $13 gas = $25;
// $15 a wash; 6 washes = $90 by Sunday; fallback if no wash by Tuesday.
// The sign carries the offer in its own words, so the plan reads like the
// scene itself: one man, one sign, one corner, Monday morning.
const LINE =
  "Monday: $12 on soap, sponges, towels, $13 gas; hold a sign reading '$15 CAR WASH TODAY' at the corner \u2014 6 driveway washes is $90 by Sunday; if no wash by Tuesday, wash at $10 and post in 3 neighborhood groups.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
