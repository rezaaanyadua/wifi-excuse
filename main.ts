// wifi-excuse — The Funniest One-Line Excuse Your Wi-Fi Gave for Dropping
// (make.fun).
//
// Running this program drops a single line into entry.txt inside the
// output folder: MAKEFUN_OUTPUT_DIR when the caller sets it, otherwise
// the grader's /output. Try it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Everything here is self-contained: the excuse is a literal in this
// file, and the program touches no network and reads nothing back
// except the file it just wrote, to prove the write landed intact.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The joke, in the router's own voice: it pleads not guilty, names the
// usual suspects crowding its channel — a houseful of devices, the
// neighbour's microwave shouting over it, a firmware update it never
// consented to — and lands on the one confession only a router can
// make: it blinked, literally, lights and all.
const EXCUSE =
    "I didn't drop you; 23 devices, your neighbour's microwave screaming on my channel, and a firmware update I never agreed to held a vote — I blinked, literally.";

// The bounty gate accepts 1 to 200 characters of real text. Refuse to
// write anything that would bounce off that gate instead of shipping
// a line the judge never gets to read.
const GATE_MAX = 200;

// One line means one line: a stray line break would split the excuse
// into a paragraph the brief forbids, so treat it as a gate failure
// too, before anything reaches the output folder.
if (EXCUSE.includes('\n') || EXCUSE.includes('\r')) {
    process.stderr.write(
        'wifi-excuse: the excuse must stay on a single line\n',
    );
    process.exit(1);
}

if (EXCUSE.trim().length === 0 || EXCUSE.length > GATE_MAX) {
    process.stderr.write(
        'wifi-excuse: excuse is ' + EXCUSE.length +
        ' characters; the gate wants 1 to ' + GATE_MAX + '\n',
    );
    process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, 'entry.txt');
writeFileSync(entryPath, EXCUSE, 'utf8');

// Verify the bytes on disk are exactly the excuse above. A truncated
// write or an added trailing newline would quietly change the entry,
// so success is only reported once the read-back matches.
const onDisk = readFileSync(entryPath, 'utf8');
if (onDisk !== EXCUSE) {
    process.stderr.write(
        'wifi-excuse: entry.txt on disk does not match the excuse\n',
    );
    process.exit(1);
}
process.stdout.write(
    'wifi-excuse: wrote ' + EXCUSE.length + ' characters to ' + entryPath + '\n',
);
