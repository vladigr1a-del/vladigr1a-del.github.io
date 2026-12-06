// Финландско съдържание на пробния курс A1 (собствено, без преводи).
// Преводите са в src/i18n/*.js. Реда на думите и стъпките тук трябва да съвпада с преводите.
// ВАЖНО: финландските изречения и думи трябва да бъдат проверени от човек, който владее езика добре.

import { WORD_GROUPS_A2, PATH_A2 as PATH_A2_BASE, MISSIONS_A2 } from './level-a2.js';
import { WORD_GROUPS_A2B, PATH_A2B, MISSIONS_A2B } from './level-a2b.js';

import { WORD_GROUPS_B, PATH_B1, PATH_B2, MISSIONS_B } from './level-b.js';
import { TESTS } from './level-tests.js';
import { WORD_GROUPS_B2C, PATH_B2C } from './level-b2c.js';
import { WORD_GROUPS_B1C, PATH_B1C } from './level-b1c.js';
import { WORD_GROUPS_A2C, PATH_A2C } from './level-a2c.js';
import { WORD_GROUPS_EXT, PATH_EXT } from './level-ext.js';
import { WORD_GROUPS_EN, PATH_EN } from './level-en.js';
import { TESTS_EN } from './level-en-tests.js';
import { TESTS_BG } from './level-bg-tests.js';
import { TESTS_JA } from './level-ja-tests.js';
import { WORD_GROUPS_BG, PATH_BG } from './level-bgc.js';
import { WORD_GROUPS_ES, PATH_ES, TESTS_ES } from './level-es.js';
import { WORD_GROUPS_FR, PATH_FR, TESTS_FR } from './level-fr.js';
import { WORD_GROUPS_JA, PATH_JA } from './level-jac.js';
import { M3_SUBS, MISSIONS_M3 } from './level-m3.js';
import { WORD_GROUPS_A1X, PATH_A1X, MISSIONS_A1X, A1_ORDER, A1_MOVED_FROM_A2 } from './level-a1x.js';

// Девет от новите уроци получават и разговорна мисия (същите думи, същият идентификатор).
const withM3 = (arr) => arr.map((p) => (M3_SUBS[p.id] ? { ...p, type: 'mission', sub: M3_SUBS[p.id] } : p));
const PATH_A2_ALL = [...PATH_A2_BASE, ...PATH_A2B];
// Част от уроците, които бяха в A2, са всъщност ниво A1 и се преместват. Думите им не се променят, затова напредъкът се запазва.
const PATH_A2 = [...PATH_A2_ALL.filter((p) => !A1_MOVED_FROM_A2.includes(p.id)), ...withM3(PATH_A2C)];
const PATH_A1_EXTRA = A1_ORDER.map((id) => PATH_A1X.find((p) => p.id === id) || PATH_A2_ALL.find((p) => p.id === id));

const WORD_GROUPS_A1 = {
  m1: {
    words: ['hei', 'moi', 'hyvää huomenta', 'hyvää päivää', 'hyvää iltaa', 'hyvää yötä', 'näkemiin', 'kiitos', 'anteeksi', 'ole hyvä', 'kyllä', 'ei'],
  },
  m2: {
    words: ['minä', 'sinä', 'nimi', 'olen', 'olet', 'mikä', 'mistä', 'asun', 'Suomessa', 'kotoisin', 'puhun', 'vähän', 'suomea', 'hauska tavata'],
  },
  num: {
    required: true,
    words: ['yksi', 'kaksi', 'kolme', 'neljä', 'viisi', 'kuusi', 'seitsemän', 'kahdeksan', 'yhdeksän', 'kymmenen',
      'yksitoista', 'kaksitoista', 'kolmetoista', 'neljätoista', 'viisitoista', 'kuusitoista', 'seitsemäntoista',
      'kahdeksantoista', 'yhdeksäntoista', 'kaksikymmentä'],
  },
  m3: {
    words: ['kahvi', 'tee', 'maito', 'sokeri', 'vesi', 'kakku', 'haluaisin', 'tässä', 'mukaan', 'euro', 'kortti', 'maksaa', 'kuinka paljon', 'kahvila'],
  },
  days: {
    required: true,
    words: ['maanantai', 'tiistai', 'keskiviikko', 'torstai', 'perjantai', 'lauantai', 'sunnuntai'],
  },
  months: {
    required: true,
    words: ['tammikuu', 'helmikuu', 'maaliskuu', 'huhtikuu', 'toukokuu', 'kesäkuu', 'heinäkuu', 'elokuu', 'syyskuu', 'lokakuu', 'marraskuu', 'joulukuu'],
  },
  m4: {
    words: ['äiti', 'isä', 'sisko', 'veli', 'lapsi', 'poika', 'tytär', 'isoäiti', 'isoisä', 'perhe', 'vanhemmat', 'mies', 'vaimo', 'ystävä'],
  },
};

// Път: ред на уроците. type: 'mission' (разговор + думи) или 'words' (само думи)
export const PATH = [
  { id: 'm1', type: 'mission', group: 'm1', sub: 'Hei, kiitos' },
  { id: 'm2', type: 'mission', group: 'm2', sub: 'Nimeni on…' },
  { id: 'num', type: 'words', group: 'num', sub: 'yksi, kaksi, kolme…', required: true },
  { id: 'm3', type: 'mission', group: 'm3', sub: 'Haluaisin kahvin' },
  { id: 'days', type: 'words', group: 'days', sub: 'maanantai, tiistai…', required: true },
  { id: 'months', type: 'words', group: 'months', sub: 'tammikuu, helmikuu…', required: true },
  { id: 'm4', type: 'mission', group: 'm4', sub: 'Minulla on sisko' },
];

// Стъпки на мисиите (само финландски текст и структура).
// choose: избор на отговор; arrange: подреждане на думи; speak: кажи на глас (самоотбелязване)
// В текста „{from}“ се заменя с примерна държава според езика на приложението (напр. „Bulgariasta“).
const MISSIONS_A1 = {
  m1: {
    steps: [
      { type: 'choose', partner: 'Huomenta!', options: ['Huomenta!', 'Hyvää yötä.', 'Näkemiin.'], correct: 0, wordFi: 'hyvää huomenta' },
      { type: 'choose', partner: 'Kiitos paljon!', options: ['Ole hyvä.', 'Anteeksi.', 'Hyvää yötä.'], correct: 0, wordFi: 'ole hyvä' },
      {
        type: 'arrange', partner: 'Näkemiin!',
        words: ['näkemiin', 'Kiitos', 'ja'], answer: ['Kiitos', 'ja', 'näkemiin'],
        blocks: [{ text: 'Kiitos', tone: 'accent' }, { text: 'ja', tone: 'success' }, { text: 'näkemiin', tone: 'warning' }],
        wordFi: 'ja',
      },
      { type: 'speak', partner: 'Hyvää päivää!', target: 'Hyvää päivää!', wordFi: 'hyvää päivää' },
    ],
  },
  m2: {
    steps: [
      { type: 'choose', partner: 'Hei! Mikä sinun nimesi on?', options: ['Nimeni on Ivan.', 'Haluaisin kahvin.', 'Hyvää yötä.'], correct: 0, wordFi: 'nimi' },
      { type: 'choose', partner: 'Mistä olet kotoisin?', options: ['Olen {from}.', 'Kiitos paljon.', 'Näkemiin.'], correct: 0, wordFi: 'kotoisin' },
      {
        type: 'arrange', partner: 'Missä asut?',
        words: ['Suomessa', 'asun', 'Minä'], answer: ['Minä', 'asun', 'Suomessa'],
        blocks: [{ text: 'Minä', tone: 'accent' }, { text: 'asun', tone: 'success' }, { text: 'Suomessa', tone: 'warning' }],
        wordFi: 'asun',
      },
      { type: 'speak', partner: 'Puhutko suomea?', target: 'Puhun vähän suomea.', wordFi: 'puhun' },
    ],
  },
  m3: {
    steps: [
      { type: 'choose', partner: 'Hei! Mitä saisi olla?', options: ['Haluaisin yhden kahvin, kiitos.', 'Minä olen kahvi.', 'Missä on asema?'], correct: 0, wordFi: 'kahvi' },
      { type: 'choose', partner: 'Selvä. Haluatko maitoa?', options: ['Hyvää yötä.', 'Kyllä, kiitos.', 'Kuinka paljon?'], correct: 1, wordFi: 'maito' },
      {
        type: 'arrange', partner: 'Tässä vai mukaan?',
        words: ['kiitos', 'Haluaisin', 'mukaan', 'sen'], answer: ['Haluaisin', 'sen', 'mukaan', 'kiitos'],
        blocks: [{ text: 'Haluaisin', tone: 'accent' }, { text: 'sen', tone: 'success' }, { text: 'mukaan', tone: 'warning' }, { text: 'kiitos', tone: 'pro' }],
        wordFi: 'mukaan',
      },
      { type: 'speak', partner: 'Se tekee 4,50 euroa.', target: 'Voinko maksaa kortilla?', wordFi: 'kortti' },
    ],
  },
  m4: {
    steps: [
      { type: 'choose', partner: 'Hei! Onko sinulla sisaruksia?', options: ['Kyllä, minulla on sisko.', 'Haluaisin kahvin.', 'Missä on asema?'], correct: 0, wordFi: 'sisko' },
      { type: 'choose', partner: 'Mikä hänen nimensä on?', options: ['Kuinka paljon se maksaa?', 'Hänen nimensä on Elena.', 'Tänään on kylmä.'], correct: 1, wordFi: 'nimi' },
      {
        type: 'arrange', partner: 'Onko sinulla lapsia?',
        words: ['lasta', 'kaksi', 'Minulla', 'on'], answer: ['Minulla', 'on', 'kaksi', 'lasta'],
        blocks: [{ text: 'Minulla on', tone: 'accent' }, { text: 'kaksi', tone: 'success' }, { text: 'lasta', tone: 'warning' }],
        wordFi: 'lapsi',
      },
      { type: 'speak', partner: 'Kerro perheestäsi!', target: 'Minulla on sisko ja veli.', wordFi: 'veli' },
    ],
  },
};

// Всички нива заедно. PATH остава пътят на A1; LEVELS описва всяко ниво поотделно.
export const WORD_GROUPS = { ...WORD_GROUPS_A1, ...WORD_GROUPS_A2, ...WORD_GROUPS_A2B, ...WORD_GROUPS_B, ...WORD_GROUPS_A1X, ...WORD_GROUPS_A2C, ...WORD_GROUPS_B1C, ...WORD_GROUPS_B2C, ...WORD_GROUPS_EXT, ...WORD_GROUPS_EN, ...WORD_GROUPS_BG, ...WORD_GROUPS_JA, ...WORD_GROUPS_ES, ...WORD_GROUPS_FR };
export const MISSIONS = { ...MISSIONS_A1, ...MISSIONS_A2, ...MISSIONS_A2B, ...MISSIONS_B, ...MISSIONS_A1X, ...MISSIONS_M3 };
export const LEVELS = [
  { id: 'A1', path: [...PATH, ...PATH_A1_EXTRA, ...PATH_EXT.A1] },
  { id: 'A2', path: [...PATH_A2, ...PATH_EXT.A2] },
  { id: 'B1', path: [...PATH_B1, ...withM3(PATH_B1C), ...PATH_EXT.B1] },
  { id: 'B2', path: [...PATH_B2, ...withM3(PATH_B2C), ...PATH_EXT.B2] },
  { id: 'C1', path: [...(PATH_EXT.C1 || [])] },
  { id: 'C2', path: [...(PATH_EXT.C2 || [])] },
];
// Втори курс: английски (за хора, които говорят друг език). Нивата идват поетапно.
export const LEVELS_EN = Object.entries(PATH_EN).map(([id, path]) => ({ id, path }));
export const LEVELS_BG = Object.entries(PATH_BG).map(([id, path]) => ({ id, path }));
export const LEVELS_JA = Object.entries(PATH_JA).map(([id, path]) => ({ id, path }));
export const LEVELS_ES = Object.entries(PATH_ES).map(([id, path]) => ({ id, path }));
export const LEVELS_FR = Object.entries(PATH_FR).map(([id, path]) => ({ id, path }));
export const COURSES = {
  fi: { id: 'fi', levels: LEVELS, speech: 'fi-FI', html: 'fi' },
  en: { id: 'en', levels: LEVELS_EN, speech: 'en-US', html: 'en' },
  bg: { id: 'bg', levels: LEVELS_BG, speech: 'bg-BG', html: 'bg' },
  ja: { id: 'ja', levels: LEVELS_JA, speech: 'ja-JP', html: 'ja' },
  es: { id: 'es', levels: LEVELS_ES, speech: 'es-ES', html: 'es' },
  fr: { id: 'fr', levels: LEVELS_FR, speech: 'fr-FR', html: 'fr' },
};
export const ALL_PATH = LEVELS.flatMap((l) => l.path);
export function courseOfGroup(group) { return WORD_GROUPS_EN[group] ? 'en' : WORD_GROUPS_BG[group] ? 'bg' : WORD_GROUPS_JA[group] ? 'ja' : WORD_GROUPS_ES[group] ? 'es' : WORD_GROUPS_FR[group] ? 'fr' : 'fi'; }
export function levelGroups(id, course = 'fi') { return COURSES[course].levels.find((l) => l.id === id).path.map((p) => p.group); }
export function levelOfGroup(group) {
  const l = [...LEVELS, ...LEVELS_EN, ...LEVELS_BG, ...LEVELS_JA, ...LEVELS_ES, ...LEVELS_FR].find((lv) => lv.path.some((p) => p.group === group));
  return l ? l.id : null;
}

export { TESTS };
export function testsOf(levelId, course = 'fi') { return course === 'fi' ? (TESTS[levelId] || []) : course === 'es' ? (TESTS_ES[levelId] || []) : course === 'fr' ? (TESTS_FR[levelId] || []) : course === 'en' ? (TESTS_EN[levelId] || []) : course === 'bg' ? (TESTS_BG[levelId] || []) : course === 'ja' ? (TESTS_JA[levelId] || []) : []; }
