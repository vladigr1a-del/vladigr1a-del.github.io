// Двигател: запазване на напредъка, умно повторение, подбор на думи за сесия.
import { WORD_GROUPS, PATH, ALL_PATH, COURSES, courseOfGroup } from './content.js';
import { wordMeaning, getLang } from './i18n.js';
import { CONFIG, paywallOn } from './config.js';
import { levelOfGroup } from './content.js';
import { EMOJI } from './emoji.js';
import { toRomaji } from './romaji.js';

const KEY = 'finapp.v1';
// След успешно повторение думата се връща след 1, 3, 7, 14, 30 дни.
export const INTERVALS = [1, 3, 7, 14, 30];
// Дума е „научена“ след три успешни повторения (box >= 2).
export const KNOWN_BOX = 2;

// Имената на профилите са в преводите (ageKid, ageAdult, ageSenior).
export const AGE = {
  kid: { newPerSession: 5, scale: 1 },
  adult: { newPerSession: 6, scale: 1 },
  senior: { newPerSession: 4, scale: 1.25 },
};

function defaults() {
  // lang: null = автоматично (езикът на телефона)
  return { v: 1, age: null, lang: null, words: {}, missions: {}, tests: {}, dayOffset: 0, trialStart: null, unlocked: false, course: 'fi' };
}

let state = load();

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return defaults();
    const parsed = JSON.parse(raw);
    return Object.assign(defaults(), parsed);
  } catch (e) {
    return defaults();
  }
}

const saveHooks = [];
export function onSave(f) { saveHooks.push(f); }

function store() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch (e) {
    /* хранилището може да не е налично */
  }
}

export function save() {
  store();
  saveHooks.forEach((f) => f());
}

export function getState() { return state; }

export function resetAll() {
  const keepLang = state.lang;
  const keepTrial = { trialStart: state.trialStart, unlocked: state.unlocked, course: state.course };
  state = defaults();
  state.lang = keepLang;
  Object.assign(state, keepTrial);
  state.resetAt = Date.now(); // за да не се върне изтритото от акаунта
  save();
}

export function setAge(age) { state.age = age; save(); }
export function setLangPref(lang) { state.lang = lang; save(); }
export function getCourse() { return ['en', 'bg', 'ja', 'es', 'fr'].includes(state.course) ? state.course : 'fi'; }
export function setCourse(c) { state.course = ['en', 'bg', 'ja', 'es', 'fr'].includes(c) ? c : 'fi'; save(); }

export function today() {
  const d = new Date();
  return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000) + state.dayOffset;
}

function realToday() {
  const d = new Date();
  return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
}

// Пробният период тръгва при първото отваряне и не се нулира при изтриване на напредъка.
export function ensureTrial() {
  if (state.trialStart === null || state.trialStart === undefined) { state.trialStart = realToday(); save(); }
}
export function trialDaysLeft() {
  ensureTrial();
  return Math.max(0, CONFIG.trialDays - (today() - state.trialStart));
}
export function trialDaysUsed() {
  ensureTrial();
  return Math.max(0, today() - state.trialStart);
}
export function setUnlocked(v) { state.unlocked = !!v; save(); }
export function isUnlocked() { return !!state.unlocked; }

export function isLevelLocked(levelId) {
  if (!paywallOn() || state.unlocked) return false;
  if (CONFIG.freeLevels.includes(levelId)) return false;
  return trialDaysLeft() <= 0;
}
export function isGroupLocked(group) { return isLevelLocked(levelOfGroup(group)); }

export function surpriseDone() { return state.surprise === today(); }
export function setSurpriseDone() { state.surprise = today(); save(); }
// 5 случайни вече започнати думи за изненадата на деня
export function surpriseWords(groups) {
  const w = (groups ? wordsOf(groups) : allWords()).filter((x) => wState(x.id).box >= 0);
  return w.sort(() => Math.random() - 0.5).slice(0, 5);
}
export function advanceDay() { state.dayOffset += 1; save(); }

// Всички думи като обекти
let _wc = { key: '', all: [], by: new Map() };
export function allWords() {
  const key = getCourse() + '|' + getLang();
  if (_wc.key !== key) { const all = buildWords(); const by = new Map(); for (const w of all) { if (!by.has(w.group)) by.set(w.group, []); by.get(w.group).push(w); } _wc = { key, all, by }; }
  return _wc.all.slice();
}
function buildWords() {
  const out = [];
  const course = getCourse();
  for (const gid of Object.keys(WORD_GROUPS)) {
    if (courseOfGroup(gid) !== course) continue;
    WORD_GROUPS[gid].words.forEach((raw, idx) => {
      // Думите в курса по английски могат да имат пояснение в скоби; то не се показва и не се изговаря.
      if (course === 'ja') {
        // японска дума: "писмо|четене" -> показва се писмо（четене）, говори се четенето, микрофонът приема и двете
        const [kj, kn0] = raw.split('|'); const kn = kn0 && kn0 !== kj ? kn0 : undefined;
        const rom = /^ja[12]_/.test(gid) ? ' · ' + toRomaji(kn || kj) : '';
        out.push({ id: gid + ':' + raw, group: gid, fi: (kn ? kj + '（' + kn + '）' : kj) + rom, say: kn || kj, alt: kn ? [kj, kn] : [kj], tr: wordMeaning(gid, idx) });
        return;
      }
      if (course === 'fr') {
        // френска дума: със или без член/предлог; микрофонът приема и двата вида
        const bare = raw.replace(/^((le|la|les|un|une|des|du|de la)\s+|l'|de l')/i, '');
        out.push({ id: gid + ':' + raw, group: gid, fi: raw, say: raw, alt: bare && bare !== raw ? [raw, bare] : [raw], tr: wordMeaning(gid, idx) });
        return;
      }
      if (course === 'es') {
        // испанска дума: със или без член; микрофонът приема и двата вида
        const bare = raw.replace(/^(el|la|los|las|un|una)\s+/i, '');
        out.push({ id: gid + ':' + raw, group: gid, fi: raw, say: raw, alt: bare !== raw ? [raw, bare] : [raw], tr: wordMeaning(gid, idx) });
        return;
      }
      const fi = course !== 'fi' ? raw.replace(/\s*\([^)]*\)\s*$/, '') : raw;
      // tr е значението на езика на приложението
      out.push({ id: gid + ':' + raw, group: gid, fi, tr: wordMeaning(gid, idx) });
    });
  }
  return out;
}

export function wordsOf(group) {
  allWords();
  if (Array.isArray(group)) return group.flatMap((g) => _wc.by.get(g) || []);
  return (_wc.by.get(group) || []).slice();
}

export function wState(id) {
  return state.words[id] || { box: -1, due: 0 };
}

export function isKnown(id) { return wState(id).box >= KNOWN_BOX; }

export function groupCounts(group) {
  const ws = group ? wordsOf(group) : allWords();
  let k = 0, p = 0, n = 0;
  for (const w of ws) {
    const s = wState(w.id);
    if (s.box === -1) n++; else if (s.box >= KNOWN_BOX) k++; else p++;
  }
  return { known: k, learning: p, fresh: n, total: ws.length };
}

export function dueWords(group) {
  const t = today();
  const ws = group ? wordsOf(group) : allWords();
  return ws.filter((w) => { const s = wState(w.id); return s.box >= 0 && s.due <= t && !isGroupLocked(w.group); });
}

export function freshWords(group, limit) {
  let ws;
  if (group) {
    ws = wordsOf(group).filter((w) => wState(w.id).box === -1);
  } else {
    // по реда на пътя: първата група, която още има нови думи
    ws = [];
    for (const item of COURSES[getCourse()].levels.flatMap((l) => l.path)) {
      if (isGroupLocked(item.group)) continue;
      const g = wordsOf(item.group).filter((w) => wState(w.id).box === -1);
      if (g.length) { ws = g; break; }
    }
  }
  return ws.slice(0, limit);
}

// Нови думи от текущото ниво, различни при всяко извикване
export function freshInLevel(groups, limit) {
  const ws = wordsOf(groups).filter((w) => wState(w.id).box === -1 && !isGroupLocked(w.group));
  for (let i = ws.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [ws[i], ws[j]] = [ws[j], ws[i]]; }
  return ws.slice(0, limit);
}

export function ageProfile() { return AGE[state.age] || AGE.adult; }

// Сесия: думи за повторение + нови думи.
export function buildSession(group, levelGroups) {
  const due = dueWords(levelGroups || group).slice(0, 12); // повторения само от същото ниво
  const fresh = levelGroups ? freshInLevel(levelGroups, ageProfile().newPerSession) : freshWords(group, ageProfile().newPerSession);
  return { due, fresh, list: due.concat(fresh) };
}

// Видове задачи за дума според напредъка ѝ
export function taskSequence(w) {
  const s = wState(w.id);
  const canLetters = !/\s/.test(w.fi) && w.fi.length <= 10;
  const pic = !!EMOJI[w.fi];
  // всеки път различна комбинация – за да не е еднообразно
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  let seq;
  if (s.box === -1) seq = [pic ? 'picture' : 'tr', pick(['listen', 'fi']), pick(['say', 'letters'])];
  else if (s.box < KNOWN_BOX) seq = [pick(pic ? ['picture', 'listen', 'fi'] : ['listen', 'fi']), pick(['letters', 'listen'])];
  else seq = [pick(['letters', 'listen'])];
  return seq.map((t) => (t === 'letters' && !canLetters ? 'fi' : t));
}

// Прилага резултатите от сесията. fails: множество от id на думи с грешка.
export function applyResults(list, fails) {
  const t = today();
  let newlyKnown = 0;
  for (const w of list) {
    const s = wState(w.id);
    let box;
    let due;
    if (fails.has(w.id)) {
      box = Math.max(0, s.box === -1 ? 0 : s.box - 1);
      due = t + 1;
    } else {
      box = Math.min(INTERVALS.length - 1, s.box + 1);
      due = t + INTERVALS[box];
      if (box === KNOWN_BOX && s.box < KNOWN_BOX) newlyKnown++;
    }
    state.words[w.id] = { box, due };
  }
  save();
  return newlyKnown;
}

// Минимално „знам този набор“: всички думи на групата стават научени.
export function markGroupKnown(group) {
  const t = today();
  for (const w of wordsOf(group)) {
    state.words[w.id] = { box: KNOWN_BOX, due: t + INTERVALS[KNOWN_BOX] };
  }
  save();
}

// Тестове за напредък: пази се най-добрият резултат (колко изречения са подредени без подсказка).
export function testResult(id) { return (state.tests && state.tests[id]) || null; }
export function setTestResult(id, k, n) {
  if (!state.tests) state.tests = {};
  const old = state.tests[id];
  state.tests[id] = { k: old ? Math.max(old.k, k) : k, n, last: k, runs: (old ? old.runs : 0) + 1 };
  save();
}

export function missionDone(id) { return !!state.missions[id]; }
export function setMissionDone(id) { state.missions[id] = true; save(); }

export function pathStatus(item) {
  if (item.type === 'mission') {
    return missionDone(item.id) ? 'done' : 'todo';
  }
  const c = groupCounts(item.group);
  return c.known === c.total ? 'done' : 'todo';
}

export function dueBuckets() {
  const t = today();
  const b = { d1: 0, d3: 0, d7: 0, later: 0 };
  for (const w of allWords()) {
    const s = wState(w.id);
    if (s.box < 0) continue;
    const d = s.due - t;
    if (d <= 1) b.d1++; else if (d <= 3) b.d3++; else if (d <= 7) b.d7++; else b.later++;
  }
  return b;
}

export function requiredDone() {
  if (getCourse() !== 'fi') return false;
  return PATH.filter((p) => p.required).every((p) => pathStatus(p) === 'done');
}

// ---------- резервно копие (код за пренос на нов телефон) ----------
// Пази се само напредъкът (думи, уроци, профил, език). Пробният период и покупката не се пренасят.
const CODE_PREFIX = 'FIN2.';

function toB64(bytes) {
  let bin = '';
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function fromB64(str) {
  const b = atob(str.replace(/-/g, '+').replace(/_/g, '/'));
  const out = new Uint8Array(b.length);
  for (let i = 0; i < b.length; i++) out[i] = b.charCodeAt(i);
  return out;
}
async function pipe(bytes, stream) {
  const res = new Response(new Blob([bytes]).stream().pipeThrough(stream));
  return new Uint8Array(await res.arrayBuffer());
}

export async function exportCode() {
  const data = { a: state.age, l: state.lang, d: state.dayOffset, w: state.words, m: state.missions, t: state.tests || {} };
  const raw = new TextEncoder().encode(JSON.stringify(data));
  const bytes = typeof CompressionStream === 'function' ? await pipe(raw, new CompressionStream('gzip')) : raw;
  return CODE_PREFIX + (typeof CompressionStream === 'function' ? 'z' : 'r') + toB64(bytes);
}

export async function importCode(code) {
  try {
    const c = String(code || '').replace(/\s+/g, '');
    if (!c.startsWith(CODE_PREFIX)) return false;
    const mode = c[CODE_PREFIX.length];
    let bytes = fromB64(c.slice(CODE_PREFIX.length + 1));
    if (mode === 'z') bytes = await pipe(bytes, new DecompressionStream('gzip'));
    else if (mode !== 'r') return false;
    const data = JSON.parse(new TextDecoder().decode(bytes));
    if (!data || typeof data.w !== 'object' || typeof data.m !== 'object') return false;
    for (const v of Object.values(data.w)) if (!v || typeof v.box !== 'number' || typeof v.due !== 'number') return false;
    state.words = data.w;
    state.missions = data.m;
    state.tests = data.t && typeof data.t === 'object' ? data.t : {};
    if (data.a === 'kid' || data.a === 'adult' || data.a === 'senior') state.age = data.a;
    if (typeof data.l === 'string' || data.l === null) state.lang = data.l;
    state.dayOffset = typeof data.d === 'number' ? data.d : 0;
    save();
    return true;
  } catch (e) {
    return false;
  }
}

// ---------- сливане с напредъка в акаунта ----------
// Взима по-напредналото от телефона и от акаунта. Пробният период и покупката не участват.
export function mergeCloud(remote, userId) {
  const r = remote && typeof remote === 'object' ? remote : {};
  const mine = state.resetAt || 0;
  const theirs = r.r || 0;
  // Друг акаунт на същия телефон или по-ново изтриване в акаунта: местният напредък се заменя.
  const dropLocal = (state.owner && state.owner !== userId) || theirs > mine;
  const dropRemote = !dropLocal && mine > theirs;
  if (dropLocal) { state.words = {}; state.missions = {}; state.tests = {}; }
  if (!dropRemote) {
    for (const [id, w] of Object.entries(r.w || {})) {
      if (!w || typeof w.box !== 'number' || typeof w.due !== 'number') continue;
      const l = state.words[id];
      if (!l || w.box > l.box || (w.box === l.box && w.due > l.due)) state.words[id] = { box: w.box, due: w.due };
    }
    for (const [id, done] of Object.entries(r.m || {})) if (done) state.missions[id] = true;
    if (!state.tests) state.tests = {};
    for (const [id, x] of Object.entries(r.t || {})) {
      const l = state.tests[id];
      if (!l || x.runs > l.runs) state.tests[id] = { ...x, k: l ? Math.max(l.k, x.k) : x.k };
      else l.k = Math.max(l.k, x.k);
    }
    if (!state.age && AGE[r.a]) state.age = r.a;
    // езикът от акаунта се взема само при първо свързване на телефона, иначе „Автоматично“ не може да се задържи
    if (state.owner !== userId && !state.lang && typeof r.l === 'string') state.lang = r.l;
  }
  state.resetAt = Math.max(mine, theirs);
  state.owner = userId;
  store(); // без save(), за да не тръгне ново качване
  return { a: state.age, l: state.lang, w: state.words, m: state.missions, t: state.tests || {}, r: state.resetAt };
}

export function forgetOwner() { delete state.owner; store(); }

// Иска от браузъра да не изтрива данните при липса на място.
export async function requestPersist() {
  try {
    if (navigator.storage && navigator.storage.persist) return await navigator.storage.persist();
  } catch (e) { /* не е налично */ }
  return false;
}
