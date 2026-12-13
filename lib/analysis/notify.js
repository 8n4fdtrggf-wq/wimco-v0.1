// Varje Wimco Score-analys är en möjlig kund: mejla hej@wimco.se och spara en logg som visas på /admin/analyser/.
// Gäller både lyckade analyser och sådana som misslyckas (en sajt som inte går att läsa är också ett skäl att höra av sig).
import { sendMail, layout, p, button } from '../mail.js';
import { escapeHtml } from '../http.js';

const LOG_PREFIX = 'alog:';
const LOG_TTL = 60 * 60 * 24 * 180;
// Nyaste först i KV:s lexikografiska ordning.
const MAX_TS = 9999999999999;

const CATEGORY_LABELS = {
  performance: 'Prestanda',
  mobile: 'Mobil',
  accessibility: 'Tillgänglighet',
  seo: 'SEO',
  visual: 'Tydlighet',
  conversion: 'Konvertering',
};

const clip = (v, n = 120) => (typeof v === 'string' ? v.replace(/[\r\n\t]/g, ' ').trim().slice(0, n) : '');

/** Gör om besökarens källa (skickas av klienten) till något kort och ofarligt. */
export function cleanSource(src) {
  if (!src || typeof src !== 'object') return null;
  const out = {
    ref: clip(src.ref, 80),
    utm_source: clip(src.utm_source, 60),
    utm_medium: clip(src.utm_medium, 60),
    utm_campaign: clip(src.utm_campaign, 80),
    gclid: src.gclid === true,
    fbclid: src.fbclid === true,
    page: clip(src.page, 80),
  };
  return Object.values(out).some(Boolean) ? out : null;
}

/** En rad som Willem förstår: varifrån kom besökaren? */
export function sourceLabel(src) {
  if (!src) return 'Direkt eller okänt';
  if (src.gclid || /google/i.test(src.utm_source) && /cpc|ppc|paid/i.test(src.utm_medium)) return 'Google Ads' + (src.utm_campaign ? ` (${src.utm_campaign})` : '');
  if (src.fbclid || /facebook|instagram|meta|fb|ig/i.test(src.utm_source)) return 'Meta-annons / Facebook / Instagram' + (src.utm_campaign ? ` (${src.utm_campaign})` : '');
  if (src.utm_source) return [src.utm_source, src.utm_medium, src.utm_campaign].filter(Boolean).join(' / ');
  if (src.ref) {
    if (/google\./i.test(src.ref)) return 'Google-sök (organiskt)';
    if (/bing\.|duckduckgo|ecosia|yahoo/i.test(src.ref)) return 'Sökmotor (' + src.ref + ')';
    if (/chatgpt|openai|perplexity|copilot|gemini|claude/i.test(src.ref)) return 'AI-tjänst (' + src.ref + ')';
    return 'Länk från ' + src.ref;
  }
  return 'Direkt eller okänt';
}

function weakest(report) {
  const cats = report?.score?.categories;
  if (!Array.isArray(cats)) return [];
  return cats
    .filter((c) => typeof c.score === 'number')
    .sort((a, b) => a.score - b.score)
    .slice(0, 3)
    .map((c) => `${CATEGORY_LABELS[c.id] || c.name || c.id} ${c.score}`);
}

/**
 * Sparar analysen i loggen och mejlar Wimco. Körs i bakgrunden (waitUntil), så besökaren märker inget.
 * entry: { url, host, ok, score?, reportId?, cached?, errorCode?, errorMessage?, source? }
 */
export function recordAnalysis({ env, platform, store, entry, report = null }) {
  if (report?.devData || env.DEV_FIXTURES === '1') return;
  const at = new Date().toISOString();
  const row = {
    at,
    url: clip(entry.url, 300),
    host: clip(entry.host, 120),
    ok: !!entry.ok,
    score: typeof entry.score === 'number' ? entry.score : null,
    weak: report ? weakest(report) : [],
    reportId: entry.reportId || null,
    cached: !!entry.cached,
    errorCode: entry.errorCode || null,
    errorMessage: clip(entry.errorMessage, 200) || null,
    source: entry.source || null,
  };
  const jobs = [];
  if (store) {
    const key = `${LOG_PREFIX}${String(MAX_TS - Date.now()).padStart(13, '0')}:${Math.random().toString(36).slice(2, 8)}`;
    jobs.push(store.putJson(key, row, LOG_TTL).catch((e) => console.warn('Analysloggen kunde inte sparas', e?.message)));
  }
  if (env.RESEND_API_KEY) jobs.push(mailWimco(env, platform, row));
  const all = Promise.all(jobs);
  if (platform?.waitUntil) platform.waitUntil(all);
  return all;
}

function mailWimco(env, platform, row) {
  const site = env.SITE_URL || 'https://wimco.se';
  const src = sourceLabel(row.source);
  const reportUrl = row.reportId ? `${site}/r/${row.reportId}` : null;
  const subject = row.ok
    ? `[Wimco Score] ${row.score ?? '–'}/100 · ${row.host} · ${src}`
    : `[Wimco Score] Gick inte att analysera · ${row.host} · ${src}`;
  const text = [
    row.ok ? `Någon har analyserat ${row.host}.` : `Någon försökte analysera ${row.host}, men det gick inte: ${row.errorMessage || row.errorCode}.`,
    row.ok ? `Wimco Score: ${row.score ?? '–'}/100${row.weak.length ? ` (svagast: ${row.weak.join(', ')})` : ''}` : '',
    `Adress: ${row.url}`,
    `Källa: ${src}`,
    reportUrl ? `Rapport: ${reportUrl}` : '',
    `Alla analyser: ${site}/admin/analyser/`,
    '',
    'Webbadressen är angiven av besökaren, som kan vara företaget självt eller någon annan.',
  ].filter((l) => l !== '').join('\n');
  const html = layout(row.ok ? `${row.host}: ${row.score ?? '–'}/100` : `${row.host} gick inte att analysera`, [
    p(row.ok
      ? `Någon har just kört Wimco Score på <strong>${escapeHtml(row.host)}</strong>.`
      : `Någon försökte analysera <strong>${escapeHtml(row.host)}</strong>, men det gick inte: ${escapeHtml(row.errorMessage || row.errorCode || 'okänt fel')}. Ofta ett tecken på att sajten har problem, så ett bra skäl att höra av sig.`),
    row.weak.length ? p(`Svagast: ${escapeHtml(row.weak.join(' · '))}`) : '',
    p(`Adress: ${escapeHtml(row.url)}<br>Källa: ${escapeHtml(src)}${row.cached ? '<br>(Samma sajt analyserades nyligen, resultatet hämtades från cachen.)' : ''}`),
    reportUrl ? button(reportUrl, 'Öppna rapporten') : '',
    p(`<a href="${escapeHtml(site)}/admin/analyser/">Se alla analyser</a>`),
  ].join(''));
  return sendMail(env, platform, {
    to: env.LEAD_TO_EMAIL || 'hej@wimco.se', subject, text, html,
  }).then((r) => {
    if (!r.ok) console.warn('Analysnotisen kunde inte skickas', row.host, r.reason);
  });
}

/** Senaste analyserna, nyast först. */
export async function listAnalyses(store, limit = 200) {
  if (!store) return [];
  const keys = await store.list(LOG_PREFIX, Math.min(1000, Math.max(1, limit)));
  const rows = await Promise.all(keys.map((k) => store.getJson(k)));
  return rows.filter(Boolean);
}
