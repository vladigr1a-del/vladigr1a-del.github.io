// Многоезичност: откриване на езика на телефона и достъп до преводите.
import { bg } from './i18n/bg.js';
import { en } from './i18n/en.js';
import { ru } from './i18n/ru.js';
import { ur } from './i18n/ur.js';
import { ps } from './i18n/ps.js';
import { prs } from './i18n/prs.js';
import { hi } from './i18n/hi.js';
import { vi } from './i18n/vi.js';
import { lv } from './i18n/lv.js';
import { lt } from './i18n/lt.js';
import { pl } from './i18n/pl.js';
import { es } from './i18n/es.js';
import { pt } from './i18n/pt.js';
import { ro } from './i18n/ro.js';
import { tr } from './i18n/tr.js';
import { ar } from './i18n/ar.js';
import { zh } from './i18n/zh.js';
import { ja } from './i18n/ja.js';
import { uk } from './i18n/uk.js';
import { a2 as a2_uk } from './i18n/a2/uk.js';
import { a2b as a2b_uk } from './i18n/a2b/uk.js';
import { b as b_uk } from './i18n/b/uk.js';
import { a1x as a1x_uk } from './i18n/a1x/uk.js';
import { a2c as a2c_uk } from './i18n/a2c/uk.js';
import { b1c as b1c_uk } from './i18n/b1c/uk.js';
import { b2c as b2c_uk } from './i18n/b2c/uk.js';
import { tst as tst_uk } from './i18n/tests/uk.js';
import { m3 as m3_uk } from './i18n/m3/uk.js';
import { ext as ext_uk } from './i18n/ext/uk.js';
import { enc as enc_uk } from './i18n/enc/uk.js';
import { fr } from './i18n/fr.js';
import { a2 as a2_fr } from './i18n/a2/fr.js';
import { a2b as a2b_fr } from './i18n/a2b/fr.js';
import { b as b_fr } from './i18n/b/fr.js';
import { a1x as a1x_fr } from './i18n/a1x/fr.js';
import { a2c as a2c_fr } from './i18n/a2c/fr.js';
import { b1c as b1c_fr } from './i18n/b1c/fr.js';
import { b2c as b2c_fr } from './i18n/b2c/fr.js';
import { tst as tst_fr } from './i18n/tests/fr.js';
import { m3 as m3_fr } from './i18n/m3/fr.js';
import { ext as ext_fr } from './i18n/ext/fr.js';
import { enc as enc_fr } from './i18n/enc/fr.js';
import { bn } from './i18n/bn.js';
import { a2 as a2_bn } from './i18n/a2/bn.js';
import { a2b as a2b_bn } from './i18n/a2b/bn.js';
import { b as b_bn } from './i18n/b/bn.js';
import { a1x as a1x_bn } from './i18n/a1x/bn.js';
import { a2c as a2c_bn } from './i18n/a2c/bn.js';
import { b1c as b1c_bn } from './i18n/b1c/bn.js';
import { b2c as b2c_bn } from './i18n/b2c/bn.js';
import { tst as tst_bn } from './i18n/tests/bn.js';
import { m3 as m3_bn } from './i18n/m3/bn.js';
import { ext as ext_bn } from './i18n/ext/bn.js';
import { enc as enc_bn } from './i18n/enc/bn.js';
import { fi } from './i18n/fi.js';
import { a2 as a2_bg } from './i18n/a2/bg.js';
import { a2b as a2b_bg } from './i18n/a2b/bg.js';
import { b as b_bg } from './i18n/b/bg.js';
import { a2 as a2_en } from './i18n/a2/en.js';
import { a2b as a2b_en } from './i18n/a2b/en.js';
import { b as b_en } from './i18n/b/en.js';
import { a2 as a2_ru } from './i18n/a2/ru.js';
import { a2b as a2b_ru } from './i18n/a2b/ru.js';
import { b as b_ru } from './i18n/b/ru.js';
import { a2 as a2_ur } from './i18n/a2/ur.js';
import { a2b as a2b_ur } from './i18n/a2b/ur.js';
import { b as b_ur } from './i18n/b/ur.js';
import { a2 as a2_ps } from './i18n/a2/ps.js';
import { a2b as a2b_ps } from './i18n/a2b/ps.js';
import { b as b_ps } from './i18n/b/ps.js';
import { a2 as a2_prs } from './i18n/a2/prs.js';
import { a2b as a2b_prs } from './i18n/a2b/prs.js';
import { b as b_prs } from './i18n/b/prs.js';
import { a2 as a2_hi } from './i18n/a2/hi.js';
import { a2b as a2b_hi } from './i18n/a2b/hi.js';
import { b as b_hi } from './i18n/b/hi.js';
import { a2 as a2_vi } from './i18n/a2/vi.js';
import { a2b as a2b_vi } from './i18n/a2b/vi.js';
import { b as b_vi } from './i18n/b/vi.js';
import { a2 as a2_lv } from './i18n/a2/lv.js';
import { a2b as a2b_lv } from './i18n/a2b/lv.js';
import { b as b_lv } from './i18n/b/lv.js';
import { a2 as a2_lt } from './i18n/a2/lt.js';
import { a2b as a2b_lt } from './i18n/a2b/lt.js';
import { b as b_lt } from './i18n/b/lt.js';
import { a2 as a2_pl } from './i18n/a2/pl.js';
import { a2b as a2b_pl } from './i18n/a2b/pl.js';
import { b as b_pl } from './i18n/b/pl.js';
import { a2 as a2_es } from './i18n/a2/es.js';
import { a2b as a2b_es } from './i18n/a2b/es.js';
import { b as b_es } from './i18n/b/es.js';
import { a2 as a2_pt } from './i18n/a2/pt.js';
import { a2b as a2b_pt } from './i18n/a2b/pt.js';
import { b as b_pt } from './i18n/b/pt.js';

// Добавя уроците от нива A2, B1 и B2 към езиковия пакет.
import { a1x as a1x_bg } from './i18n/a1x/bg.js';
import { a1x as a1x_en } from './i18n/a1x/en.js';
import { a1x as a1x_ru } from './i18n/a1x/ru.js';
import { a1x as a1x_ur } from './i18n/a1x/ur.js';
import { a1x as a1x_ps } from './i18n/a1x/ps.js';
import { a1x as a1x_prs } from './i18n/a1x/prs.js';
import { a1x as a1x_hi } from './i18n/a1x/hi.js';
import { a1x as a1x_vi } from './i18n/a1x/vi.js';
import { a1x as a1x_lv } from './i18n/a1x/lv.js';
import { a1x as a1x_lt } from './i18n/a1x/lt.js';
import { a1x as a1x_pl } from './i18n/a1x/pl.js';
import { a1x as a1x_es } from './i18n/a1x/es.js';
import { a1x as a1x_pt } from './i18n/a1x/pt.js';

import { a2c as a2c_bg } from './i18n/a2c/bg.js';
import { a2c as a2c_en } from './i18n/a2c/en.js';
import { a2c as a2c_ru } from './i18n/a2c/ru.js';
import { a2c as a2c_ur } from './i18n/a2c/ur.js';
import { a2c as a2c_ps } from './i18n/a2c/ps.js';
import { a2c as a2c_prs } from './i18n/a2c/prs.js';
import { a2c as a2c_hi } from './i18n/a2c/hi.js';
import { a2c as a2c_vi } from './i18n/a2c/vi.js';
import { a2c as a2c_lv } from './i18n/a2c/lv.js';
import { a2c as a2c_lt } from './i18n/a2c/lt.js';
import { a2c as a2c_pl } from './i18n/a2c/pl.js';
import { a2c as a2c_es } from './i18n/a2c/es.js';
import { a2c as a2c_pt } from './i18n/a2c/pt.js';

import { b1c as b1c_bg } from './i18n/b1c/bg.js';
import { b1c as b1c_en } from './i18n/b1c/en.js';
import { b1c as b1c_ru } from './i18n/b1c/ru.js';
import { b1c as b1c_ur } from './i18n/b1c/ur.js';
import { b1c as b1c_ps } from './i18n/b1c/ps.js';
import { b1c as b1c_prs } from './i18n/b1c/prs.js';
import { b1c as b1c_hi } from './i18n/b1c/hi.js';
import { b1c as b1c_vi } from './i18n/b1c/vi.js';
import { b1c as b1c_lv } from './i18n/b1c/lv.js';
import { b1c as b1c_lt } from './i18n/b1c/lt.js';
import { b1c as b1c_pl } from './i18n/b1c/pl.js';
import { b1c as b1c_es } from './i18n/b1c/es.js';
import { b1c as b1c_pt } from './i18n/b1c/pt.js';

import { b2c as b2c_bg } from './i18n/b2c/bg.js';
import { b2c as b2c_en } from './i18n/b2c/en.js';
import { b2c as b2c_ru } from './i18n/b2c/ru.js';
import { b2c as b2c_ur } from './i18n/b2c/ur.js';
import { b2c as b2c_ps } from './i18n/b2c/ps.js';
import { b2c as b2c_prs } from './i18n/b2c/prs.js';
import { b2c as b2c_hi } from './i18n/b2c/hi.js';
import { b2c as b2c_vi } from './i18n/b2c/vi.js';
import { b2c as b2c_lv } from './i18n/b2c/lv.js';
import { b2c as b2c_lt } from './i18n/b2c/lt.js';
import { b2c as b2c_pl } from './i18n/b2c/pl.js';
import { b2c as b2c_es } from './i18n/b2c/es.js';
import { b2c as b2c_pt } from './i18n/b2c/pt.js';

import { tst as tst_bg } from './i18n/tests/bg.js';
import { tst as tst_en } from './i18n/tests/en.js';
import { tst as tst_ru } from './i18n/tests/ru.js';
import { tst as tst_ur } from './i18n/tests/ur.js';
import { tst as tst_ps } from './i18n/tests/ps.js';
import { tst as tst_prs } from './i18n/tests/prs.js';
import { tst as tst_hi } from './i18n/tests/hi.js';
import { tst as tst_vi } from './i18n/tests/vi.js';
import { tst as tst_lv } from './i18n/tests/lv.js';
import { tst as tst_lt } from './i18n/tests/lt.js';
import { tst as tst_pl } from './i18n/tests/pl.js';
import { tst as tst_es } from './i18n/tests/es.js';
import { tst as tst_pt } from './i18n/tests/pt.js';
import { m3 as m3_bg } from './i18n/m3/bg.js';
import { m3 as m3_en } from './i18n/m3/en.js';
import { m3 as m3_ru } from './i18n/m3/ru.js';
import { m3 as m3_ur } from './i18n/m3/ur.js';
import { m3 as m3_ps } from './i18n/m3/ps.js';
import { m3 as m3_prs } from './i18n/m3/prs.js';
import { m3 as m3_hi } from './i18n/m3/hi.js';
import { m3 as m3_vi } from './i18n/m3/vi.js';
import { m3 as m3_lv } from './i18n/m3/lv.js';
import { m3 as m3_lt } from './i18n/m3/lt.js';
import { m3 as m3_pl } from './i18n/m3/pl.js';
import { m3 as m3_es } from './i18n/m3/es.js';
import { m3 as m3_pt } from './i18n/m3/pt.js';

import { ext as ext_bg } from './i18n/ext/bg.js';
import { ext as ext_en } from './i18n/ext/en.js';
import { ext as ext_ru } from './i18n/ext/ru.js';
import { ext as ext_ur } from './i18n/ext/ur.js';
import { ext as ext_ps } from './i18n/ext/ps.js';
import { ext as ext_prs } from './i18n/ext/prs.js';
import { ext as ext_hi } from './i18n/ext/hi.js';
import { ext as ext_vi } from './i18n/ext/vi.js';
import { ext as ext_lv } from './i18n/ext/lv.js';
import { ext as ext_lt } from './i18n/ext/lt.js';
import { ext as ext_pl } from './i18n/ext/pl.js';
import { ext as ext_es } from './i18n/ext/es.js';
import { ext as ext_pt } from './i18n/ext/pt.js';
import { ext as ext_ro } from './i18n/ext/ro.js';
import { ext as ext_tr } from './i18n/ext/tr.js';
import { ext as ext_ar } from './i18n/ext/ar.js';
import { ext as ext_zh } from './i18n/ext/zh.js';
import { ext as ext_ja } from './i18n/ext/ja.js';
import { enc as enc_bg } from './i18n/enc/bg.js';
import { enc as enc_ru } from './i18n/enc/ru.js';
import { enc as enc_ur } from './i18n/enc/ur.js';
import { enc as enc_ps } from './i18n/enc/ps.js';
import { enc as enc_prs } from './i18n/enc/prs.js';
import { enc as enc_hi } from './i18n/enc/hi.js';
import { enc as enc_vi } from './i18n/enc/vi.js';
import { enc as enc_lv } from './i18n/enc/lv.js';
import { enc as enc_lt } from './i18n/enc/lt.js';
import { enc as enc_pl } from './i18n/enc/pl.js';
import { enc as enc_es } from './i18n/enc/es.js';
import { enc as enc_pt } from './i18n/enc/pt.js';
import { enc as enc_ro } from './i18n/enc/ro.js';
import { enc as enc_tr } from './i18n/enc/tr.js';
import { enc as enc_ar } from './i18n/enc/ar.js';
import { enc as enc_zh } from './i18n/enc/zh.js';
import { enc as enc_ja } from './i18n/enc/ja.js';
import { enc as enc_fi } from './i18n/enc/fi.js';

import { BGUI } from './i18n/bgui.js';
import { bgc as bgc_ru } from './i18n/bgc/ru.js';
import { bgc as bgc_ur } from './i18n/bgc/ur.js';
import { bgc as bgc_ps } from './i18n/bgc/ps.js';
import { bgc as bgc_prs } from './i18n/bgc/prs.js';
import { bgc as bgc_hi } from './i18n/bgc/hi.js';
import { bgc as bgc_vi } from './i18n/bgc/vi.js';
import { bgc as bgc_lv } from './i18n/bgc/lv.js';
import { bgc as bgc_lt } from './i18n/bgc/lt.js';
import { bgc as bgc_pl } from './i18n/bgc/pl.js';
import { bgc as bgc_es } from './i18n/bgc/es.js';
import { bgc as bgc_pt } from './i18n/bgc/pt.js';
import { bgc as bgc_ro } from './i18n/bgc/ro.js';
import { bgc as bgc_tr } from './i18n/bgc/tr.js';
import { bgc as bgc_ar } from './i18n/bgc/ar.js';
import { bgc as bgc_zh } from './i18n/bgc/zh.js';
import { bgc as bgc_ja } from './i18n/bgc/ja.js';
import { bgc as bgc_fi } from './i18n/bgc/fi.js';
import { bgc as bgc_uk } from './i18n/bgc/uk.js';
import { bgc as bgc_fr } from './i18n/bgc/fr.js';
import { bgc as bgc_bn } from './i18n/bgc/bn.js';
import { bgc as bgc_en } from './i18n/bgc/en.js';
import { esc as esc_ja } from './i18n/esc/ja.js';
import { esc as esc_en } from './i18n/esc/en.js';
import { esc as esc_bg } from './i18n/esc/bg.js';
import { esc as esc_ru } from './i18n/esc/ru.js';
import { esc as esc_ur } from './i18n/esc/ur.js';
import { esc as esc_ps } from './i18n/esc/ps.js';
import { esc as esc_prs } from './i18n/esc/prs.js';
import { esc as esc_hi } from './i18n/esc/hi.js';
import { esc as esc_vi } from './i18n/esc/vi.js';
import { esc as esc_lv } from './i18n/esc/lv.js';
import { esc as esc_lt } from './i18n/esc/lt.js';
import { esc as esc_pl } from './i18n/esc/pl.js';
import { esc as esc_es } from './i18n/esc/es.js';
import { esc as esc_pt } from './i18n/esc/pt.js';
import { esc as esc_ro } from './i18n/esc/ro.js';
import { esc as esc_tr } from './i18n/esc/tr.js';
import { esc as esc_ar } from './i18n/esc/ar.js';
import { esc as esc_zh } from './i18n/esc/zh.js';
import { esc as esc_fi } from './i18n/esc/fi.js';
import { esc as esc_uk } from './i18n/esc/uk.js';
import { esc as esc_fr } from './i18n/esc/fr.js';
import { esc as esc_bn } from './i18n/esc/bn.js';
import { jac as jac_ja } from './i18n/jac/ja.js';
import { jac as jac_en } from './i18n/jac/en.js';
import { jac as jac_bg } from './i18n/jac/bg.js';
import { jac as jac_ru } from './i18n/jac/ru.js';
import { jac as jac_ur } from './i18n/jac/ur.js';
import { jac as jac_ps } from './i18n/jac/ps.js';
import { jac as jac_prs } from './i18n/jac/prs.js';
import { jac as jac_hi } from './i18n/jac/hi.js';
import { jac as jac_vi } from './i18n/jac/vi.js';
import { jac as jac_lv } from './i18n/jac/lv.js';
import { jac as jac_lt } from './i18n/jac/lt.js';
import { jac as jac_pl } from './i18n/jac/pl.js';
import { jac as jac_es } from './i18n/jac/es.js';
import { jac as jac_pt } from './i18n/jac/pt.js';
import { jac as jac_ro } from './i18n/jac/ro.js';
import { jac as jac_tr } from './i18n/jac/tr.js';
import { jac as jac_ar } from './i18n/jac/ar.js';
import { jac as jac_zh } from './i18n/jac/zh.js';
import { jac as jac_fi } from './i18n/jac/fi.js';
import { jac as jac_uk } from './i18n/jac/uk.js';
import { jac as jac_fr } from './i18n/jac/fr.js';
import { jac as jac_bn } from './i18n/jac/bn.js';

function withExtras(pack, extras) {
  const out = { ...pack, ui: { ...pack.ui }, tests: { ...(pack.tests || {}) }, path: { ...pack.path }, words: { ...pack.words }, missions: { ...pack.missions } };
  for (const x of extras) {
    Object.assign(out.path, x.path);
    Object.assign(out.words, x.words);
    Object.assign(out.missions, x.missions);
    if (x.ui) Object.assign(out.ui, x.ui);
    if (x.s) Object.assign(out.tests, x.s);
  }
  return out;
}

const PACKS = {
  bg: withExtras(bg, [a2_bg, a2b_bg, b_bg, a1x_bg, a2c_bg, b1c_bg, b2c_bg, tst_bg, m3_bg]),
  en: withExtras(en, [a2_en, a2b_en, b_en, a1x_en, a2c_en, b1c_en, b2c_en, tst_en, m3_en]),
  ru: withExtras(ru, [a2_ru, a2b_ru, b_ru, a1x_ru, a2c_ru, b1c_ru, b2c_ru, tst_ru, m3_ru]),
  ur: withExtras(ur, [a2_ur, a2b_ur, b_ur, a1x_ur, a2c_ur, b1c_ur, b2c_ur, tst_ur, m3_ur]),
  ps: withExtras(ps, [a2_ps, a2b_ps, b_ps, a1x_ps, a2c_ps, b1c_ps, b2c_ps, tst_ps, m3_ps]),
  prs: withExtras(prs, [a2_prs, a2b_prs, b_prs, a1x_prs, a2c_prs, b1c_prs, b2c_prs, tst_prs, m3_prs]),
  hi: withExtras(hi, [a2_hi, a2b_hi, b_hi, a1x_hi, a2c_hi, b1c_hi, b2c_hi, tst_hi, m3_hi]),
  vi: withExtras(vi, [a2_vi, a2b_vi, b_vi, a1x_vi, a2c_vi, b1c_vi, b2c_vi, tst_vi, m3_vi]),
  lv: withExtras(lv, [a2_lv, a2b_lv, b_lv, a1x_lv, a2c_lv, b1c_lv, b2c_lv, tst_lv, m3_lv]),
  lt: withExtras(lt, [a2_lt, a2b_lt, b_lt, a1x_lt, a2c_lt, b1c_lt, b2c_lt, tst_lt, m3_lt]),
  pl: withExtras(pl, [a2_pl, a2b_pl, b_pl, a1x_pl, a2c_pl, b1c_pl, b2c_pl, tst_pl, m3_pl]),
  es: withExtras(es, [a2_es, a2b_es, b_es, a1x_es, a2c_es, b1c_es, b2c_es, tst_es, m3_es]),
  pt: withExtras(pt, [a2_pt, a2b_pt, b_pt, a1x_pt, a2c_pt, b1c_pt, b2c_pt, tst_pt, m3_pt]),
  ro,
  tr,
  ar,
  zh,
  ja,
  uk: withExtras(uk, [a2_uk, a2b_uk, b_uk, a1x_uk, a2c_uk, b1c_uk, b2c_uk, tst_uk, m3_uk]),
  fr: withExtras(fr, [a2_fr, a2b_fr, b_fr, a1x_fr, a2c_fr, b1c_fr, b2c_fr, tst_fr, m3_fr]),
  bn: withExtras(bn, [a2_bn, a2b_bn, b_bn, a1x_bn, a2c_bn, b1c_bn, b2c_bn, tst_bn, m3_bn]),
  fi: withExtras(fi, []),
};
const EXT = { bg: ext_bg, en: ext_en, ru: ext_ru, ur: ext_ur, ps: ext_ps, prs: ext_prs, hi: ext_hi, vi: ext_vi, lv: ext_lv, lt: ext_lt, pl: ext_pl, es: ext_es, pt: ext_pt, ro: ext_ro, tr: ext_tr, ar: ext_ar, zh: ext_zh, ja: ext_ja, uk: ext_uk, fr: ext_fr, bn: ext_bn };
for (const [l, e] of Object.entries(EXT)) {
  Object.assign(PACKS[l].path, e.path);
  Object.assign(PACKS[l].words, e.words);
}
const ENC = { bg: enc_bg, ru: enc_ru, ur: enc_ur, ps: enc_ps, prs: enc_prs, hi: enc_hi, vi: enc_vi, lv: enc_lv, lt: enc_lt, pl: enc_pl, es: enc_es, pt: enc_pt, ro: enc_ro, tr: enc_tr, ar: enc_ar, zh: enc_zh, ja: enc_ja, fi: enc_fi, uk: enc_uk, fr: enc_fr, bn: enc_bn };
for (const [l, e] of Object.entries(ENC)) {
  Object.assign(PACKS[l].path, e.path);
  Object.assign(PACKS[l].words, e.words);
}
const BGC = { ru: bgc_ru, ur: bgc_ur, ps: bgc_ps, prs: bgc_prs, hi: bgc_hi, vi: bgc_vi, lv: bgc_lv, lt: bgc_lt, pl: bgc_pl, es: bgc_es, pt: bgc_pt, ro: bgc_ro, tr: bgc_tr, ar: bgc_ar, zh: bgc_zh, ja: bgc_ja, fi: bgc_fi, uk: bgc_uk, fr: bgc_fr, bn: bgc_bn, en: bgc_en };
for (const [l, e] of Object.entries(BGC)) {
  Object.assign(PACKS[l].path, e.path);
  Object.assign(PACKS[l].words, e.words);
}
for (const [l, u] of Object.entries(BGUI)) Object.assign(PACKS[l].ui, { qHowSayBg: u.q, whoLearnsBg: u.who, trialNoteBg: u.note });
const JAC = { ja: jac_ja, en: jac_en, bg: jac_bg, ru: jac_ru, ur: jac_ur, ps: jac_ps, prs: jac_prs, hi: jac_hi, vi: jac_vi, lv: jac_lv, lt: jac_lt, pl: jac_pl, es: jac_es, pt: jac_pt, ro: jac_ro, tr: jac_tr, ar: jac_ar, zh: jac_zh, fi: jac_fi, uk: jac_uk, fr: jac_fr, bn: jac_bn };
for (const [l, e] of Object.entries(JAC)) {
  Object.assign(PACKS[l].path, e.path);
  Object.assign(PACKS[l].words, e.words);
}
const ESC = { ja: esc_ja, en: esc_en, bg: esc_bg, ru: esc_ru, ur: esc_ur, ps: esc_ps, prs: esc_prs, hi: esc_hi, vi: esc_vi, lv: esc_lv, lt: esc_lt, pl: esc_pl, es: esc_es, pt: esc_pt, ro: esc_ro, tr: esc_tr, ar: esc_ar, zh: esc_zh, fi: esc_fi, uk: esc_uk, fr: esc_fr, bn: esc_bn };
for (const [l, e] of Object.entries(ESC)) {
  Object.assign(PACKS[l].path, e.path);
  Object.assign(PACKS[l].words, e.words);
}
export const SUPPORTED = Object.keys(PACKS);
// Тексти за курса по японски във всички езици на интерфейса.
const JAUI = {
  ja: {"name": "日本語", "q": "「{tr}」は日本語で何と言いますか？", "who": "誰が日本語を学びますか？あとで変更できます。", "note": "これは試用版です。日本語の文章はまだ先生に確認されていません。進み具合はこの端末にのみ保存されます。"},
  bg: {"name": "Японски", "q": "Как се казва „{tr}“ на японски?", "who": "Кой ще учи японски? Можеш да го смениш по-късно.", "note": "Това е пробна версия. Японските текстове още не са проверени от учител. Напредъкът се пази само на това устройство."},
  en: {"name": "Japanese", "q": "How do you say “{tr}” in Japanese?", "who": "Who will be learning Japanese? You can change this later.", "note": "This is a trial version. The Japanese texts have not been checked by a teacher yet. Progress is kept only on this device."},
  ru: {"name": "Японский", "q": "Как будет «{tr}» по-японски?", "who": "Кто будет учить японский? Это можно изменить позже.", "note": "Это пробная версия. Японские тексты ещё не проверены учителем. Прогресс хранится только на этом устройстве."},
  uk: {"name": "Японська", "q": "Як буде «{tr}» японською?", "who": "Хто вивчатиме японську? Це можна змінити пізніше.", "note": "Це пробна версія. Японські тексти ще не перевірені вчителем. Прогрес зберігається лише на цьому пристрої."},
  fi: {"name": "Japani", "q": "Miten sanotaan ”{tr}” japaniksi?", "who": "Kuka opiskelee japania? Voit vaihtaa tämän myöhemmin.", "note": "Tämä on kokeiluversio. Opettaja ei ole vielä tarkistanut japaninkielisiä tekstejä. Edistyminen tallentuu vain tälle laitteelle."},
  ur: {"name": "جاپانی", "q": "«{tr}» کو جاپانی میں کیسے کہتے ہیں؟", "who": "جاپانی کون سیکھے گا؟ آپ اسے بعد میں بدل سکتے ہیں۔", "note": "یہ آزمائشی ورژن ہے۔ جاپانی متن کو ابھی کسی استاد نے نہیں جانچا۔ پیش رفت صرف اسی آلے پر محفوظ رہتی ہے۔"},
  ps: {"name": "جاپاني", "q": "«{tr}» په جاپاني کې څنګه وايي؟", "who": "جاپاني څوک زده کوي؟ تاسو کولی شئ وروسته یې بدل کړئ.", "note": "دا آزموینه نسخه ده. جاپاني متنونه تر اوسه د ښوونکي له خوا نه دي کتل شوي. پرمختګ یوازې پر همدې وسیله ساتل کیږي."},
  prs: {"name": "جاپانی", "q": "«{tr}» به جاپانی چه می‌شود؟", "who": "چه کسی جاپانی یاد می‌گیرد؟ بعداً می‌توانید آن را تغییر دهید.", "note": "این نسخهٔ آزمایشی است. متن‌های جاپانی هنوز توسط معلم بررسی نشده‌اند. پیشرفت فقط روی همین دستگاه ذخیره می‌شود."},
  hi: {"name": "जापानी", "q": "«{tr}» को जापानी में कैसे कहते हैं?", "who": "जापानी कौन सीखेगा? आप इसे बाद में बदल सकते हैं।", "note": "यह परीक्षण संस्करण है। जापानी पाठ अभी किसी शिक्षक ने जाँचे नहीं हैं। प्रगति केवल इसी डिवाइस पर रहती है।"},
  vi: {"name": "Tiếng Nhật", "q": "“{tr}” nói thế nào bằng tiếng Nhật?", "who": "Ai sẽ học tiếng Nhật? Bạn có thể đổi lại sau.", "note": "Đây là bản dùng thử. Các văn bản tiếng Nhật chưa được giáo viên kiểm tra. Tiến độ chỉ được lưu trên thiết bị này."},
  lv: {"name": "Japāņu valoda", "q": "Kā japāņu valodā sakāms “{tr}”?", "who": "Kas mācīsies japāņu valodu? To var mainīt vēlāk.", "note": "Šī ir izmēģinājuma versija. Japāņu tekstus skolotājs vēl nav pārbaudījis. Progress tiek saglabāts tikai šajā ierīcē."},
  lt: {"name": "Japonų kalba", "q": "Kaip japoniškai pasakyti „{tr}“?", "who": "Kas mokysis japonų kalbos? Tai galima pakeisti vėliau.", "note": "Tai bandomoji versija. Japoniškų tekstų mokytojas dar nepatikrino. Pažanga saugoma tik šiame įrenginyje."},
  pl: {"name": "Japoński", "q": "Jak powiedzieć „{tr}” po japońsku?", "who": "Kto będzie się uczyć japońskiego? Możesz to zmienić później.", "note": "To wersja próbna. Teksty japońskie nie zostały jeszcze sprawdzone przez nauczyciela. Postępy są zapisywane tylko na tym urządzeniu."},
  es: {"name": "Japonés", "q": "¿Cómo se dice «{tr}» en japonés?", "who": "¿Quién va a aprender japonés? Puedes cambiarlo más tarde.", "note": "Esta es una versión de prueba. Los textos en japonés aún no los ha revisado un profesor. El progreso se guarda solo en este dispositivo."},
  pt: {"name": "Japonês", "q": "Como se diz «{tr}» em japonês?", "who": "Quem vai aprender japonês? Você pode mudar isso depois.", "note": "Esta é uma versão de teste. Os textos em japonês ainda não foram revisados por um professor. O progresso é guardado apenas neste dispositivo."},
  ro: {"name": "Japoneză", "q": "Cum se spune „{tr}” în japoneză?", "who": "Cine va învăța japoneza? Poți schimba mai târziu.", "note": "Aceasta este o versiune de probă. Textele în japoneză nu au fost încă verificate de un profesor. Progresul este păstrat doar pe acest dispozitiv."},
  tr: {"name": "Japonca", "q": "“{tr}” Japoncada nasıl denir?", "who": "Japonca’yı kim öğrenecek? Bunu sonra değiştirebilirsiniz.", "note": "Bu bir deneme sürümüdür. Japonca metinler henüz bir öğretmen tarafından kontrol edilmedi. İlerleme yalnızca bu cihazda saklanır."},
  ar: {"name": "اليابانية", "q": "كيف تقول «{tr}» بالياباني؟", "who": "من سيتعلم اليابانية؟ يمكنك تغيير ذلك لاحقًا.", "note": "هذه نسخة تجريبية. لم يراجع معلم النصوص اليابانية بعد. يُحفظ التقدّم على هذا الجهاز فقط."},
  zh: {"name": "日语", "q": "“{tr}”用日语怎么说？", "who": "谁来学日语？以后可以更改。", "note": "这是试用版。日语文本尚未经过老师检查。学习进度仅保存在此设备上。"},
  fr: {"name": "Japonais", "q": "Comment dit-on « {tr} » en japonais ?", "who": "Qui va apprendre le japonais ? Vous pourrez le changer plus tard.", "note": "Ceci est une version d’essai. Les textes japonais n’ont pas encore été vérifiés par un enseignant. La progression est enregistrée uniquement sur cet appareil."},
  bn: {"name": "জাপানি", "q": "“{tr}” জাপানি ভাষায় কীভাবে বলে?", "who": "কে জাপানি শিখবে? আপনি পরে এটি বদলাতে পারবেন।", "note": "এটি পরীক্ষামূলক সংস্করণ। জাপানি লেখাগুলো এখনও কোনো শিক্ষক যাচাই করেননি। অগ্রগতি শুধু এই ডিভাইসে সংরক্ষিত থাকে।"},
};
for (const [l, u] of Object.entries(JAUI)) Object.assign(PACKS[l].ui, { qHowSayJa: u.q, whoLearnsJa: u.who, trialNoteJa: u.note });
// Тексти за курса по испански във всички езици на интерфейса.
const ESUI = {
  ja: {"name": "スペイン語", "q": "「{tr}」はスペイン語で何と言いますか？", "who": "誰がスペイン語を学びますか？あとで変更できます。", "note": "これは試用版です。スペイン語の文章はまだ先生に確認されていません。進み具合はこの端末にのみ保存されます。"},
  bg: {"name": "Испански", "q": "Как се казва „{tr}“ на испански?", "who": "Кой ще учи испански? Можеш да го смениш по-късно.", "note": "Това е пробна версия. Испанските текстове още не са проверени от учител. Напредъкът се пази само на това устройство."},
  en: {"name": "Spanish", "q": "How do you say “{tr}” in Spanish?", "who": "Who will be learning Spanish? You can change this later.", "note": "This is a trial version. The Spanish texts have not been checked by a teacher yet. Progress is kept only on this device."},
  ru: {"name": "Испанский", "q": "Как будет «{tr}» по-испански?", "who": "Кто будет учить испанский? Это можно изменить позже.", "note": "Это пробная версия. Испанские тексты ещё не проверены учителем. Прогресс хранится только на этом устройстве."},
  uk: {"name": "Іспанська", "q": "Як буде «{tr}» іспанською?", "who": "Хто вивчатиме іспанську? Це можна змінити пізніше.", "note": "Це пробна версія. Іспанські тексти ще не перевірені вчителем. Прогрес зберігається лише на цьому пристрої."},
  fi: {"name": "Espanja", "q": "Miten sanotaan ”{tr}” espanjaksi?", "who": "Kuka opiskelee espanjaa? Voit vaihtaa tämän myöhemmin.", "note": "Tämä on kokeiluversio. Opettaja ei ole vielä tarkistanut espanjankielisiä tekstejä. Edistyminen tallentuu vain tälle laitteelle."},
  ur: {"name": "ہسپانوی", "q": "«{tr}» کو ہسپانوی میں کیسے کہتے ہیں؟", "who": "ہسپانوی کون سیکھے گا؟ آپ اسے بعد میں بدل سکتے ہیں۔", "note": "یہ آزمائشی ورژن ہے۔ ہسپانوی متن کو ابھی کسی استاد نے نہیں جانچا۔ پیش رفت صرف اسی آلے پر محفوظ رہتی ہے۔"},
  ps: {"name": "هسپانوي", "q": "«{tr}» په هسپانوي کې څنګه وايي؟", "who": "هسپانوي څوک زده کوي؟ تاسو کولی شئ وروسته یې بدل کړئ.", "note": "دا آزموینه نسخه ده. هسپانوي متنونه تر اوسه د ښوونکي له خوا نه دي کتل شوي. پرمختګ یوازې پر همدې وسیله ساتل کیږي."},
  prs: {"name": "اسپانیایی", "q": "«{tr}» به اسپانیایی چه می‌شود؟", "who": "چه کسی اسپانیایی یاد می‌گیرد؟ بعداً می‌توانید آن را تغییر دهید.", "note": "این نسخهٔ آزمایشی است. متن‌های اسپانیایی هنوز توسط معلم بررسی نشده‌اند. پیشرفت فقط روی همین دستگاه ذخیره می‌شود."},
  hi: {"name": "स्पेनिश", "q": "«{tr}» को स्पेनिश में कैसे कहते हैं?", "who": "स्पेनिश कौन सीखेगा? आप इसे बाद में बदल सकते हैं।", "note": "यह परीक्षण संस्करण है। स्पेनिश पाठ अभी किसी शिक्षक ने जाँचे नहीं हैं। प्रगति केवल इसी डिवाइस पर रहती है।"},
  vi: {"name": "Tiếng Tây Ban Nha", "q": "“{tr}” nói thế nào bằng tiếng Tây Ban Nha?", "who": "Ai sẽ học tiếng Tây Ban Nha? Bạn có thể đổi lại sau.", "note": "Đây là bản dùng thử. Các văn bản tiếng Tây Ban Nha chưa được giáo viên kiểm tra. Tiến độ chỉ được lưu trên thiết bị này."},
  lv: {"name": "Spāņu valoda", "q": "Kā spāņu valodā sakāms “{tr}”?", "who": "Kas mācīsies spāņu valodu? To var mainīt vēlāk.", "note": "Šī ir izmēģinājuma versija. Spāņu tekstus skolotājs vēl nav pārbaudījis. Progress tiek saglabāts tikai šajā ierīcē."},
  lt: {"name": "Ispanų kalba", "q": "Kaip ispaniškai pasakyti „{tr}“?", "who": "Kas mokysis ispanų kalbos? Tai galima pakeisti vėliau.", "note": "Tai bandomoji versija. Ispaniškų tekstų mokytojas dar nepatikrino. Pažanga saugoma tik šiame įrenginyje."},
  pl: {"name": "Hiszpański", "q": "Jak powiedzieć „{tr}” po hiszpańsku?", "who": "Kto będzie się uczyć hiszpańskiego? Możesz to zmienić później.", "note": "To wersja próbna. Teksty hiszpańskie nie zostały jeszcze sprawdzone przez nauczyciela. Postępy są zapisywane tylko na tym urządzeniu."},
  es: {"name": "Español", "q": "¿Cómo se dice «{tr}» en español?", "who": "¿Quién va a aprender español? Puedes cambiarlo más tarde.", "note": "Esta es una versión de prueba. Los textos en español aún no los ha revisado un profesor. El progreso se guarda solo en este dispositivo."},
  pt: {"name": "Espanhol", "q": "Como se diz «{tr}» em espanhol?", "who": "Quem vai aprender espanhol? Você pode mudar isso depois.", "note": "Esta é uma versão de teste. Os textos em espanhol ainda não foram revisados por um professor. O progresso é guardado apenas neste dispositivo."},
  ro: {"name": "Spaniolă", "q": "Cum se spune „{tr}” în spaniolă?", "who": "Cine va învăța spaniola? Poți schimba mai târziu.", "note": "Aceasta este o versiune de probă. Textele în spaniolă nu au fost încă verificate de un profesor. Progresul este păstrat doar pe acest dispozitiv."},
  tr: {"name": "İspanyolca", "q": "“{tr}” İspanyolcada nasıl denir?", "who": "İspanyolca’yı kim öğrenecek? Bunu sonra değiştirebilirsiniz.", "note": "Bu bir deneme sürümüdür. İspanyolca metinler henüz bir öğretmen tarafından kontrol edilmedi. İlerleme yalnızca bu cihazda saklanır."},
  ar: {"name": "الإسبانية", "q": "كيف تقول «{tr}» بالإسبانية؟", "who": "من سيتعلم الإسبانية؟ يمكنك تغيير ذلك لاحقًا.", "note": "هذه نسخة تجريبية. لم يراجع معلم النصوص الإسبانية بعد. يُحفظ التقدّم على هذا الجهاز فقط."},
  zh: {"name": "西班牙语", "q": "“{tr}”用西班牙语怎么说？", "who": "谁来学西班牙语？以后可以更改。", "note": "这是试用版。西班牙语文本尚未经过老师检查。学习进度仅保存在此设备上。"},
  fr: {"name": "Espagnol", "q": "Comment dit-on « {tr} » en espagnol ?", "who": "Qui va apprendre l’espagnol ? Vous pourrez le changer plus tard.", "note": "Ceci est une version d’essai. Les textes espagnols n’ont pas encore été vérifiés par un enseignant. La progression est enregistrée uniquement sur cet appareil."},
  bn: {"name": "স্প্যানিশ", "q": "“{tr}” স্প্যানিশ ভাষায় কীভাবে বলে?", "who": "কে স্প্যানিশ শিখবে? আপনি পরে এটি বদলাতে পারবেন।", "note": "এটি পরীক্ষামূলক সংস্করণ। স্প্যানিশ লেখাগুলো এখনও কোনো শিক্ষক যাচাই করেননি। অগ্রগতি শুধু এই ডিভাইসে সংরক্ষিত থাকে।"},
};
for (const [l, u] of Object.entries(ESUI)) Object.assign(PACKS[l].ui, { qHowSayEs: u.q, whoLearnsEs: u.who, trialNoteEs: u.note });


// Как се казва „английски“ на всеки език (за заглавието на курса).
const EN_NAME = { bg: 'Английски', ru: 'Английский', ur: 'انگریزی', ps: 'انګلیسي', prs: 'انگلیسی', hi: 'अंग्रेज़ी', vi: 'Tiếng Anh', lv: 'Angļu valoda', lt: 'Anglų kalba', pl: 'Angielski', es: 'Inglés', pt: 'Inglês', ro: 'Engleză', tr: 'İngilizce', ar: 'الإنجليزية', zh: '英语', ja: '英語', en: 'English', uk: 'Англійська', fi: 'Englanti', fr: 'Anglais', bn: 'ইংরেজি' };
export function courseTitle(course, level) { return (course === 'en' ? EN_NAME[current] || EN_NAME.en : course === 'bg' ? (BGUI[current] || BGUI.en).name : course === 'ja' ? (JAUI[current] || JAUI.en).name : course === 'es' ? (ESUI[current] || ESUI.en).name : '') + ', ' + level; }

// Име на езика на самия език; посока на писане; код за html lang.
// Латинско (английско) име – показва се до името на езика само за езиците, които не се пишат с латиница.
export const LANG_LATIN = { bg: 'Bulgarian', ru: 'Russian', uk: 'Ukrainian', ur: 'Urdu', ps: 'Pashto', prs: 'Dari', hi: 'Hindi', ar: 'Arabic', zh: 'Chinese', ja: 'Japanese', bn: 'Bengali' };
export const LANG_NAMES = {
  bg: 'Български', en: 'English', ru: 'Русский',
  ur: 'اردو', ps: 'پښتو', prs: 'دری', hi: 'हिन्दी', vi: 'Tiếng Việt',
  lv: 'Latviešu', lt: 'Lietuvių', pl: 'Polski', es: 'Español', pt: 'Português', ro: 'Română', tr: 'Türkçe', ar: 'العربية', zh: '简体中文', ja: '日本語', uk: 'Українська', fi: 'Suomi', fr: 'Français', bn: 'বাংলা',
};
const META = {
  ur: { dir: 'rtl', html: 'ur' },
  ps: { dir: 'rtl', html: 'ps' },
  prs: { dir: 'rtl', html: 'fa-AF' },
  ar: { dir: 'rtl', html: 'ar' },
};
// Български е единственият превод, който авторът може да провери сам. Всички останали са „бета“.
const VERIFIED = new Set(['bg','ru','uk','pl','es','fr','pt','ro','lv','lt','tr','vi','fi','hi','ar','prs']);

const FALLBACK = 'en';
// Докато украинският превод не е пълен, липсващото се показва на руски (най-близкият език), после на английски.
const ALT = {};
let current = FALLBACK;

export function isBeta(code) { return !VERIFIED.has(code); }

// Първият поддържан език от списъка на телефона; иначе английски.
// Персийски (fa) се обслужва от дари; пущунски е ps; урду е ur.
export function detect() {
  const list = (typeof navigator !== 'undefined' && (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language])) || [];
  for (const l of list) {
    const code = String(l || '').toLowerCase().split('-')[0];
    if (code === 'fa' || code === 'prs') return 'prs';
    if (SUPPORTED.includes(code)) return code;
  }
  return FALLBACK;
}

export function isRtl() { return (META[current] || {}).dir === 'rtl'; }

export function setLang(code) {
  current = SUPPORTED.includes(code) ? code : FALLBACK;
  if (typeof document !== 'undefined') {
    const m = META[current] || {};
    document.documentElement.lang = m.html || current;
    document.documentElement.dir = m.dir || 'ltr';
    document.title = 'Bliso Speak';
  }
}

export function getLang() { return current; }

function fill(s, vars) {
  if (!vars) return s;
  let out = s;
  for (const k of Object.keys(vars)) out = out.split('{' + k + '}').join(String(vars[k]));
  return out;
}

export function t(key, vars) {
  const s = PACKS[current].ui[key] ?? (PACKS[ALT[current]] || PACKS[FALLBACK]).ui[key] ?? PACKS[FALLBACK].ui[key] ?? key;
  return fill(s, vars);
}

// Изолира вмъкнат текст (напр. финландска дума в арабски текст), за да не се разбърква посоката.
// В езиците отляво надясно не променя нищо.
export function iso(s) { return isRtl() ? '⁨' + s + '⁩' : String(s); }

export function wordMeaning(group, idx) {
  const own = PACKS[current].words[group];
  if (own && own[idx] !== undefined) return own[idx];
  const alt = PACKS[ALT[current]] && PACKS[ALT[current]].words[group];
  if (alt && alt[idx] !== undefined) return alt[idx];
  const fb = PACKS[FALLBACK].words[group];
  return fb ? fb[idx] : '';
}

export function pathTitle(id) {
  return PACKS[current].path[id] ?? (PACKS[ALT[current]] || {path: {}}).path[id] ?? PACKS[FALLBACK].path[id] ?? id;
}

// Превод на изречение от тест за напредък.
export function testSentenceTr(id, idx) {
  const own = PACKS[current].tests[id];
  if (own && own[idx] !== undefined) return own[idx];
  const alt = PACKS[ALT[current]] && PACKS[ALT[current]].tests[id];
  if (alt && alt[idx] !== undefined) return alt[idx];
  const fb = PACKS[FALLBACK].tests[id];
  return fb ? fb[idx] : '';
}

export function missionText(id) {
  return PACKS[current].missions[id] ?? (PACKS[ALT[current]] || {missions: {}}).missions[id] ?? PACKS[FALLBACK].missions[id];
}

// Примерна държава за изречението „Откъде си“, различна за всеки език.
export function exampleFrom() { return PACKS[current].ex.from; }
export function exampleCountry() { return PACKS[current].ex.country; }

export function fillCountry(s) { return String(s).split('{country}').join(exampleCountry()); }
export function fillFrom(s) { return String(s).split('{from}').join(exampleFrom()); }

export const _packs = PACKS;
