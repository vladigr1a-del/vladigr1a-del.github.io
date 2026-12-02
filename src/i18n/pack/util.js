export function withExtras(pack, extras) {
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
