// Превръща кана в ромаджи (Хепбърн). Ползва се за началните нива на японския курс.
const BASE = { あ:'a',い:'i',う:'u',え:'e',お:'o',か:'ka',き:'ki',く:'ku',け:'ke',こ:'ko',さ:'sa',し:'shi',す:'su',せ:'se',そ:'so',た:'ta',ち:'chi',つ:'tsu',て:'te',と:'to',な:'na',に:'ni',ぬ:'nu',ね:'ne',の:'no',は:'ha',ひ:'hi',ふ:'fu',へ:'he',ほ:'ho',ま:'ma',み:'mi',む:'mu',め:'me',も:'mo',や:'ya',ゆ:'yu',よ:'yo',ら:'ra',り:'ri',る:'ru',れ:'re',ろ:'ro',わ:'wa',を:'o',ん:'n',が:'ga',ぎ:'gi',ぐ:'gu',げ:'ge',ご:'go',ざ:'za',じ:'ji',ず:'zu',ぜ:'ze',ぞ:'zo',だ:'da',ぢ:'ji',づ:'zu',で:'de',ど:'do',ば:'ba',び:'bi',ぶ:'bu',べ:'be',ぼ:'bo',ぱ:'pa',ぴ:'pi',ぷ:'pu',ぺ:'pe',ぽ:'po',ゔ:'vu',ぁ:'a',ぃ:'i',ぅ:'u',ぇ:'e',ぉ:'o' };
const SMALL = { ゃ:'ya', ゅ:'yu', ょ:'yo' };
const toHira = (s) => s.replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));
export function toRomaji(input) {
  const s = toHira(input || '');
  let out = '';
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c === 'っ') { const nx = BASE[s[i + 1]] || ''; out += nx[0] === 'c' ? 't' : (nx[0] || ''); continue; }
    if (c === 'ー') { out += out.slice(-1); continue; }
    if (SMALL[s[i + 1]] && BASE[c] && BASE[c].length > 1 && BASE[c].endsWith('i')) {
      const b = BASE[c]; const y = SMALL[s[i + 1]];
      out += /^(shi|chi|ji)$/.test(b) ? b.slice(0, -1) + y.slice(1) : b.slice(0, -1) + y;
      i++; continue;
    }
    if (BASE[c]) out += BASE[c]; else out += c;
  }
  return out;
}
