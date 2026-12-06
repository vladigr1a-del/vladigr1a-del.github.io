// Тестове за напредък на курса по японски. Вход: tools/ja/tests.txt = ниво|номер|изречение|20 превода + es
// (bg,ru,ur,ps,prs,hi,vi,lv,lt,pl,es,pt,ro,tr,ar,zh,fi,uk,fr,bn,en); изречението е с интервали между части (чипове). Изход: src/level-ja-tests.js (TESTS_JA) и поле `s` във всеки src/i18n/jac/<език>.js.
import fs from 'fs';
const ROOT = process.argv[2] || '/home/claude/vladigr1a-del.github.io/';
const TL = ['bg','ru','ur','ps','prs','hi','vi','lv','lt','pl','es','pt','ro','tr','ar','zh','fi','uk','fr','bn','en'];
function scramble(answer) {
  const n = answer.length;
  let out = answer.map((_, i) => answer[(i * 3 + 2) % n]);
  if (new Set(out).size !== n) out = [...answer].reverse();
  if (out.join(' ') === answer.join(' ')) out = [...answer].reverse();
  if (out.join(' ') === answer.join(' ')) out = [...answer.slice(1), answer[0]];
  return out;
}
const TESTS = {}; const S = {}; for (const l of TL) S[l] = {};
let errors = 0;
for (const ln of fs.readFileSync(ROOT + 'tools/ja/tests.txt', 'utf8').split('\n').filter(Boolean)) {
  const p = ln.split('|');
  if (p.length !== 3 + TL.length) { console.error('Грешен брой полета', p.length, p[2]); errors++; continue; }
  const [lv, n, text] = p; const id = 'ja_test_' + lv + '_' + n;
  const answer = text.split(' ');
  if (new Set(answer.map((w) => w.toLowerCase())).size !== answer.length) { console.error('Повтаряща се дума:', text); errors++; }
  if (/[.,;:!?。、？！]/.test(text)) { console.error('Препинателен знак:', text); errors++; }
  const arr = (TESTS[lv] ||= []); let t = arr.find((x) => x.n === +n);
  if (!t) { t = { id, level: lv, n: +n, sentences: [] }; arr.push(t); }
  t.sentences.push({ answer, words: scramble(answer) });
  TL.forEach((l, i) => { (S[l][id] ||= []).push(p[3 + i]); });
}
fs.writeFileSync(ROOT + 'src/level-ja-tests.js', `// Тестове за напредък на курса по японски. Генерирано от tools/build-entests.mjs\nexport const TESTS_JA = ${JSON.stringify(TESTS)};\n`);
for (const l of TL) {
  const f = ROOT + 'src/i18n/jac/' + l + '.js';
  const src = fs.readFileSync(f, 'utf8');
  const m = src.match(/^([\s\S]*?export const jac = )([\s\S]*);\s*$/);
  if (!m) { console.error('Не мога да прочета', f); errors++; continue; }
  const obj = JSON.parse(m[2]); obj.s = S[l];
  fs.writeFileSync(f, m[1] + JSON.stringify(obj) + ';\n');
}
console.log('нива', Object.keys(TESTS).join(','), 'теста', Object.values(TESTS).flat().length, 'грешки', errors);
if (errors) process.exit(1);
