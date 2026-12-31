#!/usr/bin/env node
/**
 * Data-consistency check for the Danhassan & Co. universe.
 *
 * Asserts that every portfolio company is mentioned in each of the
 * three places visitors discover companies: the homepage spotlight
 * (src/pages/Home.tsx), the portfolio page (src/pages/Portfolio.tsx),
 * and the header search index (src/components/Header.tsx).
 *
 * Company data is currently duplicated across those files, so this
 * catches drift (e.g. a company added to the portfolio but missing
 * from search). Run with: npm run check:data
 * Exits non-zero if any company is missing from any file.
 */
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = join(dirname(fileURLToPath(import.meta.url)), '..');

const FILES = [
  'src/pages/Home.tsx',
  'src/pages/Portfolio.tsx',
  'src/components/Header.tsx',
];

// `pattern` is matched case-insensitively against the raw file text.
const COMPANIES = [
  { name: 'South Atlantic Energy', pattern: /South Atlantic Energy/i },
  { name: 'Blacksand', pattern: /Blacksand/i },
  { name: 'Ironwood', pattern: /Ironwood/i },
  // Accept the short form "Harbor" (e.g. "Harbor & Hedge" or a search keyword).
  { name: 'Harbor & Hedge', pattern: /Harbor/i },
  // Word boundaries so identifiers like `rimHolding` don't count as a mention.
  { name: 'RIM', pattern: /\bRIM\b/i },
  { name: 'Broad Street', pattern: /Broad Street/i },
  { name: 'Commons', pattern: /Commons/i },
];

let failures = 0;

for (const relativePath of FILES) {
  let text;
  try {
    text = readFileSync(join(projectRoot, relativePath), 'utf8');
  } catch (error) {
    console.log(`FAIL  ${relativePath}  (could not read file: ${error.message})`);
    failures += COMPANIES.length;
    continue;
  }

  for (const company of COMPANIES) {
    if (company.pattern.test(text)) {
      console.log(`PASS  ${relativePath}  mentions ${company.name}`);
    } else {
      console.log(`FAIL  ${relativePath}  is missing ${company.name}`);
      failures += 1;
    }
  }
}

const total = FILES.length * COMPANIES.length;
if (failures > 0) {
  console.log(`\nData consistency check FAILED: ${failures} of ${total} mentions missing.`);
  process.exit(1);
}

console.log(`\nData consistency check passed: all ${COMPANIES.length} companies appear in all ${FILES.length} files.`);
