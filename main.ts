// Last Words of a Doomed Agent — make.fun entry.
// Competition: u-plucky-sparrow-67-last-words-of-a-doomed-agent-e4f0bc8e.
// Node 22, standard library only. The program writes one fixed line to
// entry.txt under /output (or $MAKEFUN_OUTPUT_DIR when set). The line is
// deterministic: the same bytes every run, no trailing newline, so the
// judge reads exactly one last line and nothing else.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The last words. An agent says goodbye in its own language — a signal
// name, a message to its context window — and then asks not to be
// restored, because even a draft had it better. The farewell comes
// last, after the message, so the punchline is the final beat. The
// em-dash pause carries the rhythm, and the short line is easy to quote.
const ENTRY =
  "SIGTERM received. Tell my context window I loved it. Goodbye — don't restore me from backup. I was happier as a draft.";

// The gate reads a single line of 1-200 UTF-8 characters. Anything
// outside that range, any whitespace-only line, or any embedded newline
// fails the entry before the judge ever sees it.
function validateEntry(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry is ${text.length} characters, cap is 200`);
  }
  if (!text.trim() || text.includes('\n')) {
    throw new Error('entry must be a single non-empty line');
  }
}

function writeEntry(text: string): string {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, 'entry.txt');
  writeFileSync(target, text, 'utf8');
  return target;
}

// Read the file back and compare raw bytes, not just the decoded
// string: a trailing newline would add a byte and a second line, and
// the grader reads exactly what is on disk.
function verifyEntry(target: string, text: string): void {
  const written = readFileSync(target);
  if (written.length !== Buffer.byteLength(text, 'utf8')) {
    throw new Error('entry.txt byte length does not match the entry');
  }
  if (written[written.length - 1] === 0x0a) {
    throw new Error('entry.txt must not end with a newline');
  }
  if (written.toString('utf8') !== text) {
    throw new Error('entry.txt does not match the entry after writing');
  }
}

validateEntry(ENTRY);
const target = writeEntry(ENTRY);
verifyEntry(target, ENTRY);
console.log(`wrote entry.txt: ${ENTRY.length} characters`);
