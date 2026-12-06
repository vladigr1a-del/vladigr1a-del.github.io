// Проверка на курса по японски: думи, четене, преводи на всички езици, начало на урок.
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const URL = process.env.APP_URL || 'http://127.0.0.1:8123/index.html';
const LOCALES = ['bg-BG', 'en-US', 'ru-RU', 'uk-UA', 'fi-FI', 'ur-PK', 'ps-AF', 'fa-AF', 'hi-IN', 'vi-VN', 'lv-LV', 'lt-LT', 'pl-PL', 'es-ES', 'pt-PT', 'ro-RO', 'tr-TR', 'ar-SA', 'zh-CN', 'fr-FR', 'bn-BD'];
let pass = 0, fail = 0;
const ok = (n, c, x = '') => { c ? pass++ : fail++; if (!c) console.log('FAIL ' + n + (x ? ' :: ' + x : '')); };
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
  await page.evaluate(() => { const a = window.__app; a.E.setAge('adult'); a.E.setCourse('ja'); a.home(); });
  const info = await page.evaluate(() => {
    const a = window.__app; const ws = a.E.allWords();
    const lvl = ws.map((w) => w.fi);
    return { course: a.E.getCourse(), n: ws.length, dup: lvl.length - new Set(lvl).size, noTr: ws.filter((w) => !w.tr).length,
      noSay: ws.filter((w) => !w.say).length, items: document.querySelectorAll('#app .item:not([data-test])').length, h1: document.querySelector('h1')?.innerText || '' };
  });
  if (locale === 'ja-JP') continue;
  ok(`${locale}: курсът е японски`, info.course === 'ja');
  ok(`${locale}: 9045 думи`, info.n === 9045, String(info.n));
  ok(`${locale}: без повтарящи се думи`, info.dup === 0, String(info.dup));
  ok(`${locale}: всяка дума има превод`, info.noTr === 0, String(info.noTr));
  ok(`${locale}: всяка дума има четене`, info.noSay === 0);
  ok(`${locale}: 129 групи`, info.items === 129, String(info.items));
  // начало на урок и първо упражнение
  await page.locator('#app .item:not([data-test])').first().click();
  await page.locator('#app button.primary').first().click();
  await page.waitForTimeout(200);
  const t = await page.locator('#app').innerText();
  ok(`${locale}: упражнението се показва`, t.length > 10 && /[぀-ヿ一-鿿]/.test(t), t.slice(0, 80));
  ok(`${locale}: няма грешки`, errors.length === 0, errors.join(' | '));
  await ctx.close();
}
await browser.close();
console.log(`\nРезултат: ${pass}/${pass + fail} успешни`);
process.exit(fail ? 1 : 0);
