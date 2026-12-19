// Builds the Test Case Matrix from the test titles and tags in tests/**/*.spec.ts.
// Run:  npm run matrix     (writes docs/TEST_CASE_MATRIX.md and refreshes the table in README.md)
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('tests');
const files = [];
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith('.spec.ts')) files.push(p);
  }
})(root);

const rows = [];
for (const file of files) {
  const src = fs.readFileSync(file, 'utf8');
  const describe = /test\.describe\(\s*'([^']+)'/.exec(src);
  const module = describe ? describe[1].split(':')[0].trim() : 'General';
  const re = /test\(\s*'TC-(\d+): ([^']+)',\s*\{\s*tag:\s*'@(High|Medium|Low)'\s*\}/g;
  let m;
  while ((m = re.exec(src))) {
    rows.push({
      n: Number(m[1]),
      id: `TC-${m[1]}`,
      title: m[2],
      module,
      priority: m[3],
      spec: path.relative(process.cwd(), file).split(path.sep).join('/'),
    });
  }
}
rows.sort((a, b) => a.n - b.n);

const dupes = rows.filter((r, i) => rows.findIndex((x) => x.n === r.n) !== i);
if (dupes.length) {
  console.error('Duplicate IDs:', dupes.map((d) => d.id).join(', '));
  process.exit(1);
}
const missing = [];
for (let i = 1; i <= rows[rows.length - 1].n; i++) if (!rows.some((r) => r.n === i)) missing.push(`TC-${i}`);
if (missing.length) console.warn('Gaps in numbering:', missing.join(', '));

const esc = (s) => s.replace(/\|/g, '\\|');
const table =
  '| Test Case ID | Title | Module / Feature Area | Priority | Spec File |\n| --- | --- | --- | --- | --- |\n' +
  rows.map((r) => `| ${r.id} | ${esc(r.title)} | ${r.module} | ${r.priority} | \`${r.spec}\` |`).join('\n');

const count = (k) => rows.filter((r) => r.priority === k).length;
const summary = `**${rows.length} test cases** (High: ${count('High')}, Medium: ${count('Medium')}, Low: ${count('Low')})`;

fs.writeFileSync('docs/TEST_CASE_MATRIX.md', `# Test Case Matrix\n\n${summary}\n\n${table}\n`);

const readme = fs.readFileSync('README.md', 'utf8');
const updated = readme.replace(
  /<!-- MATRIX:START -->[\s\S]*<!-- MATRIX:END -->/,
  `<!-- MATRIX:START -->\n${summary}\n\n${table}\n<!-- MATRIX:END -->`,
);
fs.writeFileSync('README.md', updated);
console.log(`${summary}. Wrote docs/TEST_CASE_MATRIX.md and refreshed README.md.`);
