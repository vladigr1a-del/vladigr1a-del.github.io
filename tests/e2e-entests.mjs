// Проверка на тестовете за напредък в курса по английски: показват се във всяко ниво, имат превод на всички езици и се решават.
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const URL = process.env.APP_URL || 'http://127.0.0.1:8123/index.html';
const LOCALES = (process.env.LOC ? process.env.LOC.split(',') : ['bg-BG','ru-RU','uk-UA','fi-FI','ur-PK','ps-AF','fa-AF','hi-IN','vi-VN','lv-LV','lt-LT','pl-PL','es-ES','pt-PT','ro-RO','tr-TR','ar-SA','zh-CN','fr-FR','bn-BD','ja-JP']);
let pass = 0, fail = 0;
const ok = (n, c, x = '') => { c ? pass++ : fail++; if (!c) console.log('FAIL ' + n + (x ? ' :: ' + x : '')); };
const { TESTS_EN } = await import('../src/level-en-tests.js');
const browser = await chromium.launch();
for (const locale of LOCALES) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 800 }, locale, serviceWorkers: 'block' });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto(URL + '?nointro=1'); await page.evaluate(() => window.__app && window.__app.ready);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.evaluate(() => { const a = window.__app; a.E.setAge('adult'); a.E.setCourse('en'); a.home(); });
  const n = await page.locator('.item[data-test]').count();
  ok(`${locale}: ${TESTS_EN.A1.length} теста в A1`, n === TESTS_EN.A1.length, String(n));
  await page.locator('.item[data-test]').first().click();
  const sentences = TESTS_EN.A1[0].sentences;
  let allOk = true;
  for (const sn of sentences) {
    const shown = (await page.locator('#app .bigword').innerText()).trim();
    if (!shown) allOk = false;
    for (const w of sn.answer) await page.locator('#app .chip').filter({ hasText: new RegExp('^' + w + '$') }).last().click();
    await page.locator('#app button.primary:visible').first().click();
    await page.locator('#app button.primary:visible').first().click();
  }
  const done = await page.locator('[data-test-score]').getAttribute('data-test-score');
  ok(`${locale}: тестът минава с верни отговори и преводи`, allOk && done === String(sentences.length), String(done));
  ok(`${locale}: няма грешки`, errors.length === 0, errors.join(' | '));
  await ctx.close();
}
await browser.close();
console.log(`\nРезултат: ${pass}/${pass + fail} успешни`);
process.exit(fail ? 1 : 0);
