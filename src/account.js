// Акаунт (имейл или Google) и автоматично запазване на напредъка в Supabase.
// Без външни пакети. Платеният достъп НЕ се пази тук – само напредъкът.
import * as E from './engine.js';

const URL_ = 'https://atotaczihbufftaqgwju.supabase.co';
const KEY = 'sb_publishable_hpM8p5nRuknZS7qCZ_6iVw_dikpWe6P'; // публичен ключ, защитата е в правилата на базата (RLS)
const SESSION = 'finapp.session';
const VERIFIER = 'finapp.pkce';

const read = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
const write = (k, v) => { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* няма хранилище */ } };

let session = read(SESSION);
let status = 'idle'; // idle | ok | error
const listeners = new Set();
const changed = () => listeners.forEach((f) => f());
export function onChange(f) { listeners.add(f); return () => listeners.delete(f); }
export const user = () => (session ? session.user : null);
export const syncStatus = () => status;

async function api(path, { method = 'GET', body, token, headers = {} } = {}) {
  const res = await fetch(URL_ + path, {
    method,
    cache: 'no-store',
    headers: { apikey: KEY, 'Content-Type': 'application/json', ...(token ? { Authorization: 'Bearer ' + token } : {}), ...headers },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  let data = null;
  try { data = text ? JSON.parse(text) : null; } catch (e) { /* не е JSON */ }
  if (!res.ok) throw Object.assign(new Error('api ' + res.status), { status: res.status, code: data && (data.error_code || data.code) });
  return data;
}

function keep(d) {
  session = { access: d.access_token, refresh: d.refresh_token, expires: Date.now() + d.expires_in * 1000, user: { id: d.user.id, email: d.user.email } };
  write(SESSION, session);
}

async function token() {
  if (!session) return null;
  if (Date.now() < session.expires - 60000) return session.access;
  try {
    keep(await api('/auth/v1/token?grant_type=refresh_token', { method: 'POST', body: { refresh_token: session.refresh } }));
  } catch (e) {
    if (e.status === 400 || e.status === 401 || e.status === 403) { session = null; write(SESSION, null); changed(); return null; }
    throw e;
  }
  return session.access;
}

export async function signUp(email, password) {
  const d = await api('/auth/v1/signup', { method: 'POST', body: { email, password } });
  if (!d.access_token) return 'confirm'; // нужно е потвърждение по имейл
  keep(d); await sync(); changed();
  return 'in';
}

export async function signIn(email, password) {
  keep(await api('/auth/v1/token?grant_type=password', { method: 'POST', body: { email, password } }));
  await sync(); changed();
}

export async function signOut() {
  await sync();
  try { await api('/auth/v1/logout?scope=local', { method: 'POST', token: await token() }); } catch (e) { /* и без мрежа излизаме */ }
  session = null; status = 'idle'; write(SESSION, null); changed();
}

export async function deleteAccount() {
  clearTimeout(timer);
  if (running) await running;
  await api('/rest/v1/rpc/delete_my_account', { method: 'POST', body: {}, token: await token() });
  E.forgetOwner(); // напредъкът на телефона остава и не се губи при нова регистрация
  session = null; status = 'idle'; write(SESSION, null); changed();
}

// Бутонът за Google се показва само ако Google е включен в Supabase.
export async function googleEnabled() {
  try { const s = await api('/auth/v1/settings'); return !!(s.external && s.external.google); } catch (e) { return false; }
}

const b64url = (bytes) => btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');

export async function google() {
  const verifier = b64url(crypto.getRandomValues(new Uint8Array(48)));
  const challenge = b64url(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier))));
  write(VERIFIER, verifier);
  const q = new URLSearchParams({ provider: 'google', redirect_to: location.origin + location.pathname, code_challenge: challenge, code_challenge_method: 's256' });
  location.assign(URL_ + '/auth/v1/authorize?' + q);
}

async function finishGoogle() {
  const code = new URLSearchParams(location.search).get('code');
  const verifier = read(VERIFIER);
  if (!code || !verifier) return;
  write(VERIFIER, null);
  history.replaceState(null, '', location.pathname);
  try { keep(await api('/auth/v1/token?grant_type=pkce', { method: 'POST', body: { auth_code: code, code_verifier: verifier } })); } catch (e) { status = 'error'; }
}

let running = null;
let timer = null;
export function sync() {
  if (!session) return Promise.resolve(false);
  if (!running) running = doSync().finally(() => { running = null; });
  return running;
}

async function doSync() {
  try {
    const t = await token();
    if (!t) return false;
    const id = session.user.id;
    const rows = await api('/rest/v1/progress?select=data&user_id=eq.' + id, { token: t });
    const data = E.mergeCloud(rows[0] ? rows[0].data : null, id);
    await api('/rest/v1/progress?on_conflict=user_id', {
      method: 'POST', token: t, headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
      body: { user_id: id, data, updated_at: new Date().toISOString() },
    });
    status = 'ok'; changed();
    return true;
  } catch (e) {
    status = 'error'; changed();
    return false;
  }
}

export async function start() {
  E.onSave(() => { if (!session) return; clearTimeout(timer); timer = setTimeout(sync, 4000); });
  addEventListener('online', () => sync());
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') sync(); });
  await finishGoogle();
  await sync();
}
