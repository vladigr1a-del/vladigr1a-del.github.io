// Проверка на акаунта с имитиран сървър: регистрация, качване, нов телефон, изтриване.
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const URL_ = process.env.APP_URL || 'http://127.0.0.1:8123/index.html';
let failed = 0;
const ok = (n, c) => { if (!c) failed++; console.log((c ? 'PASS ' : 'FAIL ') + n); };
let cloud = null;
let deleted = false;
const session = { access_token: 'a', refresh_token: 'r', expires_in: 3600, user: { id: 'u1', email: 'x@example.com' } };
const browser = await chromium.launch();
async function phone() {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 800 }, locale: 'bg-BG', serviceWorkers: 'block' });
  await ctx.route('**/*.supabase.co/**', (route) => {
    const req = route.request(); const u = req.url();
    const json = (body) => route.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' }, body: JSON.stringify(body) });
    if (req.method() === 'OPTIONS') return json({});
    if (u.includes('/auth/v1/settings')) return json({ external: { google: false } });
    if (u.includes('/auth/v1/')) return json(session);
    if (u.includes('/rpc/delete_my_account')) { cloud = null; deleted = true; return json(null); }
    if (req.method() === 'POST') { cloud = req.postDataJSON().data; return json({}); }
    return json(cloud ? [{ data: cloud }] : []);
  });
  const page = await ctx.newPage();
  page.errors = [];
  page.on('pageerror', (e) => page.errors.push(String(e)));
  await page.goto(URL_ + '?nointro'); await page.evaluate(() => window.__app.ready);
  return page;
}
async function login(page, button) {
  await page.evaluate(() => { window.__app.E.setAge('adult'); window.__app.home(); });
  await page.locator('[aria-label="Настройки"]').first().click();
  await page.fill('[data-account] input[type=email]', 'x@example.com');
  await page.fill('[data-account] input[type=password]', 'password123');
  await page.locator('[data-account] button', { hasText: button }).click();
  await page.waitForSelector('[data-account] >> text=x@example.com');
}
const a = await phone();
await a.evaluate(() => window.__app.E.setMissionDone('m_test'));
await login(a, 'Регистрация');
ok('напредъкът се качва след регистрация', cloud && cloud.m.m_test);
const b = await phone();
await login(b, 'Вход');
ok('новият телефон получава напредъка', await b.evaluate(() => window.__app.E.missionDone('m_test')));
await b.evaluate(async () => { window.__app.E.setMissionDone('m_two'); });
await b.waitForTimeout(5000);
ok('промените се качват сами', cloud.m.m_two);
await b.evaluate(() => window.__app.E.resetAll());
await b.waitForTimeout(5000);
ok('изтриването стига до акаунта', Object.keys(cloud.m).length === 0);
await a.reload(); await a.evaluate(() => window.__app.ready); await a.waitForTimeout(500);
ok('изтритото не се връща от другия телефон', await a.evaluate(() => !window.__app.E.missionDone('m_test')) && Object.keys(cloud.m).length === 0);
await b.evaluate(() => window.__app.E.setMissionDone('m_keep'));
await b.evaluate(() => window.__app.home());
await b.locator('[aria-label="Настройки"]').first().click();
const del = b.locator('[data-account] button', { hasText: 'Изтрий акаунта' });
await del.click();
ok('първото натискане не изтрива', !deleted);
await b.locator('[data-account] button', { hasText: 'Натисни пак' }).click();
await b.waitForSelector('[data-account] input[type=email]');
ok('второто изтрива акаунта', deleted && cloud === null);
ok('напредъкът на телефона остава', await b.evaluate(() => window.__app.E.missionDone('m_keep') && !window.__app.E.getState().owner));
const c = await phone();
await c.goto(URL_ + '?nointro&ask'); await c.evaluate(() => window.__app.ready);
const finishSession = () => c.evaluate(() => { const { E, offerAccount, home } = window.__app; E.setAge('adult'); offerAccount(home); });
await finishSession();
ok('поканата излиза след първото упражнение', await c.locator('[data-later]').count() === 1);
await c.screenshot({ path: '/tmp/ask.png', fullPage: true });
await c.locator('[data-later]').click();
await finishSession();
ok('не излиза пак веднага', await c.locator('[data-later]').count() === 0);
await c.evaluate(() => { for (let i = 0; i < 3; i++) window.__app.E.advanceDay(); });
await finishSession();
ok('излиза още веднъж след 3 дни', await c.locator('[data-later]').count() === 1);
ok('няма грешки в поканата', c.errors.length === 0);
cloud = { w: {}, m: {}, t: {}, l: 'ru', r: 0 };
const d = await phone();
await login(d, 'Вход').catch(() => {});
ok('нов телефон взема езика от акаунта', await d.evaluate(() => window.__app.E.getState().lang === 'ru'));
await d.evaluate(() => window.__app.E.setLangPref(null));
await d.waitForTimeout(5000);
ok('„Автоматично“ остава след синхронизация', await d.evaluate(() => !window.__app.E.getState().lang) && !cloud.l);
ok('няма грешки', a.errors.length + b.errors.length === 0);
await browser.close();
process.exit(failed ? 1 : 0);
