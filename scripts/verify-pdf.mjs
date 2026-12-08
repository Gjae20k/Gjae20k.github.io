/**
 * Structural sanity check for public/resume.pdf:
 * header, xref offsets, object count and trailer.
 *
 *   node scripts/verify-pdf.mjs
 */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const file = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "resume.pdf");
const pdf = readFileSync(file).toString("latin1");

const problems = [];

if (!pdf.startsWith("%PDF-1.4")) problems.push("missing %PDF-1.4 header");
if (!pdf.trimEnd().endsWith("%%EOF")) problems.push("missing %%EOF trailer marker");

const startxref = Number(pdf.match(/startxref\s+(\d+)/)?.[1] ?? -1);
if (startxref < 0) problems.push("missing startxref");
else if (!pdf.slice(startxref, startxref + 4).startsWith("xref")) {
  problems.push(`startxref (${startxref}) does not point at the xref table`);
}

const xref = pdf.slice(startxref);
const entries = [...xref.matchAll(/^(\d{10}) 00000 n $/gm)].map((match) => Number(match[1]));
entries.forEach((offset, index) => {
  const expected = `${index + 1} 0 obj`;
  if (!pdf.slice(offset, offset + expected.length).startsWith(expected)) {
    problems.push(`xref entry ${index + 1} points at ${offset}, not "${expected}"`);
  }
});

const declared = Number(pdf.match(/\/Size (\d+)/)?.[1] ?? 0);
if (declared !== entries.length + 1) {
  problems.push(`/Size ${declared} does not match ${entries.length + 1} xref entries`);
}

const streamLength = Number(pdf.match(/\/Length (\d+) >>\nstream\n/)?.[1] ?? -1);
const stream = pdf.match(/stream\n([\s\S]*?)\nendstream/)?.[1] ?? "";
if (streamLength !== Buffer.byteLength(stream, "latin1")) {
  problems.push(`content /Length ${streamLength} != actual ${Buffer.byteLength(stream, "latin1")}`);
}

const drawOps = (stream.match(/\bTj\b/g) ?? []).length;

console.log(`objects: ${entries.length}, text runs: ${drawOps}, bytes: ${pdf.length}`);
if (problems.length) {
  console.error("FAILED:\n" + problems.map((problem) => ` - ${problem}`).join("\n"));
  process.exit(1);
}
console.log("PDF structure OK");
