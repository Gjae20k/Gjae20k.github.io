/**
 * Checks the JSON-LD block in a page.
 *
 * Usage: node scripts/check-structured-data.mjs <url|file>
 * Exits non-zero when the block is missing, does not parse, or is not a Person.
 */
import { readFile } from "node:fs/promises";

const source = process.argv[2];
if (!source) {
  console.error("Usage: node scripts/check-structured-data.mjs <url|file>");
  process.exit(1);
}

const html = source.startsWith("http")
  ? await (await fetch(source)).text()
  : await readFile(source, "utf8");

const match = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
if (!match) {
  console.error("No JSON-LD block found.");
  process.exit(1);
}

let data;
try {
  data = JSON.parse(match[1]);
} catch (error) {
  console.error(`The JSON-LD block does not parse: ${error.message}`);
  process.exit(1);
}

if (data["@type"] !== "Person") {
  console.error(`Expected @type Person, found ${data["@type"] || "nothing"}.`);
  process.exit(1);
}

const links = Array.isArray(data.sameAs) ? data.sameAs.length : 0;
console.log(`JSON-LD ok: ${data.name} (${data.jobTitle}), ${links} profile links.`);
