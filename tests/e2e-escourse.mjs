// Проверка на курса по испански: думи, преводи на всички езици, начало на урок.
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const URL = process.env.APP_URL || 'http://127.0.0.1:8123/index.html';
const LOCALES = (process.env.LOC ? process.env.LOC.split(',') : ['bg-BG','en-US','ru-RU','uk-UA','fi-FI','ur-PK','ps-AF','fa-AF','hi-IN','vi-VN','lv-LV','lt-LT','pl-PL','es-ES','pt-PT','ro-RO','tr-TR','ar-SA','zh-CN','fr-FR','bn-BD','ja-JP']);
let pass = 0, fail = 0;
const ok = (n, c, x = '') => { c ? pass++ : fail++; if (!c) console.log('FAIL ' + n + (x ? ' :: ' + x : '')); };
const { WORD_GROUPS_ES, PATH_ES, TESTS_ES } = await import('../src/level-es.js');
const EXP = { words: Object.values(WORD_GROUPS_ES).reduce((n, g) => n + g.words.length, 0), groups: Object.keys(WORD_GROUPS_ES).length, a1groups: PATH_ES.A1.length };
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
  await page.evaluate(() => { const a = window.__app; a.E.setAge('adult'); a.E.setCourse('es'); a.home(); });
  const info = await page.evaluate(() => {
    const a = window.__app; const ws = a.E.allWords();
    const lvl = ws.map((w) => w.fi);
    return { course: a.E.getCourse(), n: ws.length, dup: lvl.length - new Set(lvl).size, noTr: ws.filter((w) => !w.tr).length,
      noSay: ws.filter((w) => !w.say).length, items: document.querySelectorAll('#app .item:not([data-test])').length, tests: document.querySelectorAll('#app .item[data-test]').length, h1: document.querySelector('h1')?.innerText || '' };
  });
  ok(`${locale}: курсът е испански`, info.course === 'es');
  ok(`${locale}: ${EXP.words} думи`, info.n === EXP.words, String(info.n));
  ok(`${locale}: без повтарящи се думи`, info.dup === 0, String(info.dup));
  ok(`${locale}: всяка дума има превод`, info.noTr === 0, String(info.noTr));
  ok(`${locale}: всяка дума се изговаря`, info.noSay === 0);
  ok(`${locale}: ${EXP.groups} групи в първото ниво`, info.items === EXP.a1groups, String(info.items));
  ok(`${locale}: тестове в A1`, info.tests === TESTS_ES.A1.length, String(info.tests));
  // начало на урок и първо упражнение
  await page.locator('#app .item:not([data-test])').first().click();
  await page.locator('#app button.primary').first().click();
  await page.waitForTimeout(200);
  const t = await page.locator('#app').innerText();
  ok(`${locale}: упражнението се показва`, t.length > 10 && /[a-zñáéíóú]/i.test(t), t.slice(0, 80));
  // тест за напредък: превод на всяко изречение във всички нива и преминаване на един тест
  await page.evaluate(() => { const a = window.__app; a.E.setCourse('es'); a.home(); });
  await page.locator('.item[data-test]').first().scrollIntoViewIfNeeded();
  await page.locator('.item[data-test]').first().click();
  const sentences = TESTS_ES.A1[0].sentences;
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
