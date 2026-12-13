// Tjänste- och branschsidor: en sida per sökavsikt, så att Wimco kan ranka både på breda sökningar
// ("hemsida för företag", "seo-byrå") och nischade ("hemsida för fastighetsbolag").
// Regler (PRODUCT.md): inga påhittade priser, siffror, kundcitat eller resultat. Bara det Wimco gör och har gjort.
// Byggs av tools/build-pages.mjs.

const CASE = {
  hermansson: { href: '/referenser/hermansson/', name: 'Systrarna Hermansson', what: 'fastighetssajt med lokal SEO, CRO och CMS' },
  voccleaning: { href: '/referenser/voccleaning/', name: 'Voccleaning', what: 'industrisajt byggd för förfrågningar, Google och AI-sök' },
  runda: { href: '/referenser/runda/', name: 'Runda', what: 'appkoncept för serviceföretag' },
  keksab: { href: '/referenser/keksab/', name: 'KEKSAB', what: 'sajt för krafttransformatorer med teknisk och lokal SEO' },
};

const caseBox = (ids) => `<h2>Det vi har byggt</h2>
<ul>
${ids.map((id) => `<li><a href="${CASE[id].href}">${CASE[id].name}</a>: ${CASE[id].what}.</li>`).join('\n')}
</ul>`;

export const LANDINGS = [
  /* ---------------- Tjänster ---------------- */
  {
    slug: '/tjanster/hemsida-for-foretag/', group: 'tjanster', badge: 'h', line: 'H',
    title: 'Hemsida för företag: ny hemsida du kan ändra själv',
    nav: 'Hemsida för företag',
    h1: 'Hemsida för företag som ger förfrågningar.',
    description: 'Wimco bygger hemsidor för små och medelstora företag: strategi, design, text, SEO och ett redigeringsverktyg så att du kan ändra själv. Oftast klar på 3–6 veckor.',
    lead: 'En hemsida för företag ska göra en sak: få rätt besökare att höra av sig. Vi bygger den från grunden, snabb, mobilanpassad och synlig i Google, och du kan ändra allt själv.',
    service: 'Webbdesign och utveckling av hemsidor',
    body: `<h2>Vad du får</h2>
<ul>
<li><strong>Strategi och struktur.</strong> Vi börjar med vem som ska hitta sajten, vad de söker och vad de ska göra. Sidorna byggs efter det, inte efter en mall.</li>
<li><strong>Webbdesign som passar er.</strong> Unik design i er profil, byggd mobile first. Inga tunga sidbyggare.</li>
<li><strong>Text som säljer.</strong> Vi skriver eller vässar texterna så att besökaren förstår vad ni gör, för vem, och hur man kommer vidare.</li>
<li><strong>SEO från start.</strong> Titlar, metabeskrivningar, rubriker, sitemap, strukturerad data och snabba sidor, så att sajten kan ranka från dag ett.</li>
<li><strong>Redigeringsverktyg (CMS).</strong> Du ändrar texter, bilder, nyheter och sidor själv, utan att ringa en utvecklare.</li>
<li><strong>Mätning.</strong> Formulär, samtal och klick mäts, så att du ser vad sajten ger.</li>
</ul>
<h2>Så går det till</h2>
<ol>
<li><strong>Gratis samtal, 20 minuter.</strong> Vi går igenom era mål och er nuvarande sajt.</li>
<li><strong>Förslag med fast omfattning.</strong> Ni vet vad som ingår innan något startar.</li>
<li><strong>Design och bygge.</strong> Ni ser sajten under arbetet och tycker till.</li>
<li><strong>Lansering och uppföljning.</strong> Vi kontrollerar indexering, mätning och laddtid efter lansering.</li>
</ol>
<p>En ny hemsida tar oftast 3–6 veckor. Vill du veta vad det brukar kosta, läs <a href="/guider/vad-kostar-en-hemsida-2027/">Vad kostar en hemsida 2027?</a></p>
${caseBox(['hermansson', 'keksab', 'voccleaning'])}`,
    faq: [
      { q: 'Kan jag ändra på hemsidan själv?', a: 'Ja. Alla hemsidor vi bygger har ett redigeringsverktyg där du ändrar texter, bilder och sidor utan att kunna kod.' },
      { q: 'Hur lång tid tar det att få en ny hemsida?', a: 'Oftast 3–6 veckor från start till lansering, beroende på hur många sidor och funktioner som behövs.' },
      { q: 'Ingår SEO i en ny hemsida?', a: 'Grundläggande SEO ingår alltid: teknisk grund, titlar, metabeskrivningar, rubrikstruktur, sitemap och strukturerad data. Löpande SEO och innehåll kan läggas till.' },
      { q: 'Vem äger hemsidan och domänen?', a: 'Ni. Domän, innehåll och konton står i ert namn.' },
    ],
    related: ['/tjanster/gora-om-hemsida/', '/tjanster/seo/', '/tjanster/konverteringsoptimering/'],
  },
  {
    slug: '/tjanster/gora-om-hemsida/', group: 'tjanster', badge: 'h', line: 'H',
    title: 'Göra om hemsida: modernisering och redesign av befintlig sajt',
    nav: 'Göra om hemsida',
    h1: 'Göra om hemsidan, utan att tappa det som fungerar.',
    description: 'Gammal, långsam eller svår att uppdatera? Wimco moderniserar hemsidor: ny design, snabbare kod, bättre SEO och CRO, och ett CMS du kan sköta själv. Behåll era placeringar i Google.',
    lead: 'Många företag har en hemsida som en gång var bra men nu är långsam, ser gammal ut eller inte går att uppdatera. Vi moderniserar den: ny design och teknik, samma eller bättre synlighet i Google.',
    service: 'Redesign och modernisering av hemsidor',
    body: `<h2>Tecken på att det är dags</h2>
<ul>
<li>Sajten är långsam på mobilen eller ser trasig ut på telefonen.</li>
<li>Ni kan inte ändra texter eller lägga upp nyheter själva.</li>
<li>Besökare hittar sajten men hör sällan av sig.</li>
<li>Sajten syns dåligt i Google trots att ni är bra på det ni gör.</li>
<li>Den är byggd på ett tema eller en plattform som ingen längre uppdaterar.</li>
</ul>
<p>Osäker? Kör en <a href="/#analys">gratis analys med Wimco Score</a>. Den mäter prestanda, mobil, tillgänglighet, SEO, tydlighet och konvertering på en minut.</p>
<h2>Så moderniserar vi utan att tappa i Google</h2>
<ul>
<li><strong>Inventering först.</strong> Vi kartlägger vilka sidor som har trafik, länkar och placeringar innan något ändras.</li>
<li><strong>301-omdirigeringar.</strong> Varje gammal adress pekar till rätt ny sida, så att placeringar och länkar följer med.</li>
<li><strong>Ny informationsarkitektur.</strong> Tydligare menyer och vägar till det besökaren faktiskt vill göra.</li>
<li><strong>Modern, lätt kod.</strong> Snabbare laddning och bättre Core Web Vitals, som både besökare och Google märker.</li>
<li><strong>CMS ni kan använda.</strong> Ni uppdaterar själva efter lansering.</li>
</ul>
${caseBox(['hermansson'])}`,
    faq: [
      { q: 'Tappar vi placeringar i Google om vi gör om hemsidan?', a: 'Inte om flytten görs rätt. Vi behåller eller omdirigerar varje adress med 301, flyttar titlar och innehåll som rankar och kontrollerar indexeringen efter lansering.' },
      { q: 'Kan ni behålla vår domän och vårt innehåll?', a: 'Ja. Domänen behålls, och innehåll som fungerar flyttas med och förbättras.' },
      { q: 'Måste vi byta allt på en gång?', a: 'Nej. Ibland räcker det att optimera det ni har. Analysen och första samtalet visar vad som lönar sig.' },
    ],
    related: ['/tjanster/hemsida-for-foretag/', '/tjanster/konverteringsoptimering/', '/tjanster/seo/'],
  },
  {
    slug: '/tjanster/seo/', group: 'tjanster', badge: 'o', line: 'O',
    title: 'SEO-byrå: sökmotoroptimering som ger förfrågningar',
    nav: 'SEO och sökmotoroptimering',
    h1: 'SEO som ger förfrågningar, inte bara trafik.',
    description: 'Wimco gör sökmotoroptimering för företag: teknisk SEO, sökordsanalys, lokal SEO, innehåll och Google Business Profile. Vi mäter förfrågningar, inte bara placeringar.',
    lead: 'Sökmotoroptimering handlar om att synas när era kunder söker efter det ni säljer, och att sidan de landar på får dem att höra av sig. Vi gör båda.',
    service: 'Sökmotoroptimering (SEO)',
    body: `<h2>Det här ingår i vår SEO</h2>
<ul>
<li><strong>Teknisk SEO.</strong> Indexering, sitemap, robots, kanoniska adresser, omdirigeringar, laddtid och Core Web Vitals.</li>
<li><strong>Sökordsanalys.</strong> Vi tar fram de sökningar som faktiskt leder till affärer, inklusive nischade sökningar med lägre konkurrens.</li>
<li><strong>On-page-SEO.</strong> Titlar, metabeskrivningar, rubriker, internlänkar och innehåll som svarar på frågan bakom sökningen.</li>
<li><strong>Lokal SEO.</strong> Google Business Profile, lokala landningssidor och konsekventa företagsuppgifter, så att ni syns i kartan och i lokala sökningar.</li>
<li><strong>Strukturerad data.</strong> Schema.org för företag, tjänster, artiklar och vanliga frågor.</li>
<li><strong>AI-synlighet.</strong> Innehåll och struktur som ChatGPT, Perplexity och Googles AI-översikter kan läsa och citera.</li>
</ul>
<h2>Hur vi mäter</h2>
<p>Placeringar är ett medel. Vi följer upp antal förfrågningar och samtal från organisk trafik, placeringar för de viktigaste sökorden och hur många som hittar er via AI-tjänster.</p>
<p>Vill du börja själv? Läs <a href="/guider/seo-grund/">SEO-grunden</a>, eller se var din sajt står med en <a href="/#analys">gratis analys</a>.</p>
${caseBox(['voccleaning', 'keksab', 'hermansson'])}`,
    faq: [
      { q: 'Hur lång tid tar SEO?', a: 'Tekniska fel kan ge effekt inom några veckor. Att bygga placeringar på konkurrensutsatta sökord tar oftast flera månader. Nischade sökord går ofta fortare.' },
      { q: 'Vad är lokal SEO?', a: 'Att synas när någon söker efter en tjänst i en viss stad eller i närheten, till exempel i Google Maps. Det bygger på Google Business Profile, lokala sidor och konsekventa företagsuppgifter.' },
      { q: 'Kan ni garantera förstaplatsen i Google?', a: 'Nej, det kan ingen ärligt. Vi kan garantera att grunden blir rätt och att vi mäter och förbättrar det som ger förfrågningar.' },
    ],
    related: ['/tjanster/ai-synlighet/', '/tjanster/google-ads/', '/tjanster/konverteringsoptimering/'],
  },
  {
    slug: '/tjanster/google-ads/', group: 'tjanster', badge: 'o', line: 'O',
    title: 'Google Ads-hjälp för företag: annonsering som mäts i förfrågningar',
    nav: 'Google Ads och annonsering',
    h1: 'Google Ads som mäts i förfrågningar.',
    description: 'Wimco sätter upp och sköter Google Ads och Meta-annonser för företag: sökord, annonser, landningssidor och konverteringsspårning, så att du ser vad varje förfrågan kostar.',
    lead: 'Annonsering i Google ger synlighet direkt, men bara om varje krona kan kopplas till en förfrågan. Vi sätter upp kontot, landningssidorna och mätningen så att budgeten går dit den gör mest nytta.',
    service: 'Google Ads och betald annonsering',
    body: `<h2>Det här gör vi</h2>
<ul>
<li><strong>Konverteringsspårning först.</strong> Formulär, samtal och andra mål mäts i Google Ads och Google Analytics 4, med samtyckesläge enligt GDPR. Utan det optimerar Google mot fel sak.</li>
<li><strong>Sökordsstrategi.</strong> Sökord med köpavsikt, negativa sökord och matchningstyper som håller borta dyra klick som inte leder någonstans.</li>
<li><strong>Annonser och tillägg.</strong> Responsiva sökannonser, webbplatslänkar, samtals- och platstillägg.</li>
<li><strong>Landningssidor.</strong> En sida per erbjudande, byggd för att konvertera, i stället för att skicka allt till startsidan.</li>
<li><strong>Meta-annonser.</strong> Facebook och Instagram när målgruppen finns där, med samma mätning.</li>
<li><strong>Uppföljning varje månad.</strong> Kostnad per förfrågan, vad som fungerar och vad vi ändrar.</li>
</ul>
<h2>Vanliga fel vi ser</h2>
<ul>
<li>Konverteringar som inte mäts, eller som mäter sidvisningar i stället för förfrågningar.</li>
<li>Performance Max utan konverteringsdata, där budgeten går till billiga klick av låg kvalitet.</li>
<li>Annonser som pekar till en startsida utan tydlig väg vidare.</li>
</ul>`,
    faq: [
      { q: 'Hur mycket ska man lägga på Google Ads?', a: 'Det beror på bransch och klickpriser. Vi räknar baklänges från vad en kund är värd och vad en förfrågan får kosta, och börjar hellre smalt och mätbart.' },
      { q: 'Vad är konverteringsspårning?', a: 'Att mäta när en annonsbesökare gör något värdefullt, till exempel skickar ett formulär eller ringer. Det är grunden för att Google ska kunna optimera annonserna.' },
      { q: 'Sköter ni också Facebook- och Instagram-annonser?', a: 'Ja, med samma upplägg: tydligt mål, rätt landningssida och mätning av förfrågningar.' },
    ],
    related: ['/tjanster/konverteringsoptimering/', '/tjanster/seo/', '/tjanster/hemsida-for-foretag/'],
  },
  {
    slug: '/tjanster/konverteringsoptimering/', group: 'tjanster', badge: 'o', line: 'O',
    title: 'Konverteringsoptimering (CRO): fler förfrågningar från samma trafik',
    nav: 'Konverteringsoptimering (CRO)',
    h1: 'Fler förfrågningar från besökarna ni redan har.',
    description: 'Konverteringsoptimering (CRO) från Wimco: tydligare budskap, kortare formulär, snabbare sidor och mätning av varje förfrågan. Fler kunder utan mer annonsbudget.',
    lead: 'Det är ofta billigare att få fler av dagens besökare att höra av sig än att köpa mer trafik. Konverteringsoptimering handlar om att ta bort det som får folk att lämna.',
    service: 'Konverteringsoptimering (CRO)',
    body: `<h2>Var förfrågningarna försvinner</h2>
<ul>
<li><strong>Otydligt budskap ovanför vecket.</strong> Besökaren förstår inte på fem sekunder vad ni gör och för vem.</li>
<li><strong>Ingen tydlig nästa handling.</strong> Knappar som säger "Läs mer" i stället för "Begär offert" eller "Boka samtal".</li>
<li><strong>Långa formulär.</strong> Varje extra fält kostar förfrågningar.</li>
<li><strong>Långsam mobilsajt.</strong> Lång laddtid på mobilnät gör att besökare lämnar innan sidan visats.</li>
<li><strong>Förtroende saknas där beslutet tas.</strong> Referenser, arbetssätt och kontaktuppgifter ligger långt från knappen.</li>
</ul>
<h2>Så arbetar vi</h2>
<ol>
<li><strong>Mät.</strong> Analys med Wimco Score, Google Analytics 4 och, när det behövs, värmekartor och sessionsinspelningar.</li>
<li><strong>Prioritera.</strong> De förbättringar som påverkar flest besökare först.</li>
<li><strong>Åtgärda.</strong> Budskap, CTA:er, formulär, laddtid och sidstruktur.</li>
<li><strong>Följ upp.</strong> Konverteringsgrad och antal förfrågningar före och efter, och A/B-tester där trafiken räcker.</li>
</ol>
<p>Läs mer i guiden <a href="/guider/konvertering/">Konvertering för företagssajter</a>.</p>
${caseBox(['hermansson', 'voccleaning'])}`,
    faq: [
      { q: 'Vad är CRO?', a: 'Conversion Rate Optimization, konverteringsoptimering: att öka andelen besökare som gör det ni vill, till exempel skickar en förfrågan eller ringer.' },
      { q: 'Behöver vi mycket trafik för CRO?', a: 'Nej. A/B-tester kräver trafik, men de vanligaste felen (otydligt budskap, krångliga formulär, långsam mobil) går att rätta direkt.' },
    ],
    related: ['/tjanster/google-ads/', '/tjanster/gora-om-hemsida/', '/tjanster/seo/'],
  },
  {
    slug: '/tjanster/ai-synlighet/', group: 'tjanster', badge: 'o', line: 'O',
    title: 'AI-synlighet: synas i ChatGPT, Perplexity och Googles AI-översikter',
    nav: 'AI-synlighet (ChatGPT och AI-sök)',
    h1: 'Synas när kunderna frågar ChatGPT.',
    description: 'Allt fler frågar ChatGPT, Perplexity och Googles AI-översikter innan de googlar. Wimco optimerar er sajt för AI-sök (GEO): raka svar, strukturerad data och llms.txt.',
    lead: 'AI-tjänster svarar med några få företag, inte tio blå länkar. Att bli ett av dem kräver att sajten säger tydligt vem ni är, vad ni gör och för vem, i en form som en språkmodell kan läsa och citera.',
    service: 'AI-synlighet och generativ sökoptimering (GEO)',
    body: `<h2>Det här gör vi</h2>
<ul>
<li><strong>Raka svar i texten.</strong> Vad företaget gör, var och för vem står i klartext tidigt på sidan.</li>
<li><strong>Frågor och svar.</strong> De frågor kunder faktiskt ställer, besvarade i en form som är lätt att citera.</li>
<li><strong>Strukturerad data.</strong> Schema.org som gör det otvetydigt vilket företag och vilka tjänster det handlar om.</li>
<li><strong>Läsbar utan JavaScript.</strong> AI-läsare och sökrobotar ska se samma innehåll som en besökare.</li>
<li><strong>llms.txt.</strong> En sammanfattning av sajten för språkmodeller.</li>
<li><strong>Omnämnanden.</strong> Konsekventa företagsuppgifter i kataloger och på andra sajter som AI-tjänsterna litar på.</li>
</ul>
<p>Mer bakgrund i guiden <a href="/guider/ai-synlighet-2027/">AI-synlighet 2027</a>.</p>
${caseBox(['voccleaning'])}`,
    faq: [
      { q: 'Vad är GEO?', a: 'Generative Engine Optimization: att optimera innehåll så att AI-tjänster som ChatGPT, Perplexity och Googles AI-översikter förstår, väljer och citerar det.' },
      { q: 'Ersätter AI-synlighet vanlig SEO?', a: 'Nej, det bygger på den. AI-tjänster hämtar ofta från samma sidor som rankar bra i Google, så teknisk SEO och tydligt innehåll är grunden för båda.' },
    ],
    related: ['/tjanster/seo/', '/tjanster/hemsida-for-foretag/'],
  },
  {
    slug: '/tjanster/webbutveckling/', group: 'tjanster', badge: 'w', line: 'W',
    title: 'Webbutveckling: kundportaler, webbappar och integrationer',
    nav: 'Webbutveckling och webbappar',
    h1: 'Webbutveckling för det en mall inte klarar.',
    description: 'Wimco bygger webbapplikationer, kundportaler, interna verktyg och integrationer via API, kopplade till systemen ni redan har. Från prototyp till drift.',
    lead: 'När en färdig plattform inte räcker bygger vi det som behövs: en kundportal, ett internt verktyg, en bokning eller en koppling mellan systemen ni redan använder.',
    service: 'Webbutveckling och webbapplikationer',
    body: `<h2>Exempel på vad vi bygger</h2>
<ul>
<li><strong>Kundportaler</strong> där kunder loggar in, ser status, laddar upp och hämtar dokument.</li>
<li><strong>Interna verktyg</strong> som ersätter kalkylark och mejlkedjor.</li>
<li><strong>Integrationer och API:er</strong> mellan hemsida, CRM, affärssystem och e-post.</li>
<li><strong>Webbappar (PWA)</strong> som installeras på hemskärmen och fungerar offline.</li>
<li><strong>Kalkylatorer, offertverktyg och bokningar</strong> på hemsidan.</li>
</ul>
<h2>Så arbetar vi</h2>
<p>Vi börjar med en klickbar prototyp, så att ni ser och känner hur det fungerar innan något byggs på riktigt. Sedan bygger vi i korta steg med modern, säker kod, serverlösa funktioner där det passar och tydlig dokumentation.</p>
${caseBox(['runda'])}`,
    faq: [
      { q: 'Vad kostar en webbapp?', a: 'Det beror helt på omfattning. Vi börjar med ett gratis samtal och en prototyp, så att ni vet vad ni får innan ni bestämmer er.' },
      { q: 'Kan ni koppla ihop våra befintliga system?', a: 'Ja, om systemen har ett API eller går att exportera från. Det är ofta där den största tidsvinsten finns.' },
    ],
    related: ['/tjanster/automation/', '/tjanster/hemsida-for-foretag/'],
  },
  {
    slug: '/tjanster/automation/', group: 'tjanster', badge: 'a', line: 'A',
    title: 'AI och automation för företag: mindre handpåläggning',
    nav: 'AI och automation',
    h1: 'Automation som gör jobbet medan ni gör ert.',
    description: 'Wimco automatiserar manuellt arbete i småföretag: leadhantering, offerter, rapporter, fakturaunderlag och AI-assistenter, kopplat till verktygen ni redan har.',
    lead: 'Mycket av det som görs för hand efter arbetsdagen kan ske automatiskt: en förfrågan som hamnar i CRM:et, en rapport som skickas när jobbet är klart, ett svar som skrivs av en AI-assistent och granskas av er.',
    service: 'AI och processautomation',
    body: `<h2>Vanliga automationer</h2>
<ul>
<li><strong>Leadhantering.</strong> Förfrågningar från hemsidan sorteras, besvaras och läggs in i CRM eller kalkylark direkt.</li>
<li><strong>Offerter och avtal.</strong> Underlag fylls i automatiskt och skickas för signering.</li>
<li><strong>Rapporter.</strong> Veckans siffror samlas och mejlas utan att någon behöver klistra.</li>
<li><strong>Fakturaunderlag.</strong> Skapas när ett jobb är klart och kunden signerat.</li>
<li><strong>AI-assistenter.</strong> Utkast till svar, sammanfattningar och klassificering, med en människa som godkänner.</li>
</ul>
<p>Läs mer i guiden <a href="/guider/automatisera-leads/">Automatisera leads</a>.</p>
${caseBox(['runda'])}`,
    faq: [
      { q: 'Vilka verktyg jobbar ni med?', a: 'Vi kopplar ihop det ni redan använder, till exempel e-post, kalkylark, CRM och affärssystem, via API:er och automationsplattformar.' },
      { q: 'Hur snabbt kan en automation vara på plats?', a: 'Enklare flöden tar ofta några dagar.' },
    ],
    related: ['/tjanster/webbutveckling/', '/tjanster/hemsida-for-foretag/'],
  },

  /* ---------------- Branscher ---------------- */
  {
    slug: '/branscher/fastighetsbolag/', group: 'branscher', badge: 'h', line: 'H',
    title: 'Hemsida för fastighetsbolag och hyresvärdar',
    nav: 'Fastighetsbolag och hyresvärdar',
    h1: 'Hemsida för fastighetsbolag och hyresvärdar.',
    description: 'Wimco bygger hemsidor för fastighetsbolag: lediga lägenheter, intresseanmälan, felanmälan, jour och anslagstavla, med lokal SEO och ett CMS ni sköter själva.',
    lead: 'En fastighetssajt har två målgrupper med helt olika ärenden: bostadssökande och hyresgäster. Vi bygger sajter där båda hittar rätt direkt, och där förvaltningen själv uppdaterar lediga objekt.',
    service: 'Hemsidor för fastighetsbolag',
    body: `<h2>Det en fastighetssajt behöver</h2>
<ul>
<li><strong>Lediga lägenheter och lokaler</strong> som ni lägger upp och tar bort själva.</li>
<li><strong>Intresseanmälan</strong> för bostad, förråd och parkering, med så få fält som möjligt.</li>
<li><strong>Felanmälan och jour</strong> tydligt för hyresgäster, med journummer per ort.</li>
<li><strong>Fastighetssidor</strong> med bilder, område och vad som ingår.</li>
<li><strong>Anslagstavla och frågor och svar</strong> som minskar samtal och mejl.</li>
<li><strong>Länk till hyresgästportal</strong>, till exempel Mitt Hem.</li>
<li><strong>Lokal SEO</strong> för sökningar som "hyreslägenhet" plus orten.</li>
</ul>
<h2>Referens</h2>
<p>Vi moderniserade <a href="/referenser/hermansson/">Systrarna Hermanssons</a> sajt för hyresbostäder i Örebro och Västerås: två tydliga flöden för sökande och hyresgäster, lokal SEO, CRO och ett CMS där allt är redigerbart.</p>`,
    faq: [
      { q: 'Kan vi själva lägga upp lediga lägenheter?', a: 'Ja. Lediga objekt, fastigheter, nyheter och texter redigeras i publiceringsverktyget utan kodkunskap.' },
      { q: 'Kan sajten kopplas till vårt hyresgästsystem?', a: 'Ja, med länkar till befintlig portal, och med integration om systemet har ett API.' },
    ],
    related: ['/tjanster/hemsida-for-foretag/', '/tjanster/seo/', '/referenser/hermansson/'],
  },
  {
    slug: '/branscher/industri/', group: 'branscher', badge: 'h', line: 'H',
    title: 'Hemsida för industriföretag och B2B-tjänster',
    nav: 'Industri och B2B',
    h1: 'Hemsida för industriföretag och tekniska B2B-tjänster.',
    description: 'Wimco bygger hemsidor för industri- och B2B-företag: tekniskt innehåll som inköpare förstår, SEO på branschtermer, AI-synlighet och förfrågningsformulär som fungerar.',
    lead: 'Driftchefer, miljöansvariga och inköpare vill förstå tre saker snabbt: löser ni mitt problem, har ni gjort det förut och hur kommer jag vidare. Vi bygger sajter som svarar på det.',
    service: 'Hemsidor för industri och B2B',
    body: `<h2>Det vi fokuserar på</h2>
<ul>
<li><strong>Problem och lösning överst.</strong> Teknisk tydlighet i stället för allmänna bilder.</li>
<li><strong>SEO på branschens termer.</strong> Sidor byggda kring de tekniska sökord inköpare faktiskt använder.</li>
<li><strong>AI-synlighet.</strong> Allt fler inköpare frågar ChatGPT eller Copilot först.</li>
<li><strong>Förfrågningar som går att agera på.</strong> Korta formulär med de fält ni behöver för att svara.</li>
<li><strong>Snabb även ute i en anläggning.</strong> Lätta sidor som laddar på mobilnät.</li>
</ul>
<h2>Referens</h2>
<p><a href="/referenser/keksab/">KEKSAB</a> monterar, provar och reparerar högspänningstransformatorer i Sverige, Danmark och Norge. Vi byggde en sajt med teknisk SEO på branschens termer, lokal SEO och ett formulär som ger rätt underlag.</p>
<p><a href="/referenser/voccleaning/">Voccleaning</a> renar VOC och lukt ur processluft. Vi byggde en sajt för förfrågningar, Google och AI-sök.</p>`,
    faq: [
      { q: 'Kan ni skriva tekniskt innehåll?', a: 'Ja, tillsammans med er. Ni står för sakkunskapen, vi för struktur, sökord och att det blir begripligt för inköpare.' },
    ],
    related: ['/tjanster/seo/', '/tjanster/ai-synlighet/', '/referenser/keksab/', '/referenser/voccleaning/'],
  },
  {
    slug: '/branscher/hantverkare-och-serviceforetag/', group: 'branscher', badge: 'h', line: 'H',
    title: 'Hemsida för hantverkare, städfirmor och serviceföretag',
    nav: 'Hantverkare och serviceföretag',
    h1: 'Hemsida för hantverkare och serviceföretag.',
    description: 'Wimco bygger hemsidor för hantverkare, byggfirmor, städfirmor och andra serviceföretag: lokal SEO, offertformulär, RUT/ROT-information och automation av jobb och rapporter.',
    lead: 'Kunderna till ett serviceföretag söker lokalt och bestämmer sig snabbt. Sajten måste synas i närområdet, visa vad ni gör och göra det enkelt att be om offert eller ringa.',
    service: 'Hemsidor för hantverkare och serviceföretag',
    body: `<h2>Det som brukar ge flest jobb</h2>
<ul>
<li><strong>Lokal SEO och Google Business Profile.</strong> Synas i kartan och för "tjänst + ort".</li>
<li><strong>En sida per tjänst.</strong> Badrumsrenovering, takbyte, flyttstäd: varje tjänst får en egen sida som kan ranka.</li>
<li><strong>Offertformulär och klick-för-att-ringa</strong> synliga på mobilen.</li>
<li><strong>Tydlig information om RUT- och ROT-avdrag</strong> där det gäller.</li>
<li><strong>Bilder på riktiga jobb</strong> och omdömen från riktiga kunder.</li>
</ul>
<h2>Automation för vardagen</h2>
<p>Vi bygger också flöden som sparar tid efter jobbet: checklistor, kundens signatur på plats och rapporter som skickas automatiskt. Se konceptet <a href="/referenser/runda/">Runda</a>.</p>`,
    faq: [
      { q: 'Hur syns vi i Google Maps?', a: 'Genom en komplett och verifierad Google Business Profile, rätt kategorier, bilder, omdömen och konsekventa uppgifter på hemsidan.' },
    ],
    related: ['/tjanster/seo/', '/tjanster/automation/', '/tjanster/google-ads/'],
  },
];

export const LANDING_GROUPS = {
  tjanster: { title: 'Tjänster', h1: 'Tjänster', lead: 'Allt Wimco gör, från ny hemsida till SEO, annonsering och automation. Vi jobbar med företag i hela Sverige från Stockholm.' },
  branscher: { title: 'Branscher', h1: 'Branscher', lead: 'Hemsidor och digitala lösningar anpassade efter hur kunderna i er bransch söker och bestämmer sig.' },
};
