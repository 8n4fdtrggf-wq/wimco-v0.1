import test from 'node:test';
import assert from 'node:assert/strict';
import { memoryKv } from '../server/dev.mjs';
import { createStore } from '../lib/util/store.js';
import { recordAnalysis, listAnalyses, cleanSource, sourceLabel } from '../lib/analysis/notify.js';
import { handle } from '../lib/router.js';
import { testPlatform, req } from './helpers.mjs';

test('analysloggen: sparar lyckade och misslyckade analyser, nyast först, och mejlar Wimco', async () => {
  const store = createStore(memoryKv(null));
  const mails = [];
  const platform = {
    waitUntil: () => {},
    trustedFetch: async (_url, init) => { mails.push(JSON.parse(init.body)); return new Response('{}', { status: 200 }); },
  };
  const env = { RESEND_API_KEY: 'x', SITE_URL: 'https://wimco.se' };
  const report = { score: { total: 48, categories: [
    { id: 'performance', name: 'Prestanda', score: 31 }, { id: 'seo', name: 'SEO', score: 77 }, { id: 'conversion', name: 'Konvertering', score: 40 },
  ] } };
  await recordAnalysis({ env, platform, store, report, entry: { url: 'https://foretag.se/', host: 'foretag.se', ok: true, score: 48, reportId: 'abc12345', source: cleanSource({ gclid: true, page: '/' }) } });
  await new Promise((r) => setTimeout(r, 5));
  await recordAnalysis({ env, platform, store, entry: { url: 'https://trasig.se/', host: 'trasig.se', ok: false, errorCode: 'site_error', errorMessage: 'Serverfel' } });

  const rows = await listAnalyses(store);
  assert.equal(rows.length, 2);
  assert.equal(rows[0].host, 'trasig.se');
  assert.equal(rows[0].ok, false);
  assert.equal(rows[1].score, 48);
  assert.deepEqual(rows[1].weak, ['Prestanda 31', 'Konvertering 40', 'SEO 77']);

  assert.equal(mails.length, 2);
  assert.deepEqual(mails[0].to, ['hej@wimco.se']);
  assert.match(mails[0].subject, /48\/100 · foretag\.se · Google Ads/);
  assert.match(mails[0].text, /https:\/\/wimco\.se\/r\/abc12345/);
  assert.match(mails[1].subject, /Gick inte att analysera · trasig\.se/);
});

test('analysloggen: utvecklingsdata loggas inte', async () => {
  const store = createStore(memoryKv(null));
  await recordAnalysis({ env: {}, platform: { waitUntil: () => {} }, store, report: { devData: true }, entry: { url: 'x', host: 'x', ok: true } });
  assert.equal((await listAnalyses(store)).length, 0);
});

test('källan: rensas och översätts till klartext', () => {
  assert.equal(cleanSource(null), null);
  assert.equal(cleanSource({}), null);
  assert.equal(cleanSource({ ref: 'a'.repeat(500) }).ref.length, 80);
  assert.equal(cleanSource({ gclid: 'ja' }), null, 'bara true räknas');
  assert.equal(sourceLabel(null), 'Direkt eller okänt');
  assert.equal(sourceLabel({ gclid: true }), 'Google Ads');
  assert.equal(sourceLabel({ utm_source: 'facebook', utm_campaign: 'vinter' }), 'Meta-annons / Facebook / Instagram (vinter)');
  assert.equal(sourceLabel({ ref: 'www.google.com' }), 'Google-sök (organiskt)');
  assert.equal(sourceLabel({ ref: 'chatgpt.com' }), 'AI-tjänst (chatgpt.com)');
});

test('/api/admin/analyses kräver nyckeln', async () => {
  const platform = testPlatform();
  const env = { SITE_URL: 'https://wimco.se', CRON_SECRET: 'hemligt' };
  const denied = await handle(req('/api/admin/analyses'), env, platform);
  assert.equal(denied.status, 401);
  const ok = await handle(req('/api/admin/analyses', { headers: { authorization: 'Bearer hemligt' } }), env, platform);
  assert.equal(ok.status, 200);
  const data = await ok.json();
  assert.equal(data.ok, true);
  assert.ok(Array.isArray(data.analyses));
});
