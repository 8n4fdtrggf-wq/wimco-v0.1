#!/usr/bin/env node
// Genererar undersidor med gemensam header/footer från public/index.html.
// Kör: node tools/build-pages.mjs  (skriver till public/)
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { LANDINGS, LANDING_GROUPS } from './landings.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUB = path.join(ROOT, 'public');
const SITE = 'https://wimco.se';
const TODAY = '2026-09-30';

// Startsidan byggs numera av Next.js (web/), så undersidornas gemensamma header och footer
// ligger som egna filer i tools/partials/.
const HEADER = fs.readFileSync(path.join(ROOT, 'tools/partials/header.html'), 'utf8');
const FOOTER = fs.readFileSync(path.join(ROOT, 'tools/partials/footer.html'), 'utf8');
// Cloudflare cachar /assets/css/ i flera timmar. En hash av filen i adressen gör att nya versioner slår igenom direkt.
const CSS_VERSION = crypto.createHash('sha256').update(fs.readFileSync(path.join(ROOT, 'public/assets/css/site.css'))).digest('hex').slice(0, 10);

// Samma företag som i startsidans strukturerade data (web/app/page.tsx), där @id definieras fullt ut.
const ORG = { '@type': 'Organization', '@id': `${SITE}/#org`, name: 'Wimco', url: `${SITE}/`, logo: { '@type': 'ImageObject', url: `${SITE}/assets/logo.png`, width: 720, height: 720 } };

// Samma cachebrytare för sidspecifika stilmallar och skript.
const version = (asset) => crypto.createHash('sha256').update(fs.readFileSync(path.join(PUB, asset))).digest('hex').slice(0, 10);

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function page({ file, title, description, canonical, robots = 'index, follow', ogType = 'website', ogImage = `${SITE}/assets/og-wimco-2.png`, scripts = [], styles = [], jsonLd = null, body, slots = false }) {
  const slot = (name) => (slots ? ` data-slot="${name}"` : '');
  const html = `<!doctype html>
<html lang="sv">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title${slot('title')}>${esc(title)}</title>
<meta name="description" content="${esc(description)}"${slot('description')}>
<meta name="robots" content="${robots}"${slot('robots')}>
${canonical ? `<link rel="canonical" href="${canonical}"${slot('canonical')}>` : ''}
<meta name="theme-color" content="#F3F5F4">
<meta name="color-scheme" content="light">
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="Wimco">
<meta property="og:locale" content="sv_SE">
<meta property="og:title" content="${esc(title)}"${slot('og-title')}>
<meta property="og:description" content="${esc(description)}"${slot('og-description')}>
${canonical ? `<meta property="og:url" content="${canonical}"${slot('og-url')}>` : `<meta property="og:url" content="${SITE}/"${slot('og-url')}>`}
<meta property="og:image" content="${ogImage}"${slot('og-image')}>
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${ogImage}"${slot('twitter-image')}>
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/assets/fonts/bricolage-grotesque-latin-opsz-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/geist-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/css/site.css?v=${CSS_VERSION}">${styles.map((s) => `\n<link rel="stylesheet" href="${s}?v=${version(s)}">`).join('')}
<script type="module" src="/assets/js/site.js"></script>
${scripts.map((s) => `<script type="module" src="${s}?v=${version(s)}"></script>`).join('\n')}
${jsonLd ? `<script type="application/ld+json">\n${JSON.stringify(jsonLd, null, 2)}\n</script>` : ''}
</head>
<body>
${HEADER}<main id="main">
${body}
</main>

${FOOTER}</body>
</html>
`.replace(/\n{3,}/g, '\n\n');
  const out = path.join(PUB, file);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  return out;
}

const cta = (text, sub) => `<aside class="callout">
  <h2 class="h-md">${text}</h2>
  <p>${sub}</p>
  <p><a class="btn btn-signal" href="/#analys">Analysera min webbplats</a></p>
</aside>`;

const aside = (badge, line, text, btn, href) => `<aside class="guide-aside" aria-label="Hjälp från Wimco">
  <p class="aside-line"><span class="badge badge-${badge}" aria-hidden="true">${line}</span> ${({ O: 'Optimering', H: 'Hemsidor', W: 'Webbutveckling', A: 'AI och automation' })[line]}</p>
  <p>${text}</p>
  <a class="btn btn-ink" href="${href}">${btn}</a>
  <a class="link-arrow" href="/#analys">Gratis analys av din sajt</a>
</aside>`;

function article({ slug, file, title, h1, description, lead, updated = TODAY, body, badge, line, asideText, asideBtn, asideHref }) {
  const canonical = `${SITE}${slug}`;
  return page({
    file, title: `${title} | Wimco`, description, canonical, ogType: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Article', headline: h1, description,
          datePublished: updated, dateModified: updated, inLanguage: 'sv-SE',
          author: ORG, publisher: ORG,
          mainEntityOfPage: canonical,
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Wimco', item: `${SITE}/` },
            { '@type': 'ListItem', position: 2, name: 'Guider', item: `${SITE}/guider/` },
            { '@type': 'ListItem', position: 3, name: h1, item: canonical },
          ],
        },
      ],
    },
    body: `<div class="wrap">
  <header class="page-head">
    <p class="crumbs"><a href="/">Wimco</a> <span aria-hidden="true">/</span> <a href="/guider/">Guider</a></p>
    <h1 class="display">${h1}</h1>
    <p class="lead">${lead}</p>
    <p class="crumbs">Uppdaterad <time datetime="${updated}">${new Date(updated).toLocaleDateString('sv-SE', { dateStyle: 'long' })}</time> · Wimco</p>
  </header>
  <div class="guide-layout">
    <article class="prose">
${body}
    </article>
    ${aside(badge, line, asideText, asideBtn, asideHref)}
  </div>
</div>`,
  });
}

/* ---------------- Guider ---------------- */
const GUIDES = [
  {
    slug: '/guider/prestanda/', file: 'guider/prestanda/index.html', badge: 'o', line: 'O',
    title: 'Snabbare webbplats: Core Web Vitals på svenska',
    h1: 'Snabbare webbplats: Core Web Vitals på svenska',
    description: 'Vad LCP, INP och CLS betyder, vilka gränsvärden Google använder och vad som oftast gör en företagssajt långsam – med en åtgärdslista i prioritetsordning.',
    lead: 'Tre mått avgör om Google och dina besökare upplever sajten som snabb. Här är vad de betyder och vad du gör åt dem.',
    asideText: 'Vill du att någon annan tar hand om hastigheten? Wimco optimerar befintliga sajter och bygger nya som är snabba från start.',
    asideBtn: 'Få hjälp med prestanda', asideHref: '/#starta',
    body: `<p>En långsam sida kostar på två sätt. Besökare som väntar lämnar innan de sett ditt erbjudande, och Google använder laddupplevelsen som en av signalerna när sidor rankas. Den goda nyheten är att de vanligaste problemen går att åtgärda utan att bygga om allt.</p>
<h2>De tre måtten</h2>
<table>
<thead><tr><th scope="col">Mått</th><th scope="col">Vad det mäter</th><th scope="col">Bra enligt Google</th></tr></thead>
<tbody>
<tr><td><strong>LCP</strong> – Largest Contentful Paint</td><td>När sidans största synliga innehåll, ofta en bild eller rubrik, har laddats.</td><td>2,5 sekunder eller snabbare</td></tr>
<tr><td><strong>INP</strong> – Interaction to Next Paint</td><td>Hur snabbt sidan reagerar när någon klickar, trycker eller skriver.</td><td>200 millisekunder eller snabbare</td></tr>
<tr><td><strong>CLS</strong> – Cumulative Layout Shift</td><td>Hur mycket innehållet hoppar medan sidan laddar.</td><td>0,1 eller lägre</td></tr>
</tbody>
</table>
<p>Google bedömer värdena för 75 procent av besöken. Det räcker alltså inte att sidan är snabb på din egen dator med fiber – den ska vara snabb för de flesta, även på mobilnät.</p>
<h2>Labbdata och riktiga besökare</h2>
<p>Verktyg som Lighthouse och PageSpeed Insights testar sidan i en kontrollerad miljö: en emulerad mellanklasstelefon på ett begränsat mobilnät. Det kallas labbdata och är perfekt för att hitta orsaker. Om din sajt har tillräckligt många besökare visar PageSpeed Insights också fältdata från Chrome-användare, och det är de siffrorna Google använder i sökrankningen.</p>
<p>INP kräver riktiga interaktioner och kan inte mätas i labbet. Där används i stället <em>Total Blocking Time</em> (TBT) som en indikator: hur länge tunga skript blockerar sidan.</p>
<h2>Det här gör oftast en sajt långsam</h2>
<ul>
<li><strong>Stora bilder.</strong> En bild från mobilkameran kan väga flera megabyte. Skala ned, konvertera till WebP eller AVIF och låt bilder längre ned på sidan laddas först när de behövs.</li>
<li><strong>Tredjepartsskript.</strong> Chattwidgetar, spårningspixlar, sliders och inbäddade flöden laddar ofta mer kod än resten av sidan tillsammans.</li>
<li><strong>Många typsnitt.</strong> Varje typsnitt och vikt är en egen fil. Två familjer räcker nästan alltid.</li>
<li><strong>Långsam server.</strong> Om servern tar mer än en knapp sekund innan den svarar hjälper ingen optimering längre fram. Billiga webbhotell och tunga plugin är vanliga orsaker.</li>
<li><strong>Innehåll utan reserverad plats.</strong> Bilder utan angiven bredd och höjd, sena cookiebanners och annonser får innehållet att hoppa.</li>
</ul>
<h2>Åtgärder i prioritetsordning</h2>
<ol>
<li>Mät startsidan och din viktigaste undersida i PageSpeed Insights eller <a href="/#analys">Wimco Score</a>.</li>
<li>Optimera den bild som är ditt LCP-element – oftast hero-bilden. Rätt storlek, modernt format och ingen lazy loading på just den.</li>
<li>Gå igenom tredjepartsskripten. Ta bort det som inte används och ladda resten med <code>defer</code> eller först efter samtycke.</li>
<li>Ange <code>width</code> och <code>height</code> på bilder och reservera plats för det som laddas sent.</li>
<li>Se över hosting och cache om serverns svarstid är hög.</li>
<li>Mät igen och jämför. Följ fältdatan i Google Search Console över tid.</li>
</ol>
${cta('Hur snabb är din sajt?', 'Wimco Score mäter med Google Lighthouse och visar vad som bromsar mest – gratis och utan registrering.')}`,
  },
  {
    // Skriven inför 2027 med flit: få har publicerat något om nästa år än, så sidan kan ta platsen i sökresultaten
    // och i AI-svar innan konkurrenterna hinner dit. Uppdatera siffrorna i januari om prisnivåerna har ändrats.
    slug: '/guider/vad-kostar-en-hemsida-2027/', file: 'guider/vad-kostar-en-hemsida-2027/index.html', badge: 'h', line: 'H',
    updated: '2026-11-27',
    title: 'Vad kostar en hemsida 2027? Priser för småföretag',
    h1: 'Vad kostar en hemsida 2027?',
    description: 'Vad en hemsida för ett litet företag kostar 2027: tre prisnivåer, vad som ingår, löpande kostnader och vad som blir dyrare 2027. Med frågor att ställa innan du väljer byrå.',
    lead: 'Korta svaret: för de flesta småföretag kostar en seriös hemsida <strong>10 000–50 000 kr</strong> att bygga och <strong>1 000–3 000 kr per år</strong> att driva. Här är vad som styr priset 2027, vad som är nytt jämfört med i år och var du inte bör spara.',
    asideText: 'Vinterkampanj: beställer du en ny hemsida senast 31 januari ingår grundläggande SEO och AI-synlighet utan extra kostnad.',
    asideBtn: 'Boka ett samtal', asideHref: '/#projekt',
    body: `<h2>Tre prisnivåer 2027</h2>
<ul>
<li><strong>Landningssida, en sida: 5 000–15 000 kr.</strong> För dig som behöver ett tydligt visitkort med kontaktformulär eller bokning.</li>
<li><strong>Företagshemsida, 3–7 sidor: 15 000–50 000 kr.</strong> Start, tjänster, om oss och kontakt, med text, mobilanpassning och SEO-grund.</li>
<li><strong>E-handel eller större sajt: från 40 000 kr.</strong> Produkter, betalning, integrationer och fler sidtyper att designa och testa.</li>
</ul>
<p>Priset styrs mest av hur många sidtyper som ska designas, vem som skriver texterna och hur mycket som ska kopplas ihop med andra system. Antalet sidor betyder mindre än man tror.</p>
<h2>Det här är nytt 2027</h2>
<ul>
<li><strong>Tillgänglighet är ett krav för fler.</strong> Lagen om tillgänglighet till vissa produkter och tjänster gäller sedan juni 2025 för bland annat e-handel. En ny sajt bör byggas tillgänglig från början. Det är billigare än att rätta i efterhand.</li>
<li><strong>AI-svar tar plats i sökresultaten.</strong> Google och ChatGPT svarar allt oftare direkt och hänvisar till några få källor. Sajter med tydliga svar, strukturerad data och snabba sidor har bättre chans att vara den källan. Läs mer i <a href="/guider/ai-synlighet-2027/">AI-synlighet 2027</a>.</li>
<li><strong>Färdiga verktyg har blivit bättre.</strong> För en enkel sida kan en byggare för några hundra kronor i månaden räcka. Skillnaden mot en byrå ligger i text, struktur och att någon tar ansvar för att sajten faktiskt ger förfrågningar.</li>
</ul>
<h2>Löpande kostnader</h2>
<ul>
<li><strong>Domän:</strong> cirka 100–300 kr per år. Registrera den i företagets eget namn.</li>
<li><strong>Drift:</strong> från 0 kr för en statisk sajt upp till några tusen kronor per år för webbhotell med databas.</li>
<li><strong>Underhåll:</strong> uppdateringar och säkerhet, antingen löpande eller vid behov.</li>
<li><strong>Innehåll och SEO:</strong> det som skapar trafiken över tid. Kan göras själv om sajten har ett enkelt redigeringsverktyg.</li>
</ul>
<h2>Vad grundläggande SEO bör innehålla</h2>
<p>Fråga alltid om det ingår. Minst: unika sidtitlar och beskrivningar, en tydlig rubrik per sida, sitemap, strukturerad data om företaget, snabba sidor och att sajten skickas in till Google Search Console. Utan det kan en snygg sajt bli osynlig.</p>
<h2>Fem frågor innan du väljer byrå</h2>
<ol>
<li>Vem äger domänen, koden och kontot hos webbhotellet?</li>
<li>Ingår grundläggande SEO, och vad betyder det konkret?</li>
<li>Kan jag ändra texter och bilder själv efter lansering?</li>
<li>Vilka löpande kostnader tillkommer, och kan jag säga upp dem?</li>
<li>Hur mäter vi om sajten ger fler kunder?</li>
</ol>
<h2>Sammanfattning</h2>
<p>Räkna med 15 000–50 000 kr för en företagshemsida 2027 och några tusen kronor per år i drift. Det viktigaste är inte priset utan vad sajten ska ge: en sajt som ger två nya kunder har ofta betalat sig själv. Läs också <a href="/guider/seo-grund/">SEO-grunden varje företagssajt behöver</a>.</p>
${cta('Vad behöver din nuvarande sajt?', 'Börja med en gratis analys. Den visar om det räcker att vässa det du har eller om det är dags för något nytt.')}`,
  },
  {
    // Också skriven inför 2027: AI-synlighet är det många företagare frågar om men få svenska sidor förklarar.
    slug: '/guider/ai-synlighet-2027/', file: 'guider/ai-synlighet-2027/index.html', badge: 'o', line: 'O',
    updated: '2026-11-27',
    title: 'AI-synlighet 2027: syns ditt företag i ChatGPT och Googles AI-svar?',
    h1: 'AI-synlighet 2027: så syns ditt företag i ChatGPT och Googles AI-svar',
    description: 'Vad AI-synlighet är, varför det spelar roll 2027 och sex konkreta steg för att ChatGPT, Gemini och Googles AI-översikter ska förstå och nämna ditt företag.',
    lead: 'Allt fler frågar ChatGPT eller läser Googles AI-översikt i stället för att klicka på länkar. AI-svaren hänvisar till ett fåtal källor. Här är vad som avgör om ditt företag blir en av dem, och vad du kan göra redan nu.',
    asideText: 'Vinterkampanj: beställer du en ny hemsida senast 31 januari ingår grundläggande SEO och AI-synlighet utan extra kostnad.',
    asideBtn: 'Boka ett samtal', asideHref: '/#projekt',
    body: `<h2>Vad är AI-synlighet?</h2>
<p>AI-synlighet betyder att AI-tjänster som ChatGPT, Gemini, Perplexity och Googles AI-översikter förstår vad ditt företag gör och nämner er när någon frågar om det ni säljer. Det bygger på samma grund som vanlig SEO, men belönar tydlighet ännu mer: AI:n letar efter korta, säkra svar den kan återge.</p>
<h2>Varför det spelar roll 2027</h2>
<ul>
<li><strong>Färre klick, fler direkta svar.</strong> När svaret står överst i sökresultatet klickar färre vidare. Den som nämns i svaret får uppmärksamheten.</li>
<li><strong>Få källor per svar.</strong> Ett AI-svar hänvisar ofta till två till fem sidor. Det är en ny topplista, och den är fortfarande öppen för små företag.</li>
<li><strong>Köpare frågar AI först.</strong> ”Vilken elektriker i Uppsala har bra omdömen?” är en fråga folk redan ställer till ChatGPT.</li>
</ul>
<h2>Sex steg för att synas i AI-svar</h2>
<ol>
<li><strong>Säg vad ni gör i första meningen.</strong> ”Vi är en rörfirma i Västerås som gör badrumsrenoveringar” slår ”Välkommen till vår hemsida”. AI:n citerar det som är tydligt.</li>
<li><strong>Svara på kundernas frågor på sajten.</strong> Vad kostar det, hur lång tid tar det, vilka områden täcker ni? En fråga och ett kort svar per rubrik är lätt för AI att återge.</li>
<li><strong>Strukturerad data.</strong> JSON-LD med företagets namn, adress, tjänster och vanliga frågor gör att maskiner läser sajten rätt, inte bara gissar.</li>
<li><strong>En llms.txt.</strong> En kort textfil i sajtens rot som sammanfattar företaget och länkar till de viktigaste sidorna. Den är ny och inte alla AI-tjänster läser den än, men den kostar nästan ingenting att lägga till.</li>
<li><strong>Samma uppgifter överallt.</strong> Namn, adress och telefon ska stämma på sajten, i Google Företagsprofil och i kataloger. Motstridiga uppgifter gör AI:n osäker, och osäkra källor nämns inte.</li>
<li><strong>Omnämnanden på andra sajter.</strong> AI-tjänster väger in vad andra skriver: recensioner, branschsidor, LinkedIn-artiklar och diskussioner. Be nöjda kunder om omdömen och svara hjälpsamt där kunderna redan frågar.</li>
</ol>
<h2>Det här fungerar inte</h2>
<ul>
<li><strong>Att fylla sidan med sökord.</strong> AI-modeller läser som människor och straffar text som inte säger något.</li>
<li><strong>Att lova placeringar.</strong> Ingen kan garantera att ChatGPT nämner just dig. Det man kan göra är att bli den tydligaste och mest pålitliga källan.</li>
<li><strong>Att dölja innehåll bakom skript.</strong> Text som bara laddas med JavaScript eller ligger i bilder kan missas helt.</li>
</ul>
<h2>Testa själv</h2>
<p>Fråga ChatGPT och Googles AI-läge samma sak som dina kunder frågar, till exempel ”bästa [din tjänst] i [din stad]”. Kommer ni med? Vilka källor hänvisar svaret till? Det är de sidorna du ska lära dig av. Läs också <a href="/guider/seo-grund/">SEO-grunden varje företagssajt behöver</a> och <a href="/guider/vad-kostar-en-hemsida-2027/">Vad kostar en hemsida 2027?</a></p>
${cta('Hur tydlig är din sajt för Google och AI?', 'Wimco Score kontrollerar titlar, rubriker, strukturerad data och hur snabbt budskapet går fram, gratis på en minut.')}`,
  },
  {
    slug: '/guider/seo-grund/', file: 'guider/seo-grund/index.html', badge: 'o', line: 'O',
    title: 'SEO-grunden varje företagssajt behöver',
    h1: 'SEO-grunden varje företagssajt behöver',
    description: 'Den tekniska och innehållsmässiga grunden för att synas i Google: HTTPS, indexering, titlar, metabeskrivningar, rubriker, strukturerad data och lokal synlighet.',
    lead: 'Innan det är lönt att jaga placeringar måste grunden sitta. Det här är checklistan vi själva går igenom på varje sajt.',
    asideText: 'Wimco bygger sajter med SEO-grunden på plats från dag ett och hjälper befintliga sajter att komma ikapp.',
    asideBtn: 'Prata SEO med Wimco', asideHref: '/#starta',
    body: `<h2>1. Låt Google komma åt sajten</h2>
<ul>
<li><strong>HTTPS överallt.</strong> Utan säker anslutning varnar webbläsaren besökarna, och Google föredrar säkra sidor.</li>
<li><strong>Inga kvarglömda spärrar.</strong> En <code>noindex</code>-tagg från utvecklingen kan göra sidan osynlig i sökresultaten. Kontrollera även att robots.txt inte blockerar viktiga delar.</li>
<li><strong>Sitemap.</strong> En sitemap.xml listar sajtens sidor. Länka den från robots.txt och skicka in den i Google Search Console.</li>
<li><strong>Kanonisk adress.</strong> Samma sida kan nås med och utan www eller med parametrar. <code>rel="canonical"</code> talar om vilken som är originalet.</li>
</ul>
<h2>2. Berätta vad varje sida handlar om</h2>
<ul>
<li><strong>Sidtitel.</strong> Den blå rubriken i sökresultatet. Unik för varje sida, cirka 30–60 tecken, med vad ni gör och gärna var: <em>Elektriker i Uppsala | Företagsnamn</em>.</li>
<li><strong>Metabeskrivning.</strong> Texten under titeln. Den påverkar inte placeringen direkt, men avgör om folk klickar. Skriv 120–160 tecken som säger vad besökaren får.</li>
<li><strong>En tydlig H1.</strong> Varje sida ska ha en huvudrubrik som beskriver innehållet. Övriga rubriker blir H2 och H3 i logisk ordning.</li>
<li><strong>Beskrivande länktexter.</strong> ”Läs om våra badrumsrenoveringar” säger mer än ”klicka här”.</li>
</ul>
<h2>3. Gör det lätt att förstå företaget</h2>
<p>Strukturerad data i formatet JSON-LD beskriver företaget på ett sätt maskiner förstår: namn, adress, telefon, öppettider och tjänster. För lokala företag är typen <code>LocalBusiness</code> ett bra val. Komplettera med en uppdaterad Google Business Profile – för många lokala sökningar är den viktigare än själva sajten.</p>
<h2>4. Skriv för dem som söker</h2>
<p>Teknik gör sajten sökbar, men det är innehållet som gör den relevant. Svara på de frågor kunderna faktiskt ställer: vad det kostar, hur lång tid det tar, vilka områden ni täcker. En sida per huvudtjänst slår en lång sida med allt.</p>
<h2>5. Mät och följ upp</h2>
<p>Google Search Console är gratis och visar vilka sökningar som ger visningar och klick, vilka sidor som är indexerade och om något är fel. Koppla på det från början.</p>
${cta('Hur ser din SEO-grund ut?', 'Wimco Score kontrollerar titlar, metadata, indexering, sitemap och strukturerad data automatiskt.')}`,
  },
  {
    slug: '/guider/tillganglighet/', file: 'guider/tillganglighet/index.html', badge: 'h', line: 'H',
    title: 'Tillgänglighet som gör sajten bättre för alla',
    h1: 'Tillgänglighet som gör sajten bättre för alla',
    description: 'Vad webbtillgänglighet innebär, vad lagen säger, och de åtgärder som gör störst skillnad: kontrast, alt-texter, etiketter, tangentbord och zoom.',
    lead: 'En tillgänglig sajt fungerar för fler människor – och nästan alltid bättre för alla andra också.',
    asideText: 'Driver ni e-handel? Testa gratis sidorna PTS granskar och beställ granskning och åtgärd till fast pris.',
    asideBtn: 'Testa er e-handel', asideHref: '/tillganglighet/',
    body: `<p>Tillgänglighet handlar om att personer med olika förutsättningar ska kunna läsa och använda sajten: den som ser dåligt, använder skärmläsare, navigerar med tangentbord, har en tillfälligt skadad arm eller bara läser på en mobil i starkt solljus.</p>
<h2>Vad säger lagen?</h2>
<p>Offentlig sektor har sedan länge krav på digital tillgänglighet. Sedan den 28 juni 2025 gäller dessutom lagen om vissa produkters och tjänsters tillgänglighet, den svenska versionen av EU:s tillgänglighetsdirektiv. Den omfattar bland annat e-handel riktad till konsumenter. Mikroföretag som tillhandahåller tjänster är undantagna, men kraven är ändå en bra måttstock. Kontrollera vad som gäller för just er verksamhet.</p>
<p>Den vanliga standarden att följa är WCAG 2.1 på nivå AA.</p>
<h2>Åtgärderna som gör störst skillnad</h2>
<ul>
<li><strong>Kontrast.</strong> Brödtext behöver en kontrast på minst 4,5:1 mot bakgrunden. Ljusgrå text på vit bakgrund är det vanligaste felet.</li>
<li><strong>Alt-texter.</strong> Beskriv innehållsbärande bilder kort. Dekorativa bilder får ett tomt <code>alt=""</code> så att skärmläsare hoppar över dem.</li>
<li><strong>Etiketter på formulär.</strong> Varje fält behöver en synlig etikett. Platshållartext försvinner när man börjar skriva och räcker inte.</li>
<li><strong>Tangentbord.</strong> Allt som går att klicka på ska gå att nå med Tab och använda med Enter eller mellanslag – med ett tydligt synligt fokus.</li>
<li><strong>Språk.</strong> Ange <code>lang="sv"</code> så att skärmläsare använder svenskt uttal.</li>
<li><strong>Zoom.</strong> Stäng aldrig av möjligheten att zooma på mobilen.</li>
<li><strong>Begripliga länkar och knappar.</strong> Ikonknappar behöver en etikett, till exempel ”Öppna meny”.</li>
</ul>
<h2>Testa själv på fem minuter</h2>
<ol>
<li>Lägg undan musen och ta dig igenom startsidan och kontaktformuläret med bara tangentbordet.</li>
<li>Zooma till 200 procent i webbläsaren. Går allt fortfarande att läsa utan att scrolla i sidled?</li>
<li>Slå på skärmläsaren (VoiceOver på Mac och iPhone, NVDA på Windows) och lyssna på startsidan.</li>
<li>Kör en automatisk kontroll med Lighthouse eller <a href="/#analys">Wimco Score</a>. Automatiska verktyg hittar ungefär de tekniska felen – resten kräver en människa.</li>
</ol>
${cta('Hur tillgänglig är din sajt?', 'Wimco Score kör tillgänglighetstester från Lighthouse och egna kontroller av språk, alt-texter och formulär.')}`,
  },
  {
    slug: '/guider/konvertering/', file: 'guider/konvertering/index.html', badge: 'h', line: 'H',
    title: 'Från besökare till förfrågan: UX som konverterar',
    h1: 'Från besökare till förfrågan: UX som konverterar',
    description: 'Så gör du det tydligt vad du erbjuder, för vem och vad nästa steg är – med en tydlig huvudhandling, förtroendesignaler och färre hinder.',
    lead: 'Den billigaste förbättringen är ofta inte mer trafik, utan att fler av dem som redan kommer hör av sig.',
    asideText: 'Wimco designar om sidor och kundresor så att fler besökare blir förfrågningar – och mäter att det faktiskt fungerar.',
    asideBtn: 'Boka en genomgång av kundresan', asideHref: '/#starta',
    body: `<h2>Femsekunderstestet</h2>
<p>Visa startsidan för någon som aldrig sett den i fem sekunder och fråga sedan: Vad gör företaget? För vem? Vad ska jag göra härnäst? Kan de inte svara på alla tre har sidan ett tydlighetsproblem, oavsett hur snygg den är.</p>
<h2>En huvudhandling</h2>
<p>Bestäm vad den viktigaste handlingen är – boka samtal, begär offert, ring – och gör den till sidans tydligaste knapp. Placera den direkt under huvudrubriken och upprepa den där besökaren naturligt är redo, till exempel efter tjänstebeskrivningar och i sidfoten.</p>
<ul>
<li>Knapptexten ska säga vad som händer: <em>Boka kostnadsfritt samtal</em> säger mer än <em>Skicka</em>.</li>
<li>Konkurrerande knappar med samma vikt gör valet svårare. Välj en huvudväg och gör resten sekundära.</li>
</ul>
<h2>Förtroende</h2>
<p>Nya besökare vet inte om du är att lita på. Hjälp dem med riktiga bevis: kundomdömen med namn och företag, exempel på tidigare arbeten, organisationsnummer och adress, certifieringar och garantier. Hitta aldrig på omdömen – det skadar mer än det hjälper när det upptäcks.</p>
<h2>Ta bort hinder</h2>
<ul>
<li><strong>Korta formulär.</strong> Fråga bara efter det du behöver för att svara. Resten tar ni i samtalet.</li>
<li><strong>Klickbart telefonnummer.</strong> På mobilen ska ett tryck räcka för att ringa.</li>
<li><strong>Snabbt svar.</strong> En automatisk bekräftelse med nästa steg gör att förfrågan känns mottagen även en söndagskväll.</li>
</ul>
<h2>Mät innan du ändrar</h2>
<p>Räkna förfrågningar, samtal och klick på kontaktvägar – med samtycke enligt GDPR. Ändra en sak i taget och jämför. Utan mätning är det lätt att förväxla en känsla med en förbättring.</p>
${cta('Hur tydlig är din sajt?', 'Wimco Score bedömer huvudbudskap, uppmaningar, kontaktvägar och förtroendesignaler – och visar vad du kan förbättra först.')}`,
  },
  {
    slug: '/guider/automatisera-leads/', file: 'guider/automatisera-leads/index.html', badge: 'a', line: 'A',
    title: 'Automatisera leadhanteringen utan krångel',
    h1: 'Automatisera leadhanteringen utan krångel',
    description: 'Ett praktiskt upplägg för att ta emot, sortera, bekräfta och följa upp förfrågningar automatiskt – och var AI faktiskt gör nytta.',
    lead: 'Förfrågningar som hamnar i en inkorg och besvaras när någon hinner är tappade affärer. Så här bygger du ett flöde som sköter sig självt.',
    asideText: 'Wimco kartlägger hur förfrågningar hanteras i dag och bygger flöden som kopplar ihop verktygen du redan har.',
    asideBtn: 'Hitta vad vi kan automatisera', asideHref: '/#starta',
    body: `<h2>Problemet</h2>
<p>I många små företag ser det ut så här: formuläret skickar ett mejl till en gemensam inkorg, någon läser det när det finns tid, kopierar uppgifterna till ett kalkylark eller CRM och svarar – om det inte glöms bort. Varje manuellt steg är en risk och ett tidstjuv.</p>
<h2>Ett enkelt flöde att börja med</h2>
<ol>
<li><strong>Formulär med struktur.</strong> Fråga efter det du behöver för att sortera: vilken tjänst, ungefärlig tidsram, kontaktuppgifter.</li>
<li><strong>Automatisk registrering.</strong> Förfrågan sparas direkt i ert CRM eller kalkylark, märkt med tjänst och källa.</li>
<li><strong>Direkt bekräftelse.</strong> Kunden får ett mejl med vad som händer nu och gärna en länk för att boka tid.</li>
<li><strong>Rätt person får en notis.</strong> Med det viktigaste först, i den kanal ni redan använder.</li>
<li><strong>Påminnelse.</strong> Har ingen följt upp inom en viss tid kommer en påminnelse.</li>
</ol>
<p>Flödet går att bygga med verktyg ni kanske redan har – till exempel ett CRM som HubSpot eller Pipedrive tillsammans med en automationsplattform som Zapier, Make eller n8n – eller specialbyggt när behoven är mer speciella.</p>
<h2>Var AI gör nytta</h2>
<ul>
<li>Sammanfatta långa förfrågningar till tre rader.</li>
<li>Sortera efter tjänst och brådska.</li>
<li>Föreslå ett första svar som en människa granskar och skickar.</li>
<li>Svara på vanliga frågor dygnet runt – och lämna över till en människa när det behövs.</li>
</ul>
<p>Låt AI förbereda, men låt en människa äga kundrelationen.</p>
<h2>Tänk på GDPR</h2>
<p>Spara bara de uppgifter ni behöver, berätta i formuläret vad de används till, bestäm hur länge de sparas och se till att tjänsterna ni kopplar ihop har personuppgiftsbiträdesavtal.</p>
<h2>Kom igång</h2>
<p>Rita upp hur en förfrågan tas om hand i dag, steg för steg. Välj det steg som tar mest tid eller oftast glöms bort och automatisera det först. Ett fungerande flöde slår en perfekt plan.</p>
${cta('Hur tas dina förfrågningar emot?', 'Wimco Score visar om din sajt har formulär, kontaktvägar och mätning – och var en automation kan göra skillnad.')}`,
  },
];

for (const g of GUIDES) article(g);

/* ---------------- Befintlig guide, ny design (innehållet bevarat) ---------------- */
// Filen heter .html, men Cloudflare Pages serverar den utan ändelse (308 från .html-adressen),
// så kanonisk adress, länkar och sitemap använder adressen utan ändelse.
article({
  slug: '/blogg/hur-mycket-kostar-en-hemsida', file: 'blogg/hur-mycket-kostar-en-hemsida.html', badge: 'h', line: 'H',
  title: 'Hur mycket kostar en hemsida för småföretag 2026?',
  h1: 'Hur mycket kostar en hemsida för småföretag 2026?',
  description: 'Enkel genomgång av vad en hemsida kostar 2026: prisnivåer, dolda kostnader och 5 frågor att ställa innan du skriver avtal. Guide för småföretagare.',
  lead: 'Korta svaret: allt från 0 kr till över 100 000 kr. Det ärliga svaret: för de flesta småföretag landar en seriös hemsida på <strong>10 000–50 000 kr</strong> engångskostnad, plus <strong>1 000–3 000 kr/år</strong> i drift. Här är vad som styr priset – och var du inte bör spara.',
  updated: '2026-09-29',
  asideText: 'Osäker på vad du behöver? Boka en kostnadsfri genomgång på 20 minuter – du får ett ärligt svar, även om det är ”behåll den du har”.',
  asideBtn: 'Boka kostnadsfritt samtal', asideHref: '/#starta',
  body: `<h2>Snabbsvaret: tre prisnivåer</h2>
<ul>
<li><strong>Enkel landningssida (1 sida): 5 000–15 000 kr.</strong> Räcker för dig som behöver ett tydligt ”visitkort” med bokningsformulär.</li>
<li><strong>Företagshemsida (3–7 sidor): 15 000–50 000 kr.</strong> Start, tjänster, om oss, kontakt – inklusive grund-SEO.</li>
<li><strong>E-handel eller större sajt: 40 000–100 000+ kr.</strong> Produkter, betalningar, integrationer.</li>
</ul>
<h2>Vad är det du egentligen betalar för?</h2>
<p>Inte bara ”en webb”. En seriös leverans innehåller:</p>
<ul>
<li><strong>Budskap och text:</strong> det som får besökaren att faktiskt kontakta dig.</li>
<li><strong>Design och teknik:</strong> snabb, mobilanpassad, säker.</li>
<li><strong>SEO-grund:</strong> titlar, metabeskrivningar, strukturerad data, sitemap, Google Business Profile.</li>
<li><strong>Support:</strong> någon att ringa när något krånglar.</li>
</ul>
<h2>Dolda kostnader ingen nämner</h2>
<ul>
<li><strong>Domän:</strong> 100–300 kr/år</li>
<li><strong>Hosting:</strong> 500–3 000 kr/år</li>
<li><strong>Underhåll och uppdateringar:</strong> löpande eller vid behov</li>
<li><strong>Innehåll och SEO:</strong> det som faktiskt skapar trafiken</li>
</ul>
<h2>Billigt kan bli dyrt</h2>
<p>En sajt för 3 000 kr som ingen hittar till ger <strong>noll kunder</strong>. En sajt för 25 000 kr som rankar på Google och konverterar besökare är betald efter två kunder. Frågan är alltså inte ”vad kostar en hemsida” – utan <strong>”vad ska den tjäna in?”</strong>.</p>
<h2>5 frågor att ställa innan du skriver avtal</h2>
<ol>
<li>Vem äger domänen och kontot hos webbhotellet?</li>
<li>Ingår grund-SEO (titlar, meta, schema, sitemap)?</li>
<li>Vad händer efter lansering – ingår support?</li>
<li>Vem skriver texterna?</li>
<li>Hur mäter vi att sajten fungerar (analytics, formulär, samtal)?</li>
</ol>
<h2>Sammanfattning</h2>
<p>En hemsida är inte en kostnad – det är säljaren som jobbar dygnet runt. Budgetera för helheten: bygge + drift + löpande förbättring.</p>
<p>Planerar du inför nästa år? Läs <a href="/guider/vad-kostar-en-hemsida-2027/">Vad kostar en hemsida 2027?</a></p>
${cta('Vad behöver din nuvarande sajt?', 'Börja med en gratis analys. Den visar om det räcker att vässa det du har – eller om det är dags för något nytt.')}`,
});

/* ---------------- Guideindex ---------------- */
const allGuides = [
  ...GUIDES.map((g) => ({ href: g.slug, title: g.h1, text: g.description, badge: g.badge, line: g.line })),
  { href: '/blogg/hur-mycket-kostar-en-hemsida', title: 'Hur mycket kostar en hemsida för småföretag 2026?', text: 'Prisnivåer, dolda kostnader och fem frågor att ställa innan du skriver avtal.', badge: 'h', line: 'H' },
];
page({
  file: 'guider/index.html', title: 'Guider om hemsidor, prestanda, SEO, UX och automation | Wimco',
  description: 'Praktiska guider för företagare: snabbare sajt, SEO-grund, tillgänglighet, konvertering, automation och vad en hemsida kostar.',
  canonical: `${SITE}/guider/`,
  body: `<div class="wrap">
  <header class="page-head">
    <p class="crumbs"><a href="/">Wimco</a></p>
    <h1 class="display">Guider</h1>
    <p class="lead">Konkreta genomgångar av det som gör en sajt snabb, synlig, tydlig och lättskött. Skrivna för dig som driver företag, inte för utvecklare.</p>
  </header>
  <ul class="guide-list">
${allGuides.map((g) => `    <li><a href="${g.href}"><span class="badge badge-${g.badge}" aria-hidden="true">${g.line}</span><h2>${g.title}</h2><p>${g.text}</p></a></li>`).join('\n')}
  </ul>
</div>`,
});

/* Wimco Score: metodsidan byggs nu i Next.js (web/app/wimco-score) och publiceras med npm run build:home. */

/* ---------------- Integritet ---------------- */
page({
  file: 'integritet/index.html', title: 'Integritetspolicy | Wimco',
  description: 'Hur Wimco hanterar personuppgifter, analyser, e-post och cookies på wimco.se.',
  canonical: `${SITE}/integritet/`,
  body: `<div class="wrap">
  <header class="page-head">
    <p class="crumbs"><a href="/">Wimco</a></p>
    <h1 class="display">Integritet</h1>
    <p class="lead">Kort och rakt: vad vi sparar, varför och hur länge.</p>
  </header>
  <article class="prose prose-page">
    <h2>Vem ansvarar?</h2>
    <p>Wimco är personuppgiftsansvarig för behandlingen på wimco.se. Frågor om dina uppgifter skickar du till <a href="mailto:hej@wimco.se">hej@wimco.se</a>.</p>
    <h2>När du analyserar en webbplats</h2>
    <ul>
      <li>Vi sparar adressen du anger och analysresultatet så att rapportlänken fungerar. Rapporter raderas efter 180 dagar.</li>
      <li>För att förhindra missbruk räknar vi hur många analyser som görs från en viss IP-adress. IP-adressen sparas inte i klartext utan som en envägskodad nyckel, och räknarna försvinner automatiskt efter högst ett dygn.</li>
      <li>Adressen skickas till Google PageSpeed Insights för att mäta sidan. Om AI-bedömning är aktiverad skickas den analyserade sidans text och en skärmdump till vår AI-leverantör. Inga uppgifter om dig som besökare skickas med.</li>
      <li>Rapporter är privata och visas inte i sökmotorer om du inte själv väljer att göra dem offentliga.</li>
      <li>Wimco får ett mejl om varje analys med den analyserade webbplatsens adress, resultatet och hur besöket kom till sajten (till exempel från en annons). Vi kan då höra av oss till företaget bakom webbplatsen med förslag på förbättringar. Rättslig grund är vårt berättigade intresse av att erbjuda våra tjänster. Vill du inte bli kontaktad räcker det att svara nej eller mejla <a href="mailto:hej@wimco.se">hej@wimco.se</a>.</li>
    </ul>
    <h2>När du kontaktar oss</h2>
    <p>När du skickar ett formulär sparar vi det du fyller i – till exempel namn, e-post, företag och meddelande – för att kunna svara och hantera din förfrågan. Rättslig grund är vårt berättigade intresse av att besvara förfrågningar, eller förberedelser inför ett avtal. Uppgifterna sparas i högst 24 månader om det inte uppstår ett kundförhållande.</p>
    <p>Ber du om rapporten via e-post eller en påminnelse om ny analys använder vi din e-postadress bara till det. En påminnelse skickas en gång och raderas sedan.</p>
    <h2>När du testar tillgängligheten eller beställer</h2>
    <p>Tillgänglighetstestet på <a href="/tillganglighet/">/tillganglighet/</a> och <a href="/e-handelskollen/">E-handelskollen</a> fungerar som analysen ovan: vi sparar adresserna som testas och resultatet, i 180 dagar för tillgänglighetstestet och i ett år för E-handelskollen, och adresserna skickas till Google PageSpeed Insights för mätning. När du beställer sparar vi uppgifterna i formuläret och skickar en bekräftelse till din e-post. Rättslig grund är förberedelser inför ett avtal. Har ni avtalat om bevakning sparar vi butikens adress och den e-postadress ni angett så länge avtalet gäller, och mejlar månadens resultat dit.</p>
    <h2>Cookies och statistik</h2>
    <p>Sajten fungerar utan cookies. Med ditt samtycke använder vi:</p>
    <ul>
      <li><strong>Google Analytics</strong> för att förstå hur sajten används, till exempel hur många som startar och slutför en analys.</li>
      <li><strong>Google Ads-mätning</strong> via Google Analytics, för att se om ett klick på vår annons på Google leder till en analys, ett samtal eller en förfrågan. Google får då uppgifter om annonsklicket och besöket. Vi använder det inte för att visa anpassade annonser för dig. Se <a href="https://policies.google.com/privacy">Googles integritetspolicy</a>.</li>
      <li><strong>Meta-pixeln</strong> för att mäta och förbättra våra annonser på Facebook och Instagram, till exempel om ett besök från en annons leder till att någon gör en analys eller kontaktar oss. Meta får då uppgifter om besöket, din webbläsare och vilka sidor du besöker, och kan koppla dem till ett Meta-konto. Meta är självständigt personuppgiftsansvarig för sin egen behandling, se <a href="https://www.facebook.com/privacy/policy/">Metas integritetspolicy</a>.</li>
    </ul>
    <p>Alla sätter cookies. Rättslig grund är ditt samtycke. Du kan ändra ditt val när som helst via <em>Cookieinställningar</em> i sidfoten.</p>
    <h2>Tjänster vi använder</h2>
    <ul>
      <li>Cloudflare – drift, säkerhet och lagring av rapporter.</li>
      <li>Google – PageSpeed Insights för mätningar och, med samtycke, Google Analytics och Google Ads-mätning.</li>
      <li>Meta – med samtycke, Meta-pixeln för att mäta annonser.</li>
      <li>E-posttjänst för att skicka bekräftelser, rapporter och påminnelser.</li>
      <li>AI-leverantör för valfri bedömning av analyserade sidor.</li>
    </ul>
    <p>Vissa av tjänsterna kan behandla uppgifter utanför EU/EES. Vi använder då leverantörer med godkända skyddsåtgärder, till exempel EU-kommissionens standardavtalsklausuler.</p>
    <h2>Dina rättigheter</h2>
    <p>Du har rätt att få veta vilka uppgifter vi har om dig, få dem rättade eller raderade, invända mot behandlingen och begära att den begränsas. Du kan också lämna klagomål till Integritetsskyddsmyndigheten (IMY).</p>
    <p>Senast uppdaterad <time datetime="2026-11-10">10 november 2026</time>.</p>
  </article>
</div>`,
});

/* ---------------- Referenser ---------------- */
// Bara det Wimco faktiskt levererat. Inga påhittade siffror eller citat (se PRODUCT.md):
// lägg till mätvärden och kundcitat här först när de finns och kunden godkänt dem.
const CASES = [
  {
    slug: '/referenser/hermansson/', file: 'referenser/hermansson/index.html', updated: '2026-12-13',
    client: 'Systrarna Hermansson Fastighetsförvaltning AB',
    title: 'Systrarna Hermansson: modern fastighetssajt med lokal SEO, CRO och CMS',
    h1: 'Systrarna Hermansson: en fastighetssajt för både bostadssökande och hyresgäster.',
    description: 'Case: Wimco moderniserade hermanssonfast.se med ny informationsarkitektur, lokal SEO för Örebro och Västerås, CRO för intresse- och felanmälan och ett CMS där allt är redigerbart.',
    lead: 'Systrarna Hermansson har förvaltat hyresbostäder i Örebro och Västerås sedan 1984. Vi moderniserade webbplatsen från grunden kring två frågor: söker du bostad, eller bor du redan här?',
    body: `<dl class="case-facts">
<div><dt>Kund</dt><dd>Systrarna Hermansson Fastighetsförvaltning AB</dd></div>
<div><dt>Bransch</dt><dd>Fastighetsförvaltning, hyresbostäder i Örebro och Västerås</dd></div>
<div><dt>Vi gjorde</dt><dd>Modernisering, informationsarkitektur, lokal SEO, CRO, CMS</dd></div>
</dl>
<h2>Uppdraget</h2>
<p>En fastighetssajt har två helt olika målgrupper. Bostadssökande vill se lediga lägenheter och anmäla intresse. Hyresgäster vill felanmäla, hitta jouren eller logga in på Mitt Hem. Målet var en modern sajt där båda hittar rätt på några sekunder, som syns när någon söker hyreslägenhet lokalt och som förvaltningen kan uppdatera själv.</p>
<h2>Modernisering och informationsarkitektur</h2>
<ul>
<li><strong>Två tydliga ingångar.</strong> Navigationen delar sajten i <em>Sök bostad</em> (lediga lägenheter, intresseanmälan, förråd, fastigheter) och <em>Bor hos oss</em> (felanmälan, jour, frågor och svar, anslagstavla, Mitt Hem).</li>
<li><strong>Semantisk HTML5.</strong> Landmärken, en logisk rubrikhierarki och ankarlänkar till varje avsnitt, så att både människor, skärmläsare och sökmotorer förstår strukturen.</li>
<li><strong>Mobile first och responsiv layout.</strong> Samma innehåll fungerar på telefon och dator, med stöd för skärmar med notch (<code>viewport-fit=cover</code>).</li>
<li><strong>Lätt och snabb front-end.</strong> Logotyper i SVG, inga tunga sidbyggare och få externa resurser, byggt för låg sidvikt och bra Core Web Vitals (LCP, INP, CLS).</li>
<li><strong>Tillgänglighet enligt WCAG.</strong> Hoppa-till-innehåll-länk, tangentbordsnavigering och tydliga kontraster.</li>
</ul>
<h2>Konvertering (CRO)</h2>
<ul>
<li><strong>Korta konverteringsvägar.</strong> Intresseanmälan för lägenhet och förråd ligger ett klick från startsidan, och felanmälan har en egen genväg för hyresgäster.</li>
<li><strong>Rätt CTA för rätt besökare.</strong> Bostadssökande möts av lediga objekt, hyresgäster av felanmälan och inloggning till Mitt Hem. Ingen behöver leta i fel flöde.</li>
<li><strong>Kontakt där behovet uppstår.</strong> Telefontider, e-post och separata journummer för Örebro och Västerås syns tydligt, vilket minskar onödiga samtal och felriktade ärenden.</li>
<li><strong>Frågor och svar</strong> som besvarar de vanligaste frågorna innan de blir ett mejl.</li>
</ul>
<h2>Lokal SEO</h2>
<ul>
<li><strong>Lokala sökord.</strong> Titlar, metabeskrivningar och rubriker kopplar hyreslägenheter, intresseanmälan och felanmälan till Örebro och Västerås, alltså så som bostadssökande faktiskt söker.</li>
<li><strong>Teknisk on-page-SEO.</strong> HTTPS, en kanonisk struktur, beskrivande internlänkar och crawlbart innehåll utan JavaScript-beroende.</li>
<li><strong>Delningsbar.</strong> Open Graph- och Twitter Card-metadata med egen bild, så att länkar ser rätt ut när de delas.</li>
</ul>
<h2>Fullt redigerbar med CMS</h2>
<p>Sajten har ett eget publiceringsverktyg (CMS) där förvaltningen själv kan redigera allt innehåll: lägga upp och ta bort lediga objekt, uppdatera fastigheter, skriva nyheter på anslagstavlan och ändra texter, utan att behöva en utvecklare. Det gör att sajten håller sig aktuell, vilket både besökare och Google belönar.</p>
<h2>Resultatet</h2>
<p>En modern, snabb och lättskött fastighetssajt med separata flöden för uthyrning och förvaltning, byggd för att synas lokalt och för att få fler att anmäla intresse direkt på sajten.</p>
<p><a href="https://hermanssonfast.se/">Besök hermanssonfast.se</a></p>
<aside class="callout">
  <h2 class="h-md">Förvaltar ni fastigheter?</h2>
  <p>Vi bygger fastighetssajter med lediga objekt, intresse- och felanmälan och ett CMS ni sköter själva. Första samtalet är gratis och tar 20 minuter.</p>
  <p><a class="btn btn-signal" href="/#projekt">Berätta om ditt projekt</a></p>
  <p><a class="link-arrow" href="/#analys">Analysera er nuvarande sajt gratis</a></p>
</aside>`,
  },
  {
    slug: '/referenser/keksab/', file: 'referenser/keksab/index.html', updated: '2026-12-13',
    client: 'Kulla El Kraft Service AB (KEKSAB)',
    title: 'KEKSAB: ny sajt för krafttransformatorer med teknisk och lokal SEO',
    h1: 'KEKSAB: en sajt för specialister på krafttransformatorer.',
    description: 'Case: Wimco byggde en ny sajt åt KEKSAB, som monterar, provar och reparerar högspänningstransformatorer. Teknisk SEO, lokal SEO för Skåne och Norden, strukturerad data och CRO för förfrågningar.',
    lead: 'KEKSAB monterar, provar, kopplar om, reparerar och flyttar högspänningstransformatorer åt elkraftbolag i Sverige, Danmark och Norge. Vi byggde en ny sajt som talar elkraftbranschens språk och gör det enkelt att skicka en förfrågan med rätt underlag.',
    body: `<dl class="case-facts">
<div><dt>Kund</dt><dd>Kulla El Kraft Service AB (KEKSAB), Jonstorp</dd></div>
<div><dt>Bransch</dt><dd>Elkraft: montage, provning och reparation av krafttransformatorer</dd></div>
<div><dt>Vi gjorde</dt><dd>Ny sajt, teknisk SEO, lokal SEO, CRO, strukturerad data</dd></div>
</dl>
<h2>Uppdraget</h2>
<p>KEKSAB:s kunder är driftchefer, projektledare och inköpare på elkraftbolag. De söker på tekniska termer, jämför leverantörer noga och vill snabbt se att företaget kan just deras typ av transformator. Målet var en sajt som visar specialistkunskapen direkt, syns på de sökningar som faktiskt görs i branschen och gör nästa steg enkelt: ring eller skicka en förfrågan.</p>
<h2>Informationsarkitektur och innehåll</h2>
<ul>
<li><strong>En tjänst, en tydlig sektion.</strong> Montage, provning, omkoppling, reparation och flytt har var sin rubrik med vad som ingår, så att besökaren hittar sitt ärende på några sekunder.</li>
<li><strong>Teknisk tydlighet.</strong> En tabell förklarar mätningarna: funktionsprovning, lindningsresistans, DC-isolationsresistans, magnetiseringsmätning, SFRA och oljeprovning, och vad varje prov visar.</li>
<li><strong>Arbetsprocess i fyra steg.</strong> Från teknisk genomgång till kontroll och överlämning, så att köparen vet vad som händer innan de hör av sig.</li>
<li><strong>Interaktiv karta</strong> över verksamhetsområdet i Sverige, Danmark och Norge, med utgångspunkt i Jonstorp på Kullahalvön.</li>
<li><strong>Teamet med namn och roller</strong>, som bygger förtroende i en bransch där man köper av personer.</li>
</ul>
<h2>Teknisk SEO</h2>
<ul>
<li><strong>Sökordsstruktur för branschen.</strong> Titlar, rubriker och brödtext täcker både breda sökningar (krafttransformator, högspänningstransformator, transformatorservice) och nischade (transformatorprovning, SFRA-mätning, lindningsresistans, omkoppling av transformator, flytt av transformator).</li>
<li><strong>Semantisk HTML5</strong> med en logisk rubrikhierarki (H1–H3) och ankarlänkar till varje tjänst.</li>
<li><strong>Strukturerad data.</strong> Schema.org <code>LocalBusiness</code> med adress, telefon, e-post och verksamhetsområde, så att Google och AI-tjänster förstår vem företaget är och var det verkar.</li>
<li><strong>Metadata och Open Graph</strong> med beskrivande titel och metabeskrivning, och en egen delningsbild.</li>
<li><strong>Snabb och lätt front-end.</strong> Statisk sajt, SVG-grafik och få externa resurser, byggt för bra Core Web Vitals även på mobilnät ute i fält.</li>
</ul>
<h2>Lokal SEO</h2>
<ul>
<li><strong>Tydlig geografisk relevans.</strong> Jonstorp, Skåne och nordvästra Skåne nämns där det hör hemma, och verksamhetsområdet Sverige, Danmark och Norge beskrivs per land.</li>
<li><strong>Konsekventa NAP-uppgifter</strong> (namn, adress, telefon) på sajten och i den strukturerade datan, med länk till adressen i Google Maps.</li>
<li><strong>Underlag för Google Business Profile</strong>, så att företaget kan synas i kartan och för sökningar i närområdet.</li>
</ul>
<h2>Konvertering (CRO)</h2>
<ul>
<li><strong>Två tydliga CTA:er överst:</strong> "Diskutera ert projekt" och klick-för-att-ringa direkt till projektledaren.</li>
<li><strong>Ett formulär byggt för rätt underlag.</strong> Typ av uppdrag väljs i en lista, och hjälptexten ber om märkeffekt, spänningsnivå, plats och tidpunkt. Färre fält, men bättre förfrågningar.</li>
<li><strong>Spamskydd utan krångel</strong> med ett dolt honeypot-fält i stället för captcha.</li>
<li><strong>Kontaktuppgifter</strong> till en namngiven person, inte en anonym info-adress.</li>
</ul>
<h2>Resultatet</h2>
<p>En modern, snabb och tekniskt precis sajt som visar KEKSAB som specialister på krafttransformatorer, syns på branschens sökord och gör det enkelt för elkraftbolag att skicka en förfrågan som går att agera på direkt.</p>
<aside class="callout">
  <h2 class="h-md">Är ni ett tekniskt B2B-företag?</h2>
  <p>Vi bygger sajter som förklarar avancerade tjänster begripligt, syns på branschens sökord och ger förfrågningar. Första samtalet är gratis och tar 20 minuter.</p>
  <p><a class="btn btn-signal" href="/#projekt">Berätta om ditt projekt</a></p>
  <p><a class="link-arrow" href="/#analys">Analysera er nuvarande sajt gratis</a></p>
</aside>`,
  },
  {
    slug: '/referenser/voccleaning/', file: 'referenser/voccleaning/index.html', updated: '2026-11-21',
    client: 'Voccleaning Sweden AB',
    title: 'Voccleaning: ny hemsida byggd för förfrågningar, Google och AI-sök',
    h1: 'Voccleaning: en sajt byggd för att ge förfrågningar.',
    description: 'Så byggde Wimco en ny hemsida åt Voccleaning Sweden AB, som renar VOC och lukt åt industrin: design, utveckling, konverteringsoptimering, SEO och synlighet i AI-tjänster som ChatGPT och Google AI Overviews.',
    lead: 'Voccleaning renar VOC och lukt åt industrin. Vi byggde en ny sajt som förklarar tjänsten på några sekunder, syns när inköpare söker och går att läsa för AI-tjänsterna som allt fler frågar först.',
    body: `<dl class="case-facts">
<div><dt>Kund</dt><dd>Voccleaning Sweden AB</dd></div>
<div><dt>Bransch</dt><dd>VOC- och luktrening för industrin</dd></div>
<div><dt>Vi gjorde</dt><dd>Design, utveckling, CRO, SEO, AI-synlighet</dd></div>
</dl>
<h2>Uppdraget</h2>
<p>VOC-rening är en teknisk tjänst som köps av driftchefer, miljöansvariga och inköpare. De vill förstå tre saker snabbt: löser ni mitt problem, har ni gjort det förut och hur kommer jag vidare. Sajten skulle svara på det, synas när de söker och göra det enkelt att höra av sig.</p>
<h2>Ny hemsida</h2>
<ul>
<li><strong>Design från grunden.</strong> En lugn, teknisk form som passar en industrikund, med problemet och lösningen överst i stället för allmänna bilder.</li>
<li><strong>Snabb och lätt.</strong> Modern kod utan tunga sidbyggare, komprimerade bilder och få typsnitt, så att sidan laddar snabbt även på mobilnät ute i en anläggning.</li>
<li><strong>Byggd för mobil.</strong> Rubriker, knappar och kontaktvägar fungerar lika bra på telefonen som på datorn.</li>
<li><strong>Tillgänglig.</strong> Tydliga kontraster, rubriker i rätt ordning och full tangentbordsnavigering.</li>
</ul>
<h2>Konvertering (CRO)</h2>
<ul>
<li><strong>Ett tydligt nästa steg.</strong> Varje sida slutar med samma enkla väg vidare: kontakta oss om ert problem.</li>
<li><strong>Kort formulär.</strong> Bara de fält som behövs för att kunna svara, så att fler skickar in.</li>
<li><strong>Telefon och mejl alltid nära.</strong> Den som hellre ringer ska inte behöva leta.</li>
<li><strong>Förtroende där beslutet tas.</strong> Hur det går till, vilka branscher och vilka problem står intill knapparna, inte längst ned.</li>
</ul>
<h2>SEO</h2>
<ul>
<li><strong>Teknisk grund.</strong> HTTPS, sitemap, kanoniska adresser, rätt indexering och snabba sidor.</li>
<li><strong>Sökorden kunderna använder.</strong> Sidor och rubriker utgår från hur kunder faktiskt söker, som VOC-rening, luktrening och rening av processluft, inte från interna begrepp.</li>
<li><strong>Unika titlar och beskrivningar</strong> för varje sida, skrivna för att få klicket i sökresultatet.</li>
<li><strong>Strukturerad data</strong> som beskriver företaget och tjänsterna för Google.</li>
</ul>
<h2>Synlighet i AI-tjänster</h2>
<p>Allt fler inköpare frågar ChatGPT, Perplexity, Copilot eller Googles AI-översikter innan de söker vidare. De tjänsterna läser sajter på ett annat sätt än en människa, så vi byggde för dem också:</p>
<ul>
<li><strong>Raka svar i texten.</strong> Vad företaget gör, för vem och hur står i klartext tidigt på sidan, så att en AI kan citera det rätt.</li>
<li><strong>Frågor och svar</strong> på de frågor kunder brukar ställa, i en form som är lätt att plocka ut.</li>
<li><strong>Strukturerad data och tydlig sidstruktur</strong> som gör det otvetydigt vem företaget är och vad det erbjuder.</li>
<li><strong>Öppet för AI-läsare.</strong> Sajten går att läsa utan JavaScript och har en sammanfattning för språkmodeller (llms.txt).</li>
</ul>
<h2>Det vi följer upp</h2>
<p>Efter lansering mäter vi det som betyder något för affären: antal förfrågningar via sajten, placeringar för de viktigaste sökorden, trafik från AI-tjänster och laddtid. Vi förbättrar sedan där siffrorna visar att det behövs.</p>
<aside class="callout">
  <h2 class="h-md">Vill ni ha samma sak?</h2>
  <p>Första samtalet är gratis och tar 20 minuter. Vill du börja med att se hur er nuvarande sajt står sig kan du köra Wimco Score.</p>
  <p><a class="btn btn-signal" href="/#projekt">Berätta om ditt projekt</a></p>
  <p><a class="link-arrow" href="/#analys">Analysera min webbplats gratis</a></p>
</aside>`,
  },
  {
    slug: '/referenser/fornasa/', file: 'referenser/fornasa/index.html', updated: '2026-12-15',
    client: 'Fornåsa Fastigheter',
    title: 'Fornåsa Fastigheter: visuell identitet och logokoncept | Wimco',
    h1: 'Fornåsa Fastigheter: ett tydligt grafiskt uttryck för ett fastighetsbolag.',
    description: 'Kort case om hur Wimco tog fram ett logokoncept och en visuell riktning för Fornåsa Fastigheter, med ett skalbart uttryck för webb och framtida kommunikation.',
    lead: 'Fornåsa Fastigheter ville utveckla ett tydligare visuellt uttryck för sitt fastighetsbolag. Vi tog fram tre logokoncept och en riktning som fungerar i både stor och liten storlek.',
    body: `<dl class="case-facts">
<div><dt>Kund</dt><dd>Fornåsa Fastigheter</dd></div>
<div><dt>Bransch</dt><dd>Fastigheter och fastighetsförvaltning</dd></div>
<div><dt>Vi gjorde</dt><dd>Visuell identitet, logokoncept och grafisk design</dd></div>
</dl>
<h2>Uppdraget</h2>
<p>Fornåsa Fastigheter ville utveckla ett mer sammanhållet uttryck för sitt fastighetsbolag. Målet var en logotyp och en grafisk riktning som känns professionell, fungerar på en fastighetssajt och går att använda i framtida material.</p>
<h2>Tre logokoncept</h2>
<p>Vi tog fram tre riktningar med olika tolkningar av tak, hus och fastigheter. Varje koncept testades i flera storlekar för att säkerställa att symbolen fungerar lika bra i en sidhuvudlogotyp som i ett litet digitalt format.</p>
<figure><img src="/assets/img/referenser/fornasa-concepts.png" width="1600" height="960" alt="Tre logokoncept för Fornåsa Fastigheter" loading="lazy"><figcaption>Logokoncept framtagna för Fornåsa Fastigheter.</figcaption></figure>
<h2>Resultatet</h2>
<p>Ett professionellt underlag för nästa steg i Fornåsa Fastigheters visuella identitet – med en tydlig riktning för logotyp, färg, typografi och hur varumärket kan synas i webb och kommunikation.</p>
<aside class="callout">
  <h2 class="h-md">Behöver ni utveckla ert uttryck?</h2>
  <p>Wimco hjälper företag med visuell identitet, hemsidor och grafisk design som hänger ihop från första intryck till kontakt.</p>
  <p><a class="btn btn-signal" href="/#projekt">Berätta om ert projekt</a></p>
</aside>`,
  },
  {
    slug: '/referenser/runda/', file: 'referenser/runda/index.html', updated: '2026-11-23',
    client: 'Runda (koncept av Wimco)', concept: true,
    styles: ['/assets/css/runda.css'], scripts: ['/assets/js/runda.js'],
    title: 'Runda: appkoncept för serviceföretag, med checklista, signatur och automatisk rapport',
    h1: 'Runda: en app för dem som jobbar ute hos kunderna.',
    description: 'Runda är ett appkoncept av Wimco för serviceföretag: dagens jobb, checklistor, kundens signatur i telefonen och en rapport som skickas automatiskt. Prova den interaktiva prototypen.',
    lead: 'Runda är vårt eget koncept, inte en kund. Vi ville visa hur vi tänker när vi bygger appar: en sak i taget, stora tryckytor och att pappersarbetet sköts av sig självt. Prova prototypen nedan.',
    demo: `<div class="rd-demo">
  <div class="rd-phone"><div id="runda-app" data-runda></div></div>
  <div>
    <ol class="rd-steps" data-runda-steps="runda-app">
      <li data-on><b>Tryck på jobbet som pågår</b>Bergs Bageri, högst upp i listan.</li>
      <li><b>Bocka av checklistan</b>Knappen blir aktiv när allt är klart.</li>
      <li><b>Låt kunden signera</b>Med fingret eller musen, direkt i telefonen.</li>
      <li><b>Klart</b>Rapporten och fakturaunderlaget skickas av sig självt.</li>
    </ol>
    <button type="button" class="rd-reset" data-runda-reset="runda-app">Börja om</button>
  </div>
</div>
<p class="rd-note">Företagen, personerna och jobben i prototypen är påhittade exempel.</p>`,
    lineText: 'Wimco bygger appar och automation åt små och medelstora företag: från idé och prototyp till en app som används varje dag.',
    body: `<dl class="case-facts">
<div><dt>Typ</dt><dd>Koncept av Wimco</dd></div>
<div><dt>För</dt><dd>Serviceföretag med personal ute på jobb</dd></div>
<div><dt>Vi gjorde</dt><dd>UX, UI-design, prototyp, automationsflöde</dd></div>
</dl>
<h2>Idén</h2>
<p>I många serviceföretag ligger dagens jobb i ett sms, checklistan på papper och rapporten skrivs på kvällen. Det tar tid, saker glöms och fakturan dröjer. Runda samlar en arbetsdag i telefonen: vart man ska, vad som ska göras och ett kvitto till kunden när det är gjort.</p>
<h2>Så fungerar appen</h2>
<ul>
<li><strong>Idag.</strong> Dagens jobb i tidsordning, med det som pågår överst och hur långt man har kommit.</li>
<li><strong>Checklista per jobb.</strong> Samma punkter varje gång, så att inget glöms och kunden får samma kvalitet oavsett vem som kommer.</li>
<li><strong>Signatur på plats.</strong> Kunden signerar med fingret när jobbet är klart. Ingen utskrift, ingen efterhandskontakt.</li>
<li><strong>Karta och rutt.</strong> Dagens stopp i ordning, med vägbeskrivning till nästa.</li>
</ul>
<h2>Det som sker automatiskt</h2>
<p>När kunden har signerat skickas en rapport med checklistan och foton till kunden, och ett underlag för fakturan skapas. Det är samma sorts automation vi bygger åt företag i dag: det som annars görs för hand efter arbetsdagen sker i stället i samma ögonblick som jobbet blir klart.</p>
<h2>Designen</h2>
<ul>
<li><strong>Byggd för en hand och arbetshandskar.</strong> Stora tryckytor, viktigast längst ned där tummen når och tydlig återkoppling direkt när man trycker.</li>
<li><strong>En sak i taget.</strong> Jobbet öppnas i ett ark som går att dra ned för att stänga, så att man aldrig tappar bort sig i listan.</li>
<li><strong>Status i färg och ord.</strong> Pågår, Kommande och Klart syns både som färg och text, så att det fungerar för alla.</li>
<li><strong>Känns som en riktig app.</strong> Systemtypsnittet, rörelser som följer fingret och respekt för inställningen för minskad rörelse.</li>
</ul>
<h2>Från koncept till riktig app</h2>
<p>Runda kan byggas som en webbapp som installeras på hemskärmen, eller som en app i App Store och Google Play. Vi börjar alltid som här: med en prototyp man kan trycka på, så att ni ser och känner hur det fungerar innan något byggs på riktigt.</p>
<aside class="callout">
  <h2 class="h-md">Har ni ett flöde som borde vara en app?</h2>
  <p>Första samtalet är gratis och tar 20 minuter. Berätta hur ni jobbar i dag, så visar vi vad som går att göra enklare.</p>
  <p><a class="btn btn-signal" href="/#projekt">Berätta om ditt projekt</a></p>
</aside>`,
  },
];

for (const c of CASES) {
  const canonical = `${SITE}${c.slug}`;
  page({
    file: c.file, title: `${c.title} | Wimco`, description: c.description, canonical, ogType: 'article',
    styles: c.styles, scripts: c.scripts,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Article', headline: c.h1, description: c.description,
          datePublished: c.updated, dateModified: c.updated, inLanguage: 'sv-SE',
          author: ORG, publisher: ORG, mainEntityOfPage: canonical,
          about: c.concept ? { '@type': 'CreativeWork', name: c.client } : { '@type': 'Organization', name: c.client },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Wimco', item: `${SITE}/` },
            { '@type': 'ListItem', position: 2, name: 'Referenser', item: `${SITE}/#referenser` },
            { '@type': 'ListItem', position: 3, name: c.client, item: canonical },
          ],
        },
      ],
    },
    body: `<div class="wrap">
  <header class="page-head">
    <p class="crumbs"><a href="/">Wimco</a> <span aria-hidden="true">/</span> <a href="/#referenser">Referenser</a></p>
    <h1 class="display">${c.h1}</h1>
    <p class="lead">${c.lead}</p>
  </header>${c.demo ? `\n${c.demo}` : ''}
  <div class="guide-layout">
    <article class="prose">
${c.body}
    </article>
    ${c.concept
      ? aside('a', 'A', c.lineText, 'Berätta om ditt projekt', '/#projekt')
      : aside('h', 'H', 'Wimco bygger hemsidor som ger förfrågningar, syns i Google och går att läsa för AI-tjänster. Allt står i ert namn.', 'Berätta om ditt projekt', '/#projekt')}
  </div>
</div>`,
  });
}

/* ---------------- Tjänste- och branschsidor (tools/landings.mjs) ---------------- */
const landingBySlug = Object.fromEntries(LANDINGS.map((l) => [l.slug, l]));
const caseTitles = Object.fromEntries(CASES.map((c) => [c.slug, c.client]));
const linkTitle = (href) => landingBySlug[href]?.nav || caseTitles[href] || href;
for (const l of LANDINGS) {
  const canonical = `${SITE}${l.slug}`;
  const group = LANDING_GROUPS[l.group];
  page({
    file: `${l.slug.replace(/^\//, '')}index.html`, title: `${l.title} | Wimco`, description: l.description, canonical,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service', '@id': `${canonical}#service`, name: l.service, serviceType: l.service, description: l.description,
          provider: ORG, areaServed: { '@type': 'Country', name: 'Sverige' }, url: canonical, inLanguage: 'sv-SE',
        },
        {
          '@type': 'FAQPage',
          mainEntity: l.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Wimco', item: `${SITE}/` },
            { '@type': 'ListItem', position: 2, name: group.title, item: `${SITE}/tjanster/` },
            { '@type': 'ListItem', position: 3, name: l.nav, item: canonical },
          ],
        },
      ],
    },
    body: `<div class="wrap">
  <header class="page-head">
    <p class="crumbs"><a href="/">Wimco</a> <span aria-hidden="true">/</span> <a href="/tjanster/">${group.title}</a></p>
    <h1 class="display">${l.h1}</h1>
    <p class="lead">${l.lead}</p>
    <p class="sr-actions"><a class="btn btn-signal" href="/#projekt" data-track="cta_project_landing">Boka ett gratis samtal</a> <a class="btn btn-line" href="/#analys" data-track="cta_analysis_landing">Analysera din sajt gratis</a></p>
  </header>
  <div class="guide-layout">
    <article class="prose">
${l.body}
<h2>Vanliga frågor</h2>
${l.faq.map((f) => `<h3>${f.q}</h3>\n<p>${f.a}</p>`).join('\n')}
${l.related?.length ? `<h2>Läs också</h2>\n<ul>\n${l.related.map((h) => `<li><a href="${h}">${linkTitle(h)}</a></li>`).join('\n')}\n</ul>` : ''}
<aside class="callout">
  <h2 class="h-md">Ska vi ta ett samtal?</h2>
  <p>Första samtalet är gratis och tar 20 minuter. Ring <a href="tel:+46700945480">070-094 54 80</a>, mejla <a href="mailto:hej@wimco.se">hej@wimco.se</a> eller berätta om projektet i formuläret.</p>
  <p><a class="btn btn-signal" href="/#projekt">Berätta om ditt projekt</a></p>
</aside>
    </article>
    ${aside(l.badge, l.line, 'Wimco är en digitalbyrå i Stockholm som bygger hemsidor, sköter SEO och annonsering och automatiserar det som tar tid. Vi jobbar med företag i hela Sverige.', 'Berätta om ditt projekt', '/#projekt')}
  </div>
</div>`,
  });
}

page({
  file: 'tjanster/index.html', title: 'Tjänster: hemsidor, SEO, Google Ads, CRO och automation | Wimco',
  description: 'Wimcos tjänster: hemsida för företag, redesign, SEO, Google Ads, konverteringsoptimering, AI-synlighet, webbutveckling och automation. Plus lösningar för fastighetsbolag, industri och serviceföretag.',
  canonical: `${SITE}/tjanster/`,
  jsonLd: {
    '@context': 'https://schema.org', '@type': 'ItemList', name: 'Wimcos tjänster',
    itemListElement: LANDINGS.map((l, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}${l.slug}`, name: l.nav })),
  },
  body: `<div class="wrap">
  <header class="page-head">
    <p class="crumbs"><a href="/">Wimco</a></p>
    <h1 class="display">${LANDING_GROUPS.tjanster.h1}</h1>
    <p class="lead">${LANDING_GROUPS.tjanster.lead}</p>
  </header>
  <ul class="guide-list">
${LANDINGS.filter((l) => l.group === 'tjanster').map((l) => `    <li><a href="${l.slug}"><span class="badge badge-${l.badge}" aria-hidden="true">${l.line}</span><h2>${l.nav}</h2><p>${l.description}</p></a></li>`).join('\n')}
  </ul>
  <header class="page-head">
    <h2 class="display">${LANDING_GROUPS.branscher.h1}</h2>
    <p class="lead">${LANDING_GROUPS.branscher.lead}</p>
  </header>
  <ul class="guide-list">
${LANDINGS.filter((l) => l.group === 'branscher').map((l) => `    <li><a href="${l.slug}"><span class="badge badge-${l.badge}" aria-hidden="true">${l.line}</span><h2>${l.nav}</h2><p>${l.description}</p></a></li>`).join('\n')}
  </ul>
</div>`,
});

/* ---------------- Admin: alla som kört Wimco Score ---------------- */
page({
  file: 'admin/analyser/index.html', title: 'Analyser | Wimco admin', robots: 'noindex, nofollow',
  description: 'Intern lista över analyser.', canonical: null,
  styles: ['/assets/css/admin.css'], scripts: ['/assets/js/admin.js'],
  body: `<div class="wrap" data-admin>
  <header class="page-head">
    <h1 class="display">Analyser</h1>
    <p class="lead">Alla som kört Wimco Score, nyast först. Varje analys mejlas också till hej@wimco.se.</p>
  </header>
  <form class="admin-login" data-admin-login hidden>
    <label>Nyckel (CRON_SECRET)<br><input type="password" name="key" autocomplete="current-password" required></label>
    <button class="btn btn-ink" type="submit">Visa</button>
  </form>
  <p><span data-admin-status aria-live="polite"></span> <button class="linklike" type="button" data-admin-reload>Uppdatera</button></p>
  <div class="admin-scroll" data-admin-out></div>
</div>`,
});

/* ---------------- Rapportskal (/r/:id serveras av funktionen med rätt metadata) ---------------- */
page({
  file: 'rapport/index.html', title: 'Rapport | Wimco Score', slots: true, robots: 'noindex, nofollow',
  description: 'Analys av en webbplats med Wimco Score: prestanda, mobil, tillgänglighet, SEO, tydlighet och konvertering.',
  canonical: null, scripts: ['/assets/js/report.js'],
  body: `<div class="wrap report-wrap" data-report>
  <div class="report-loading" aria-live="polite">
    <p class="h-md">Hämtar rapporten…</p>
    <noscript><p>Rapporten behöver JavaScript för att visas. Mejla <a href="mailto:hej@wimco.se">hej@wimco.se</a> så skickar vi den.</p></noscript>
  </div>
</div>`,
});

/* ---------------- 404 ---------------- */
page({
  file: '404.html', title: 'Sidan finns inte | Wimco', robots: 'noindex',
  description: 'Sidan du letade efter finns inte.',
  canonical: null,
  body: `<div class="wrap">
  <header class="page-head page-head-end">
    <h1 class="display">Den här stationen finns inte.</h1>
    <p class="crumbs">Felkod 404</p>
    <p class="lead">Länken kan vara gammal eller felstavad. Byt här:</p>
    <p class="sr-actions"><a class="btn btn-signal" href="/#analys">Analysera din webbplats</a> <a class="btn btn-line" href="/">Till startsidan</a> <a class="btn btn-line" href="/guider/">Guider</a></p>
  </header>
</div>`,
});

/* ---------------- Sitemap ---------------- */
const urls = [
  ['/', '1.0'], ['/e-handelskollen/', '0.9'], ['/tillganglighet/', '0.9'], ['/wimco-score/', '0.8'], ['/guider/', '0.7'],
  ...GUIDES.map((g) => [g.slug, '0.6']), ['/blogg/hur-mycket-kostar-en-hemsida', '0.6'],
  ...CASES.map((c) => [c.slug, '0.7']),
  ['/referenser/', '0.9'], ['/tjanster/', '0.9'], ...LANDINGS.map((l) => [l.slug, '0.8']),
  ['/integritet/', '0.2'],
];
fs.writeFileSync(path.join(PUB, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(([u, p]) => `  <url><loc>${SITE}${u}</loc><lastmod>${(CASES.find((c) => c.slug === u) ?? GUIDES.find((g) => g.slug === u))?.updated ?? (u === '/tjanster/' || u === '/referenser/' || landingBySlug[u] ? '2026-12-13' : u.includes('kostar') ? '2026-09-29' : u === '/tillganglighet/' ? '2026-10-23' : u === '/e-handelskollen/' ? '2026-10-24' : TODAY)}</lastmod><priority>${p}</priority></url>`).join('\n')}
</urlset>
`);
console.log('Sidor genererade.');
