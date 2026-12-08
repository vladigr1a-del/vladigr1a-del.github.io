import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const browser = await chromium.launch();
let failed = 0;
for (const lang of ['bg', 'en', 'ru', 'uk', 'fi', 'fr', 'es', 'pt', 'ro', 'pl', 'lt', 'lv', 'tr', 'vi', 'ar', 'ur', 'ps', 'prs', 'hi', 'bn', 'zh', 'ja', 'phone']) {
  const ctx = await browser.newContext({ locale: lang === 'phone' ? 'fi-FI' : 'en-US', viewport: { width: 390, height: 800 }, serviceWorkers: 'block' });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.goto('http://localhost:8123/privacy.html' + (lang === 'phone' ? '' : '?lang=' + lang));
  await page.waitForSelector('h2', { timeout: 5000 }).catch(() => {});
  const text = await page.locator('body').innerText();
  const ok = await page.locator('h2').count() === 6 && !text.includes('{') && !errors.length && (lang !== 'phone' || text.includes('Tietosuojaseloste'));
  if (!ok) failed++;
  console.log(ok ? 'PASS' : 'FAIL', lang);
  if (lang === 'bg') await page.screenshot({ path: '/tmp/priv.png' });
  await ctx.close();
}
await browser.close();
process.exit(failed ? 1 : 0);
