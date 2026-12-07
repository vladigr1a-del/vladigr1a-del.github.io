// Курс по френски. Вход: tools/fr/<ниво><буква>.txt (a1a.txt …), tools/fr/titles.txt (заглавия), tools/fr/tr_*.txt (преводи).
// Ред: Заглавие (английски)|група от английския курс за заглавие (по желание)|дума=превод на английски; дума=превод; …
// Изход: src/level-fr.js и src/i18n/frc/<език>.js. Преводите на значенията се вземат по английския превод от английския курс (само готови преводи), иначе от tr_*.txt, иначе остава английският.
import fs from 'fs';
import { pathToFileURL } from 'url';
const ROOT = process.argv[2] || '/home/claude/vladigr1a-del.github.io/';
const T = ROOT + 'tools/fr/', SRC = ROOT + 'src/';
const LANGS = ['ja','en','bg','ru','ur','ps','prs','hi','vi','lv','lt','pl','es','pt','ro','tr','ar','zh','fi','uk','fr','bn'];
const COLS = ['en','bg','ru','ur','ps','prs','hi','vi','lv','lt','pl','es','pt','ro','tr','ar','zh','fi','uk','fr','bn','ja'];
const imp = (f) => import(pathToFileURL(f).href + '?x=' + Math.random());
const { WORD_GROUPS_EN } = await imp(SRC + 'level-en.js');
const ENC = {};
for (const l of LANGS) if (l !== 'en') ENC[l] = (await imp(SRC + 'i18n/enc/' + l + '.js')).enc;
const key = (g) => g.toLowerCase().replace(/\s+/g, ' ').trim();
// индекс: английска дума -> [група, място]
const IDX = new Map();
for (const [gid, v] of Object.entries(WORD_GROUPS_EN)) v.words.forEach((w, i) => { if (/[()]/.test(w)) return; const k = key(w); if (!IDX.has(k)) IDX.set(k, [gid, i]); });
// ръчни преводи
const TR = new Map();
for (const f of fs.readdirSync(T).filter((x) => /^tr_.*\.txt$/.test(x))) for (const ln of fs.readFileSync(T + f, 'utf8').split('\n').filter(Boolean)) { const p = ln.split('|'); if (p.length !== COLS.length + 1) { console.error('Грешен ред в', f, ln.slice(0, 60), p.length); process.exit(1); } TR.set(key(p[0]), Object.fromEntries(COLS.map((c, i) => [c, p[i + 1]]))); }
const TITLES = new Map();
if (fs.existsSync(T + 'titles.txt')) for (const ln of fs.readFileSync(T + 'titles.txt', 'utf8').split('\n').filter(Boolean)) { const p = ln.split('|'); if (p.length !== COLS.length + 1) { console.error('Грешен ред в titles', ln.slice(0, 60), p.length); process.exit(1); } TITLES.set(p[0], Object.fromEntries(COLS.map((c, i) => [c, p[i + 1]]))); }
const files = fs.readdirSync(T).filter((x) => /^[a-c][1-9][a-z]?\.txt$/.test(x) || /^[a-z]\d[a-z]*\.txt$/.test(x)).filter((x) => !x.startsWith('tr_') && x !== 'titles.txt').sort();
const LV = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const WG = {}, PATH = {}, META = {};
const seen = new Map(); let errors = 0;
const cnt = {};
for (const f of files) {
  const lvl = +f.match(/(\d)/)[1];
  // ниво по CEFR = буква + цифра (b1 = B1). Номерата на групите остават по цифрата, за да не се губи записаният напредък.
  const level = LV[('abc'.indexOf(f[0])) * 2 + lvl - 1];
  for (const ln of fs.readFileSync(T + f, 'utf8').split('\n').filter(Boolean)) {
    cnt[lvl] = (cnt[lvl] || 0) + 1;
    const gid = 'fr' + lvl + '_' + String(cnt[lvl]).padStart(3, '0');
    const [title, reuse, rest] = ln.split('|');
    const ent = rest.split('; ').map((e) => { const i = e.lastIndexOf('='); if (i < 0) { console.error('Няма = в', gid, e); errors++; return [e, '']; } return [e.slice(0, i).trim(), e.slice(i + 1).trim()]; });
    ent.forEach(([w]) => { if (seen.has(w)) { console.error('ПОВТОРЕНИЕ', JSON.stringify(w), seen.get(w), gid); errors++; } else seen.set(w, gid); });
    WG[gid] = { words: ent.map((e) => e[0]) };
    META[gid] = { title, reuse, gl: ent.map((e) => e[1]) };
    (PATH[level] ||= []).push({ id: gid, type: 'words', group: gid, sub: ent.slice(0, 3).map((e) => e[0]).join(', ') + '…' });
  }
}
// Тестове за напредък (подреждане на думи): tools/fr/tests.txt = ниво|номер|изречение|21 превода (en,bg,ru,ur,ps,prs,hi,vi,lv,lt,pl,pt,ro,tr,ar,zh,fi,uk,fr,bn,ja)
const TL = ['en','bg','ru','ur','ps','prs','hi','vi','lv','lt','pl','es','pt','ro','tr','ar','zh','fi','uk','bn','ja'];
function scramble(answer) {
  const n = answer.length;
  let out = answer.map((_, i) => answer[(i * 3 + 2) % n]);
  if (new Set(out).size !== n) out = [...answer].reverse();
  if (out.join(' ') === answer.join(' ')) out = [...answer].reverse();
  if (out.join(' ') === answer.join(' ')) out = [...answer.slice(1), answer[0]];
  return out;
}
const TESTS_FR = {}; const TSENT = {}; for (const l of TL) TSENT[l] = {};
if (fs.existsSync(T + 'tests.txt')) for (const ln of fs.readFileSync(T + 'tests.txt', 'utf8').split('\n').filter(Boolean)) {
  const p = ln.split('|');
  if (p.length !== 3 + TL.length) { console.error('Тест: грешен брой полета', p.length, p[2]); errors++; continue; }
  const [lv, n, text] = p; const id = 'fr_test_' + lv + '_' + n;
  const answer = text.split(' ');
  if (new Set(answer).size !== answer.length) { console.error('Тест: повтаряща се дума', text); errors++; }
  const arr = (TESTS_FR[lv] ||= []); let t = arr.find((x) => x.n === +n);
  if (!t) { t = { id, level: lv, n: +n, sentences: [] }; arr.push(t); }
  t.sentences.push({ answer, words: scramble(answer) });
  TL.forEach((l, i) => { (TSENT[l][id] ||= []).push(p[3 + i]); });
}
let matched = 0, manual = 0, total = 0; const unmatched = new Set(); const noTitle = new Set();
for (const l of LANGS) {
  const path = {}, words = {};
  for (const [gid, m] of Object.entries(META)) {
    const tt = TITLES.get(m.title);
    path[gid] = l === 'en' ? m.title : tt ? tt[l] : (m.reuse && ENC[l]?.path[m.reuse]) || (noTitle.add(m.title), m.title);
    words[gid] = m.gl.map((g) => {
      const k = key(g);
      const mt = TR.get(k);
      if (mt) return mt[l] || (l === 'en' ? g : mt.en || g);
      if (l === 'en' || /^[A-Z]$/.test(g)) return g;
      const hit = !/[()]/.test(g) && IDX.get(k);
      if (hit && ENC[l].words[hit[0]] && ENC[l].words[hit[0]][hit[1]] !== undefined) return ENC[l].words[hit[0]][hit[1]];
      return g;
    });
  }
  fs.mkdirSync(SRC + 'i18n/frc', { recursive: true });
  fs.writeFileSync(SRC + 'i18n/frc/' + l + '.js', `// Преводи на курса по френски (${l}, бета).\nexport const frc = ${JSON.stringify({ path, words, s: TSENT[l] || {} })};\n`);
}
for (const m of Object.values(META)) for (const g of m.gl) { total++; const k = key(g); if (TR.has(k)) manual++; else if (!/[()]/.test(g) && IDX.has(k)) matched++; else unmatched.add(g); }
fs.writeFileSync(SRC + 'level-fr.js', `// Курс по френски. Генерирано от tools/build-fr.mjs\nexport const WORD_GROUPS_FR = ${JSON.stringify(WG)};\nexport const PATH_FR = ${JSON.stringify(PATH)};\nexport const TESTS_FR = ${JSON.stringify(TESTS_FR)};\n`);
fs.writeFileSync(T + 'unmatched.txt', [...unmatched].join('\n') + '\n');
fs.writeFileSync(T + 'notitle.txt', [...noTitle].join('\n') + '\n');
console.log('групи', Object.keys(WG).length, 'думи', total, 'готови преводи', matched, 'ръчни', manual, 'без превод', unmatched.size, 'заглавия без превод', noTitle.size, 'грешки', errors);
if (errors) process.exit(1);
