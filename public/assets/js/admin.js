// /admin/analyser/: lista över alla som kört Wimco Score. Nyckeln är CRON_SECRET och sparas bara i fliken.
const KEY = 'wimco-admin-key';
const root = document.querySelector('[data-admin]');
const form = root.querySelector('[data-admin-login]');
const out = root.querySelector('[data-admin-out]');
const status = root.querySelector('[data-admin-status]');

const store = {
  get: () => { try { return sessionStorage.getItem(KEY); } catch { return null; } },
  set: (v) => { try { sessionStorage.setItem(KEY, v); } catch { /* privat läge */ } },
  clear: () => { try { sessionStorage.removeItem(KEY); } catch { /* privat läge */ } },
};

const fmt = new Intl.DateTimeFormat('sv-SE', { dateStyle: 'short', timeStyle: 'short', timeZone: 'Europe/Stockholm' });

function el(tag, attrs = {}, ...children) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k === 'class') n.className = v; else n.setAttribute(k, v);
  }
  for (const c of children.flat()) if (c != null && c !== '') n.append(c.nodeType ? c : String(c));
  return n;
}

function render(rows) {
  out.replaceChildren();
  if (!rows.length) {
    out.append(el('p', {}, 'Inga analyser ännu. Nya dyker upp här och i inkorgen hej@wimco.se.'));
    return;
  }
  const hosts = new Set(rows.map((r) => r.host));
  status.textContent = `${rows.length} analyser av ${hosts.size} sajter (senaste 180 dagarna).`;
  const table = el('table', { class: 'admin-table' },
    el('thead', {}, el('tr', {}, ['När', 'Sajt', 'Score', 'Svagast', 'Källa', ''].map((h) => el('th', { scope: 'col' }, h)))),
    el('tbody', {}, rows.map((r) => el('tr', { class: r.ok ? '' : 'admin-fail' },
      el('td', {}, fmt.format(new Date(r.at))),
      el('td', {}, el('a', { href: r.url, rel: 'noopener noreferrer', target: '_blank' }, r.host)),
      el('td', {}, r.ok ? `${r.score ?? '–'}` : 'Fel'),
      el('td', {}, r.ok ? (r.weak || []).join(', ') : (r.errorMessage || r.errorCode || '')),
      el('td', {}, r.sourceLabel || ''),
      el('td', {}, r.reportId ? el('a', { href: `/r/${r.reportId}`, target: '_blank' }, 'Rapport') : ''),
    ))),
  );
  out.append(table);
}

async function load() {
  const key = store.get();
  if (!key) { form.hidden = false; return; }
  status.textContent = 'Hämtar…';
  const res = await fetch('/api/admin/analyses?limit=500', { headers: { authorization: `Bearer ${key}` } }).catch(() => null);
  if (!res || res.status === 401) {
    store.clear();
    form.hidden = false;
    status.textContent = res ? 'Fel nyckel.' : 'Kunde inte nå servern.';
    return;
  }
  const data = await res.json();
  form.hidden = true;
  render(data.analyses || []);
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const v = form.querySelector('input').value.trim();
  if (v) store.set(v);
  load();
});
root.querySelector('[data-admin-reload]').addEventListener('click', load);
load();
