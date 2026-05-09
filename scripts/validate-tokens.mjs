#!/usr/bin/env node
/**
 * Validate that no raw hex color values are used outside of comments
 * in TypeScript, TSX, and CSS source files.
 *
 * Usage: node scripts/validate-tokens.mjs
 * Exit code 1 if violations found, 0 if clean.
 */

import { readFileSync, readdirSync, statSync } from "fs";
import { join, relative } from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT      = join(__dirname, "..");

const INCLUDE_EXTENSIONS = [".ts", ".tsx", ".css", ".mjs"];
const EXCLUDE_DIRS       = ["node_modules", ".next", ".git", "scripts", "dist", "out"];

/** Raw hex pattern: #RGB, #RRGGBB, #RGBA, #RRGGBBAA */
const HEX_RE = /#([0-9a-fA-F]{3,8})\b/g;

/** Strip single-line comments and block comments from a line */
function stripLineComments(line) {
  // Strip // ... comments
  const slashIdx = line.indexOf("//");
  if (slashIdx !== -1) return line.slice(0, slashIdx);
  return line;
}

/** Walk directory recursively */
function* walkDir(dir) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const stat = statSync(full);
    if (stat.isDirectory()) {
      if (!EXCLUDE_DIRS.includes(entry)) yield* walkDir(full);
    } else {
      yield full;
    }
  }
}

let violations = 0;
let filesChecked = 0;

for (const filePath of walkDir(ROOT)) {
  const ext = filePath.slice(filePath.lastIndexOf("."));
  if (!INCLUDE_EXTENSIONS.includes(ext)) continue;

  const rel     = relative(ROOT, filePath);
  const content = readFileSync(filePath, "utf8");
  const lines   = content.split("\n");

  filesChecked++;

  let inBlockComment = false;

  for (let i = 0; i < lines.length; i++) {
    let line = lines[i];

    // Handle block comments
    if (inBlockComment) {
      const endIdx = line.indexOf("*/");
      if (endIdx !== -1) {
        line = line.slice(endIdx + 2);
        inBlockComment = false;
      } else {
        continue; // still inside block comment
      }
    }

    // Remove block comment start
    const blockStart = line.indexOf("/*");
    if (blockStart !== -1) {
      const blockEnd = line.indexOf("*/", blockStart);
      if (blockEnd !== -1) {
        // Inline block comment — remove it
        line = line.slice(0, blockStart) + line.slice(blockEnd + 2);
      } else {
        line = line.slice(0, blockStart);
        inBlockComment = true;
      }
    }

    // Strip single-line comment remains
    line = stripLineComments(line);

    // Skip CSS variable declarations that reference other vars (e.g. --color: #... in :root comments)
    // Actually check strictly for hex patterns
    HEX_RE.lastIndex = 0;
    let match;
    while ((match = HEX_RE.exec(line)) !== null) {
      const hex = match[0];
      // Allow 3-digit ids that happen to look like hex but are clearly not colors
      // A real color will be 3, 4, 6, or 8 hex digits
      const digitLen = match[1].length;
      if (![3, 4, 6, 8].includes(digitLen)) continue;

      console.error(`[token-violation] ${rel}:${i + 1} — raw hex "${hex}" found`);
      violations++;
    }
  }
}

console.log(`\nScanned ${filesChecked} files.`);
if (violations === 0) {
  console.log("✓ No hardcoded hex colors found. All good!");
  process.exit(0);
} else {
  console.error(`✗ ${violations} hardcoded hex color(s) found. Replace with CSS variable tokens.`);
  process.exit(1);
}
