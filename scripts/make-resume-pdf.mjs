/**
 * Generates public/resume.pdf from the text of Darren_Caguioa_Resume.docx.
 *
 *   node scripts/make-resume-pdf.mjs
 *
 * This is a stop-gap so the "Download Resume" buttons deliver real content
 * instead of a placeholder. If you want your original Word layout, export your
 * .docx to PDF and drop it in at public/resume.pdf, same file name, no code
 * changes needed.
 *
 * Edit the CONTENT array below and re-run to regenerate.
 */
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const CONTENT = [
  { type: "name", text: "DARREN L. CAGUIOA" },
  // Phone number and house number are deliberately left out: this file is
  // served publicly from GitHub Pages, where scrapers can read it.
  { type: "contact", text: "narredcaguioa@gmail.com  |  Itogon, Benguet, Philippines" },

  { type: "heading", text: "PROFESSIONAL SUMMARY" },
  {
    type: "para",
    text: "Fourth-year Bachelor of Science in Computer Science student at Saint Louis University with a solid foundation in programming and a focus on data analysis, game development, and cybersecurity. Responsible, collaborative, and eager to learn from experienced developers. Adapts quickly to fast-paced environments and is committed to following industry best practices.",
  },

  { type: "heading", text: "EDUCATION" },
  { type: "row", left: "Bachelor of Science in Computer Science", right: "2023 - Present" },
  { type: "sub", text: "Saint Louis University" },
  { type: "row", left: "Senior High School", right: "2020 - 2022" },
  { type: "sub", text: "Pines City College" },

  { type: "heading", text: "TECHNICAL SKILLS" },
  { type: "kv", label: "Programming Languages:", text: "Java, C++" },
  { type: "kv", label: "Web Development:", text: "HTML, CSS, JavaScript, Gatsby, React.js, WordPress" },
  { type: "kv", label: "Databases:", text: "MySQL" },
  { type: "kv", label: "Networking:", text: "Cisco" },
  { type: "kv", label: "Version Control:", text: "Git (GitLab, GitHub)" },

  { type: "heading", text: "PROJECTS" },
  { type: "sub", text: "Pet Management System" },
  { type: "bullet", text: "Developed a system for managing pet records and related information." },
  { type: "sub", text: "Hangman Game (Minecraft-Style Edition)" },
  {
    type: "bullet",
    text: "Designed and developed an enhanced version of the classic Hangman game with a Minecraft-inspired theme and added features.",
  },

  { type: "heading", text: "EXPERIENCE" },
  { type: "row", left: "Software Developer Intern", right: "240 hours" },
  { type: "sub", text: "Seek Marketing Partners" },
  { type: "bullet", text: "Designed and developed a website using Gatsby and React.js." },
  { type: "bullet", text: "Identified and reported bugs and errors in WordPress to support software quality." },
  { type: "bullet", text: "Documented added features and results." },

  { type: "heading", text: "TRAINING AND CERTIFICATIONS" },
  {
    type: "bullet",
    text: "Internship Certificate, Software Development Intern - Seek Marketing Partners (240 hours), 2026",
  },
  { type: "bullet", text: "Leadership Training Program, 2020" },

  { type: "heading", text: "LANGUAGES" },
  { type: "para", text: "English  |  Tagalog  |  Ilocano" },
];

/* ------------------------------------------------------------------ */
/*  Tiny single-page PDF writer (Helvetica, no dependencies)           */
/* ------------------------------------------------------------------ */
const PAGE_HEIGHT = 842;
const MARGIN = 54;
const MAX_WIDTH = 595 - MARGIN * 2;

const ASCII_MAP = {
  "\u2014": "-",
  "\u2013": "-",
  "\u2018": "'",
  "\u2019": "'",
  "\u201c": '"',
  "\u201d": '"',
  "\u00b7": "|",
  "\u2022": "-",
};

const toAscii = (value) =>
  String(value)
    .replace(/[\u2013\u2014\u2018\u2019\u201c\u201d\u00b7\u2022]/g, (char) => ASCII_MAP[char])
    .replace(/[^\x20-\x7E]/g, "");

const escapePdf = (value) => toAscii(value).replace(/([\\()])/g, "\\$1");

/** Approximate Helvetica widths well enough for line breaking. */
const widthOf = (text, size, bold) => text.length * size * (bold ? 0.55 : 0.5);

function wrap(text, size, bold, indent = 0) {
  const limit = MAX_WIDTH - indent;
  const words = toAscii(text).split(/\s+/).filter(Boolean);
  const lines = [];
  let current = "";

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (widthOf(candidate, size, bold) > limit && current) {
      lines.push(current);
      current = word;
    } else {
      current = candidate;
    }
  }
  if (current) lines.push(current);
  return lines;
}

const ops = [];
let y = PAGE_HEIGHT - MARGIN;

const text = (value, { size = 9.5, bold = false, x = MARGIN, dy = 0 } = {}) => {
  y -= dy;
  ops.push(
    `BT /${bold ? "F2" : "F1"} ${size} Tf ${x} ${(y - size).toFixed(1)} Td (${escapePdf(value)}) Tj ET`,
  );
};

const rule = (dy = 6) => {
  y -= dy;
  ops.push(`0.80 0.83 0.87 RG 0.7 w ${MARGIN} ${y.toFixed(1)} m ${595 - MARGIN} ${y.toFixed(1)} l S`);
  y -= 2;
};

for (const block of CONTENT) {
  switch (block.type) {
    case "name":
      text(block.text, { size: 21, bold: true, dy: 0 });
      y -= 2;
      break;
    case "contact":
      text(block.text, { size: 9 });
      rule(8);
      break;
    case "heading":
      y -= 12;
      text(block.text, { size: 10, bold: true });
      y -= 1;
      rule(5);
      break;
    case "para":
      for (const line of wrap(block.text, 9.5, false)) text(line, { dy: 12 });
      break;
    case "row":
      y -= 11;
      ops.push(
        `BT /F2 10 Tf ${MARGIN} ${(y - 10).toFixed(1)} Td (${escapePdf(block.left)}) Tj ET`,
      );
      if (block.right) {
        const width = widthOf(block.right, 9, false);
        ops.push(
          `BT /F1 9 Tf ${(595 - MARGIN - width).toFixed(1)} ${(y - 9).toFixed(1)} Td (${escapePdf(block.right)}) Tj ET`,
        );
      }
      break;
    case "sub":
      text(block.text, { size: 9.5, dy: 11 });
      break;
    case "bullet": {
      y -= 11.5;
      ops.push(`BT /F1 9.5 Tf ${MARGIN + 6} ${(y - 9.5).toFixed(1)} Td (-) Tj ET`);
      for (const [index, line] of wrap(block.text, 9.5, false, 16).entries()) {
        const dy = index === 0 ? 0 : 12;
        ops.push(
          `BT /F1 9.5 Tf ${(MARGIN + 16).toFixed(1)} ${(y - 9.5 - dy).toFixed(1)} Td (${escapePdf(line)}) Tj ET`,
        );
        y -= dy;
      }
      break;
    }
    case "kv": {
      y -= 12;
      const labelWidth = widthOf(block.label, 9.5, true) + 4;
      ops.push(
        `BT /F2 9.5 Tf ${MARGIN} ${(y - 9.5).toFixed(1)} Td (${escapePdf(block.label)}) Tj ET`,
      );
      for (const [index, line] of wrap(block.text, 9.5, false, labelWidth).entries()) {
        const dy = index === 0 ? 0 : 11;
        ops.push(
          `BT /F1 9.5 Tf ${(MARGIN + labelWidth).toFixed(1)} ${(y - 9.5 - dy).toFixed(1)} Td (${escapePdf(line)}) Tj ET`,
        );
        y -= dy;
      }
      break;
    }
    default:
      break;
  }
}

const content = ops.join("\n");

const objects = [
  "<< /Type /Catalog /Pages 2 0 R >>",
  "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
  `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>`,
  "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",
  "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>",
  `<< /Length ${Buffer.byteLength(content, "latin1")} >>\nstream\n${content}\nendstream`,
];

let pdf = "%PDF-1.4\n";
const offsets = [];

objects.forEach((body, index) => {
  offsets.push(Buffer.byteLength(pdf, "latin1"));
  pdf += `${index + 1} 0 obj\n${body}\nendobj\n`;
});

const xrefStart = Buffer.byteLength(pdf, "latin1");
pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
for (const offset of offsets) {
  pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
}
pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`;

const target = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "resume.pdf");
writeFileSync(target, Buffer.from(pdf, "latin1"));
console.log(`Wrote ${target}, ${Buffer.byteLength(pdf, "latin1")} bytes, bottom y=${y.toFixed(1)}`);
