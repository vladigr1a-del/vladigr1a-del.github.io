// Проверка на курса по български: превключване, групи, думи без скоби, преводи, без грешки.
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const URL = process.env.APP_URL || 'http://127.0.0.1:8123/index.html';
const ok = (name, cond, extra = '') => console.log((cond ? 'PASS ' : 'FAIL ') + name + (extra ? ' :: ' + extra : ''));
const browser = await chromium.launch();
for (const locale of ['ru-RU', 'en-US', 'fi-FI', 'ar-SA', 'zh-CN', 'bn-BD', 'bg-BG']) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 800 }, locale, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto(URL + (URL.includes('?') ? '&' : '?') + 'nointro=1'); await page.evaluate(() => window.__app && window.__app.ready);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.evaluate(() => { window.__app.home(); });
  if (locale === 'bg-BG') {
    ok(`${locale}: няма бутон за български курс`, (await page.locator('[data-course-switch] button[lang="bg"]').count()) === 0);
  } else {
    await page.evaluate(() => { window.__app.E.setCourse('bg'); window.__app.home(); });
    const info = await page.evaluate(() => {
      const items = [...document.querySelectorAll('#app .item:not([data-test])')];
      const { E } = window.__app;
      const ws = E.allWords();
      return { n: items.length, course: E.getCourse(), words: ws.length, paren: ws.filter((w) => /\(/.test(w.fi)).length, noTr: ws.filter((w) => !w.tr).length, first: items[0]?.innerText || '', h1: document.querySelector('#app h1')?.innerText };
    });
    ok(`${locale}: курсът е български`, info.course === 'bg');
    ok(`${locale}: 107 групи в A1`, info.n === 107, String(info.n));
    ok(`${locale}: 8988 думи (6 нива)`, info.words === 8988, String(info.words));
    ok(`${locale}: няма скоби в думите`, info.paren === 0, String(info.paren));
    ok(`${locale}: всяка дума има превод`, info.noTr === 0, String(info.noTr));
    ok(`${locale}: заглавие`, /, A1$/.test(info.h1 || ''), info.h1);
    // нива до C2
    const lv = await page.evaluate(() => { const out = []; for (const l of ['A1','A2','B1','B2','C1','C2']) { window.__app.setLevel && window.__app.setLevel(l); } return out; });
    await page.locator('#app .item').first().click();
    await page.waitForTimeout(300);
    ok(`${locale}: екранът на групата се отваря`, (await page.locator('#app').innerText()).length > 20);
    ok(`${locale}: без хоризонтално превъртане`, !(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1)));
  }
  ok(`${locale}: няма грешки`, errors.length === 0, errors.join(' | '));
  await ctx.close();
}
await browser.close();
