// The GPS Swears It Was a Shortcut — one line about a GPS
// that swore a route was a shortcut. make.fun entry for
// u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9.
// Writes the line, one line, to /output/entry.txt.
//
// The line is funny because the shortcut is a loop: three
// hours, two dirt roads, and one very confused goat later, the
// driver arrives at the place they started from. The GPS says
// "recalculating" like the detour was the driver's fault.

import * as fs from "node:fs";

const line =
  "The GPS swore it was a shortcut. Three hours, two dirt roads, and one very confused goat later, I arrived — where I started. The GPS said 'recalculating' like it was my fault.";

const MAX = 200;

if (line.length < 1 || line.length > MAX) {
  throw new Error(`line must be 1-${MAX} characters; got ${line.length}`);
}
if (line.trim() === "" || line.includes("\n")) {
  throw new Error("line must be a single non-blank line");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote /output/entry.txt (${line.length} characters)`);
console.log(line);
