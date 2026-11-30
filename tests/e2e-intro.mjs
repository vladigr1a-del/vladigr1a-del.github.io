// Проверка на началния анимиран екран: показва се при всяко отваряне, пропуска се, стига до края.
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const URL = process.env.APP_URL || 'http://127.0.0.1:8123/index.html';
const ok = (name, cond, extra = '') => console.log((cond ? 'PASS ' : 'FAIL ') + name + (extra ? ' :: ' + extra : ''));
const browser = await chromium.launch();
for (const locale of ['bg-BG', 'en-US', 'ar-SA', 'zh-CN', 'ja-JP', 'bn-BD']) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 800 }, locale, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto(URL);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  ok(`${locale}: началният екран се показва`, (await page.locator('.intro').count()) === 1);
  ok(`${locale}: има бутон за пропускане`, (await page.locator('[data-intro-skip]').count()) === 1);
  await page.locator('[data-intro-next]').click(); await page.locator('[data-intro-next]').click();
  ok(`${locale}: на третия екран няма „пропусни“`, (await page.locator('[data-intro-skip]').count()) === 0);
  ok(`${locale}: без хоризонтално превъртане`, !(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1)));
  await page.locator('[data-intro-next]').click();
  ok(`${locale}: след края идва изборът на език за учене`, (await page.locator('.intro').count()) === 0 && [2, 3].includes(await page.locator('#app button').count()));
  await page.locator('#app button').first().click();
  ok(`${locale}: след края идва изборът на възраст`, (await page.locator('.intro').count()) === 0 && (await page.locator('#app button').count()) >= 3);
  await page.locator('#app button').nth(1).click();
  // втори път: пак се показва, пропуска се направо към началния екран
  await page.reload();
  ok(`${locale}: показва се и при следващо отваряне`, (await page.locator('.intro').count()) === 1);
  await page.locator('[data-intro-skip]').click();
  ok(`${locale}: при следващо отваряне пак се пита за език`, [2, 3].includes(await page.locator('#app button').count()));
  await page.locator('#app button').first().click();
  ok(`${locale}: пропускането води към началния екран`, (await page.locator('.intro').count()) === 0 && (await page.locator('[data-course-switch]').count()) === 1);
  ok(`${locale}: няма грешки`, errors.length === 0, errors.join(' | '));
  await ctx.close();
}
await browser.close();
