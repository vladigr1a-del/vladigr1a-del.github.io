// Добавя ниво C1 към японския курс. Вход: tools/ja/j5.txt, tools/ja/c1.txt, tools/ja/new12.txt.
// Преводите на тематичните думи се вземат от английския курс (e3_*), намиращи се вече в src/i18n/enc/*.js и src/level-en.js.
import fs from 'fs';
import { pathToFileURL } from 'url';
const ROOT = process.argv[2] || '/home/claude/vladigr1a-del.github.io/';
const T = ROOT + 'tools/ja/';
const SRC = ROOT + 'src/';
const LANGS = ['ja','en','bg','ru','ur','ps','prs','hi','vi','lv','lt','pl','es','pt','ro','tr','ar','zh','fi','uk','fr','bn'];
const lines = (f) => fs.readFileSync(f, 'utf8').split('\n').filter(Boolean);
const imp = (f) => import(pathToFileURL(f).href + '?x=' + Math.random());

const { WORD_GROUPS_JA, PATH_JA } = await imp(SRC + 'level-jac.js');
const { WORD_GROUPS_EN } = await imp(SRC + 'level-en.js');
const packs = {};
for (const l of LANGS) packs[l] = (await imp(SRC + `i18n/jac/${l}.js`)).jac;
const enc = {};
for (const l of LANGS) if (l !== 'en') enc[l] = (await imp(SRC + `i18n/enc/${l}.js`)).enc;
const bgcEn = (await imp(SRC + 'i18n/bgc/en.js'));
const enTitles = Object.values(bgcEn)[0].path;

const NEW = {};
for (const f of ['new12.txt']) for (const l of lines(T + f)) { const p = l.split('|'); if (p.length !== 23) throw new Error('колони ' + p[0]); NEW[p[0]] = Object.fromEntries(LANGS.map((lg, i) => [lg, p[i + 1]])); }

const base = {}, baseGroups = {};
for (const l of lines(T + 'j5.txt')) { const [id, ...r] = l.split('|'); const ws = r.join('|').split(';'); baseGroups[id] = ws; ws.forEach((raw, idx) => { base[raw.split('|')[0]] = { gid: id, idx, raw }; }); }

const trWord = (lang, gid, idx) => lang === 'en' ? WORD_GROUPS_EN[gid].words[idx] : enc[lang].words[gid][idx];
const EN_FALL = { e5_087: 'Safeguards and stopgaps', e5_099: 'Damaging and hindering', e5_102: 'Phrasal verbs 5', e5_103: 'Phrasal verbs 6', e5_104: 'Phrasal verbs 7', e5_105: 'Phrasal verbs 8', e5_106: 'Phrasal verbs 9', e5_107: 'Phrasal verbs 10', e4_078: 'Idioms', e4_079: 'Phrasal verbs 3', e4_080: 'Phrasal verbs 4', e4_081: 'Make and do', e4_082: 'Take and get', e4_083: 'Fixed phrases with prepositions', e4_093: 'Decisions', e4_100: 'Insects and small creatures', e4_107: 'Idioms of feeling' };
const trTitle = (lang, gid) => (lang === 'en' ? (enTitles['bc5_' + gid.slice(3)] || EN_FALL[gid]) : enc[lang].path[gid]);

const lower = new Set();
for (const g of Object.values(WORD_GROUPS_JA)) for (const w of g.words) lower.add(w.split('|')[0]);
const dispOf = (raw) => raw;
const path = [];
const groups = {};
const used = new Map();
let n = 0;
for (const l of lines(T + 'c1.txt')) {
  const [, titleKey, spec] = [l.split('|')[0], l.split('|')[1], l.split('|').slice(2).join('|')];
  n += 1;
  const gid = `ja5_${String(n).padStart(3, '0')}`;
  const items = [];
  for (const tok of spec.split(';')) {
    if (tok.startsWith('@')) {
      const g = tok.slice(1);
      baseGroups[g].forEach((raw, idx) => { const w = raw.split('|')[0]; if (lower.has(w)) { console.log('SKIP ' + w); return; } items.push({ raw, t: (lang) => trWord(lang, g, idx) }); });
    } else {
      const eq = tok.indexOf('='); const word = tok.slice(0, eq), key = tok.slice(eq + 1);
      if (!NEW[key]) throw new Error('няма понятие ' + key);
      items.push({ raw: word, t: (lang) => NEW[key][lang] });
    }
  }
  for (const it of items) { if (used.has(it.raw)) console.log('DUP ' + it.raw + ' ' + gid + ' / ' + used.get(it.raw)); used.set(it.raw, gid); }
  groups[gid] = { words: items.map((i) => i.raw) };
  const [tk, suffix] = titleKey.split('+');
  path.push({ id: gid, type: 'words', group: gid, sub: items.slice(0, 3).map((i) => i.raw.replace('|', '（') + (i.raw.includes('|') ? '）' : '')).join(', ') + '…' });
  for (const lang of LANGS) {
    const title = tk.startsWith('T:') ? NEW[tk][lang] : trTitle(lang, tk);
    if (!title) throw new Error('няма заглавие ' + lang + ' ' + tk);
    packs[lang].path[gid] = title + (suffix ? ' ' + suffix : '');
    packs[lang].words[gid] = items.map((i) => i.t(lang));
  }
}
const allGroups = { ...WORD_GROUPS_JA, ...groups };
const allPath = { ...PATH_JA, C1: path };
const js = `// Курс по японски. Дума = "писмо|четене" (кана), ако се различават. A1–A2: work/build-jac2.mjs, C1: tools/build-jac5.mjs.
export const WORD_GROUPS_JA = ${JSON.stringify(allGroups)};
export const PATH_JA = ${JSON.stringify(allPath)};
`;
fs.writeFileSync(SRC + 'level-jac.js', js);
for (const lang of LANGS) fs.writeFileSync(SRC + `i18n/jac/${lang}.js`, `// Преводи на курса по японски (${lang}, бета).\nexport const jac = ${JSON.stringify(packs[lang])};\n`);
console.log('C1 groups', path.length, 'words', Object.values(groups).reduce((a, g) => a + g.words.length, 0));
