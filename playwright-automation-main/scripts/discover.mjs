// discover.mjs - maps every page of the app: buttons, links, inputs, headings,
// tables, accessibility tree, screenshots and API calls.
//
// SAFE: it only opens pages and clicks navigation items (sidebar / tabs / header).
// It never clicks Save, Add, Delete, Log out or similar buttons.
//
// Setup once: create a file called .env.test (see instructions), then run:
//     node discover.mjs
import { chromium } from '@playwright/test';
import { config } from 'dotenv';
import fs from 'node:fs';

config({ path: '.env.test', quiet: true });

const BASE = (process.env.BASE_URL || 'https://ecorouteai.com').replace(/\/$/, '');
const USER = process.env.TEST_USER_USERNAME || process.env.TEST_USER_EMAIL || '';
const PASSWORD = process.env.TEST_USER_PASSWORD || '';
const OUT = 'discover-output';
const MAX_STATES = 45;
const DENY = /log ?out|sign ?out|delete|remove|deactivate|clear|cancel|reset/i;
const NAV_ROOTS = 'nav, aside, [role=navigation], [role=tablist], [role=menu], header';
const COMMON_PATHS = [
  '/', '/login', '/signup', '/forgot-password', '/dashboard', '/routes', '/route',
  '/optimization', '/prediction', '/predictions', '/forecast', '/map', '/collection',
  '/schedule', '/history', '/reports', '/vehicles', '/trucks', '/areas', '/data',
  '/profile', '/account', '/settings',
];

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(`${OUT}/screens`, { recursive: true });

/** Runs inside the browser: reads everything visible on the current screen. */
function extract() {
  const txt = (el) => (el.innerText || el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 80);
  const visible = (el) => {
    const r = el.getBoundingClientRect();
    const s = getComputedStyle(el);
    return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none';
  };
  const labelFor = (el) => {
    if (el.id) {
      const l = document.querySelector(`label[for="${CSS.escape(el.id)}"]`);
      if (l) return txt(l);
    }
    const w = el.closest('label');
    return w ? txt(w) : '';
  };
  const attr = (el, n) => el.getAttribute(n) || '';
  const pick = (sel, fn) => [...document.querySelectorAll(sel)].filter(visible).map(fn);
  const main = document.querySelector('main') || document.body;
  return {
    headings: pick('h1,h2,h3,h4', (e) => ({ level: e.tagName, text: txt(e) })),
    buttons: pick('button,[role=button],input[type=submit],input[type=button]', (e) => ({
      text: txt(e) || e.value || '',
      ariaLabel: attr(e, 'aria-label'),
      testId: attr(e, 'data-testid'),
      disabled: !!e.disabled,
    })),
    links: pick('a[href]', (e) => ({ text: txt(e), ariaLabel: attr(e, 'aria-label'), href: attr(e, 'href') })),
    inputs: pick('input:not([type=submit]):not([type=button]):not([type=hidden]),textarea,select', (e) => ({
      tag: e.tagName.toLowerCase(),
      type: attr(e, 'type'),
      label: labelFor(e),
      ariaLabel: attr(e, 'aria-label'),
      placeholder: attr(e, 'placeholder'),
      name: attr(e, 'name'),
      id: e.id || '',
      testId: attr(e, 'data-testid'),
      options: e.tagName === 'SELECT' ? [...e.options].map((o) => o.text.trim()) : undefined,
    })),
    tabs: pick('[role=tab]', (e) => ({ text: txt(e), selected: attr(e, 'aria-selected') })),
    tables: pick('table', (t) => ({
      headers: [...t.querySelectorAll('th')].map((h) => txt(h)),
      rows: t.querySelectorAll('tbody tr').length,
      firstRow: t.querySelector('tbody tr') ? txt(t.querySelector('tbody tr')) : '',
    })),
    dialogs: pick('[role=dialog],[role=alertdialog]', (e) => ({ text: txt(e) })),
    alerts: pick('[role=alert],[role=status]', (e) => ({ text: txt(e) })),
    pageText: (main.innerText || '').trim().replace(/\s+/g, ' ').slice(0, 1200),
  };
}

const apiCalls = new Map();
function trackApi(page) {
  page.on('response', (res) => {
    const req = res.request();
    if (!['fetch', 'xhr'].includes(req.resourceType())) return;
    const u = new URL(res.url());
    if (u.pathname.includes('cdn-cgi')) return;
    const key = `${req.method()} ${u.origin}${u.pathname}`;
    if (!apiCalls.has(key)) apiCalls.set(key, new Set());
    apiCalls.get(key).add(res.status());
  });
}

async function settle(page) {
  await page.waitForLoadState('domcontentloaded').catch(() => {});
  await page.waitForLoadState('networkidle', { timeout: 8000 }).catch(() => {});
}

async function crawl(context, phase) {
  const page = await context.newPage();
  trackApi(page);
  const sigs = new Set();
  const results = [];
  const queue = COMMON_PATHS.map((p) => BASE + p);
  const origin = new URL(BASE).origin;
  let shot = 0;

  /** Records the current screen unless an identical one was already recorded. */
  async function record(note) {
    const u = new URL(page.url());
    if (u.origin !== origin) return null;
    const data = await page.evaluate(extract);
    const sig = `${u.pathname}|${data.headings.map((h) => h.text).join(',')}|${data.pageText.slice(0, 300)}`;
    if (sigs.has(sig) || results.length >= MAX_STATES) return null;
    sigs.add(sig);
    let aria = '';
    try {
      aria = await page.locator('body').ariaSnapshot();
    } catch {
      /* older Playwright */
    }
    const name = `${phase}-${String(++shot).padStart(2, '0')}-${(u.pathname.replace(/[^a-z0-9]+/gi, '_') || 'home')}`;
    await page.screenshot({ path: `${OUT}/screens/${name}.png`, fullPage: true }).catch(() => {});
    const entry = { phase, note, finalUrl: page.url(), title: await page.title(), screenshot: `${name}.png`, aria, ...data };
    results.push(entry);
    console.log(`  + ${u.pathname}${note ? ` (${note})` : ''}`);
    return entry;
  }

  /** Clicks sidebar / tab / header items (never destructive ones) and records each screen. */
  async function explore(startUrl) {
    await page.goto(startUrl).catch(() => {});
    await settle(page);
    const labels = await page.evaluate((roots) => {
      const out = new Set();
      document.querySelectorAll(roots).forEach((r) =>
        r.querySelectorAll('button,[role=button],[role=tab],[role=menuitem],a[href]').forEach((e) => {
          const t = (e.innerText || e.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ');
          const b = e.getBoundingClientRect();
          if (t && t.length < 40 && b.width > 0 && b.height > 0) out.add(t);
        }),
      );
      return [...out];
    }, NAV_ROOTS);
    for (const label of labels) {
      if (DENY.test(label)) continue;
      await page.goto(startUrl).catch(() => {});
      await settle(page);
      const target = page.locator(NAV_ROOTS).getByText(label, { exact: true }).first();
      if (!(await target.isVisible().catch(() => false))) continue;
      await target.click({ timeout: 3000 }).catch(() => {});
      await settle(page);
      await record(`clicked "${label}"`);
    }
  }

  while (queue.length && results.length < MAX_STATES) {
    const url = queue.shift();
    try {
      await page.goto(url, { timeout: 20000 });
    } catch {
      continue;
    }
    await settle(page);
    const entry = await record('');
    if (!entry) continue;
    for (const l of entry.links) {
      try {
        const abs = new URL(l.href, entry.finalUrl);
        if (abs.origin === origin) queue.push(abs.origin + abs.pathname);
      } catch {
        /* ignore */
      }
    }
    if (phase === 'logged-in') await explore(entry.finalUrl);
  }
  await page.close();
  return results;
}

async function login(context) {
  const page = await context.newPage();
  trackApi(page);
  await page.goto(`${BASE}/login`).catch(() => {});
  await settle(page);
  const pwd = page.locator('input[type=password]').first();
  if (!(await pwd.isVisible().catch(() => false))) {
    console.log('! Could not find the login form.');
    await page.close();
    return false;
  }
  await page.getByLabel(/username|email/i).first().fill(USER);
  await pwd.fill(PASSWORD);
  await page.getByRole('button', { name: /log ?in|sign ?in/i }).first().click();
  await page.waitForURL((u) => !/login/i.test(u.pathname), { timeout: 25000 }).catch(() => {});
  await settle(page);
  const ok = !/login/i.test(new URL(page.url()).pathname);
  if (ok) {
    console.log(`Logged in. Landed on ${page.url()}`);
  } else {
    const msgs = await page.locator('[role=alert],[role=status],[class*=error i],[class*=toast i]').allInnerTexts().catch(() => []);
    console.log('! Login failed. Message on screen:', msgs.join(' | ') || '(none visible)');
    console.log('  Tip: the login box says "Username", so set TEST_USER_USERNAME in .env.test.');
  }
  await page.close();
  return ok;
}

function hints(p) {
  const q = (s) => s.replace(/'/g, "\\'");
  const out = [];
  for (const b of p.buttons) {
    const n = b.text || b.ariaLabel;
    if (n) out.push(`getByRole('button', { name: '${q(n)}' })`);
    else if (b.testId) out.push(`getByTestId('${b.testId}')   // unnamed button`);
  }
  for (const l of p.links) {
    const n = l.text || l.ariaLabel;
    if (n) out.push(`getByRole('link', { name: '${q(n)}' })   // -> ${l.href}`);
  }
  for (const i of p.inputs) {
    if (i.label) out.push(`getByLabel('${q(i.label)}')`);
    else if (i.ariaLabel) out.push(`getByLabel('${q(i.ariaLabel)}')`);
    else if (i.placeholder) out.push(`getByPlaceholder('${q(i.placeholder)}')`);
    else out.push(`// UNNAMED ${i.tag} type=${i.type} name=${i.name} id=${i.id}`);
  }
  return [...new Set(out)];
}

const browser = await chromium.launch();
const all = [];

console.log(`Mapping ${BASE} (logged out)...`);
all.push(...(await crawl(await browser.newContext(), 'public')));

if (USER && PASSWORD) {
  console.log('\nLogging in and mapping the logged-in pages...');
  const ctx = await browser.newContext();
  if (await login(ctx)) all.push(...(await crawl(ctx, 'logged-in')));
} else {
  console.log('\n(No username/password found in .env.test, so logged-in pages are skipped.)');
}
await browser.close();

fs.writeFileSync(`${OUT}/report.json`, JSON.stringify(all, null, 2));

let md = `# Site map: ${BASE}\n\nScreens recorded: ${all.length}\n`;
for (const p of all) {
  if (p.phase === 'public' && /terms-of-service|privacy-policy/.test(p.finalUrl)) continue; // already known
  md += `\n---\n\n## [${p.phase}] ${new URL(p.finalUrl).pathname}${p.note ? `  (${p.note})` : ''}\n\n`;
  md += `- URL: ${p.finalUrl}\n- Title: ${p.title}\n- Screenshot: screens/${p.screenshot}\n`;
  md += `\n**Headings:** ${p.headings.map((h) => `${h.level}: ${h.text}`).join(' | ') || '(none)'}\n`;
  if (p.tabs.length) md += `\n**Tabs:** ${p.tabs.map((t) => t.text).join(' | ')}\n`;
  if (p.tables.length) md += `\n**Tables:** ${JSON.stringify(p.tables)}\n`;
  if (p.alerts.length) md += `\n**Alerts/status:** ${p.alerts.map((a) => a.text).join(' | ')}\n`;
  for (const s of p.inputs.filter((i) => i.options)) md += `\n**Dropdown "${s.label || s.name || s.id}":** ${s.options.join(' | ')}\n`;
  md += `\n**Text on screen:** ${p.pageText}\n`;
  md += `\n**Locator hints:**\n\`\`\`\n${hints(p).join('\n') || '(none)'}\n\`\`\`\n`;
  if (p.aria) md += `\n**Accessibility tree:**\n\`\`\`yaml\n${p.aria}\n\`\`\`\n`;
}
md += `\n---\n\n## API calls seen\n\n\`\`\`\n`;
for (const [k, v] of apiCalls) md += `${k}  -> status ${[...v].join(', ')}\n`;
md += '```\n';
fs.writeFileSync(`${OUT}/report.md`, md);

console.log(`\nDone. ${all.length} screens mapped.`);
console.log(`Send me: ${OUT}/report.md  (the screens folder too, if you can)`);
