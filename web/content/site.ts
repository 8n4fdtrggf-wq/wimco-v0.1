import type {
  BuildContent,
  CampaignContent,
  ConsentContent,
  ContactContent,
  FaqContent,
  FooterContent,
  HeroContent,
  KollenTeaserContent,
  MetaContent,
  NavContent,
  ProcessContent,
  Station,
  StationsContent,
  WorkContent,
} from './types';

/** All copy for wimco.se. Edit here; components only render it. */

export const meta: MetaContent = {
  siteUrl: 'https://wimco.se',
  siteName: 'Wimco',
  locale: 'sv_SE',
  title: 'Digitalbyrå i Stockholm: hemsidor, SEO och automation | Wimco',
  description:
    'Wimco är en digitalbyrå i Stockholm. Vi bygger hemsidor du kan ändra själv, sköter SEO och annonsering och automatiserar det som tar tid. Testa din sajt gratis med Wimco Score.',
  ogTitle: 'Wimco Score: se vad som håller din sajt tillbaka',
  ogDescription: 'Digitalbyrå i Stockholm. Gratis analys på en minut, sen bygger vi det som löser det: hemsidor, SEO, annonsering och automation.',
  ogImage: '/assets/og-wimco-2.png',
  /** Wimco's own profiles elsewhere, for structured data (schema.org sameAs). */
  sameAs: ['https://www.instagram.com/wimco.se/', 'https://www.facebook.com/profile.php?id=61596548905641'],
  themeColor: '#F4F6F4',
};

export const nav: NavContent = {
  skip: 'Hoppa till innehållet',
  homeLabel: 'Wimco, till toppen',
  homePageLabel: 'Wimco, till startsidan',
  label: 'Huvudmeny',
  links: [
    { id: 'top', label: 'Wimco Score', href: '#analys' },
    { id: 'tjanster', label: 'Tjänster', href: '#tjanster' },
    { id: 'referenser', label: 'Senaste projekt', href: '#referenser', page: 'referenser' },
    { id: 'om-wimco', label: 'Om oss', href: '#om-wimco' },
    { label: 'Guider', href: '/guider/' },
    { id: 'faq', label: 'Frågor', href: '#faq' },
  ],
  cta: { label: 'Kontakta oss', href: '#projekt' },
  menu: { open: 'Meny', close: 'Stäng' },
  dock: {
    label: 'Wimco Score just nu: {score} av 100, för exempelföretaget. Gå till analysen.',
    example: 'Exempel',
    handover: 'Din sajt?',
    handoverLabel: 'Analysera din egen sajt',
  },
};

/**
 * The six Wimco Score categories. Name, weight and source are the real ones (see /wimco-score/).
 * before/after, finding and fix describe a made-up company ("Ekdahls Bygg") and are labelled
 * as an example wherever they are shown.
 */
export const stations: Station[] = [
  {
    name: 'Prestanda',
    weight: 20,
    source: 'Uppmätt',
    measures: 'Hur snabbt sidan laddar och blir användbar på mobil.',
    before: 38,
    after: 94,
    finding: 'Startbilden väger 4,2 MB och laddas före allt annat.',
    fix: 'Komprimerad till 180 kB och laddas först när den syns.',
    service: 'optimering',
  },
  {
    name: 'Mobil',
    weight: 15,
    source: 'Regelkontroll',
    measures: 'Skärmanpassning, zoom och klickytor som går att träffa med tummen.',
    before: 52,
    after: 96,
    finding: 'Menyknappar på 28 px. Svåra att träffa med tummen.',
    fix: 'Klickytor på 44 px och en meny som får plats.',
    service: 'hemsidor',
  },
  {
    name: 'Tillgänglighet',
    weight: 15,
    source: 'Uppmätt',
    measures: 'Kontrast, alt-texter och struktur som fungerar med skärmläsare.',
    before: 61,
    after: 98,
    finding: 'Grå text på grå botten. Kontrast 2,1:1.',
    fix: 'Kontrast 7:1. Läsbar även i solljus.',
    service: 'optimering',
  },
  {
    name: 'SEO och teknik',
    weight: 20,
    source: 'Uppmätt och regelkontroll',
    measures: 'Titel, metadata, rubriker och länkar som sökmotorer kan läsa.',
    before: 55,
    after: 92,
    finding: 'Sidtiteln är bara ”Hem”. Ingen huvudrubrik.',
    fix: 'En titel som säger vad och var, och en riktig H1.',
    service: 'optimering',
  },
  {
    name: 'Visuell tydlighet',
    weight: 15,
    source: 'Bedömning',
    measures: 'Om besökaren förstår erbjudandet inom några sekunder.',
    before: 40,
    after: 88,
    finding: '”Välkommen till vår hemsida!” säger ingenting.',
    fix: 'Erbjudandet på första raden: badrum klara på tre veckor.',
    service: 'hemsidor',
  },
  {
    name: 'Konvertering',
    weight: 15,
    source: 'Bedömning',
    measures: 'Hur lätt det är att ta nästa steg och höra av sig.',
    before: 30,
    after: 90,
    finding: 'Kontaktuppgifterna finns bara i sidfoten.',
    fix: 'Offertknapp överst. Kunden får svar automatiskt direkt.',
    service: 'automation',
  },
];

/**
 * Vinterkampanjen. Ändra texten här och kör `npm run build:home`.
 * Etiketten försvinner av sig själv efter `until`, men ta gärna bort den vid nästa bygge.
 */
export const campaign: CampaignContent = {
  label: 'Vinterkampanj',
  text: 'Ny hemsida där grundläggande SEO och AI-synlighet ingår. Gäller beställningar till och med 31 januari.',
  short: 'Ny hemsida, SEO och AI\u2011synlighet ingår, till 31 jan',
  link: { label: 'Boka ett samtal', href: '#projekt' },
  until: '2027-01-31',
};

export const hero: HeroContent = {
  title: 'Se vad som håller din sajt tillbaka.',
  lede: 'Vi är en digitalbyrå i Stockholm som bygger hemsidor, webbverktyg och automationer. Börja med en gratis analys av din sajt: den tar en minut.',
  secondary: { text: 'Vet du redan vad du behöver?', link: { label: 'Berätta om ditt projekt', href: '#projekt' } },
  proof: ['Uppmätt med Google Lighthouse', 'Ingen registrering', 'Hemsidor du kan ändra själv'],
  example: {
    host: 'ekdahls-bygg.exempel',
    tag: 'Exempel · påhittat företag',
    ringLabel: 'Wimco Score för exempelföretaget Ekdahls Bygg: {score} av 100.',
    caption: 'av 100',
    log: [
      'Lighthouse, mobil',
      'Skärm, zoom och klickytor',
      'Kontrast och struktur',
      'Titel, rubriker och länkar',
      'Budskap ovanför vecket',
      'Kontaktvägar',
    ],
    running: 'Analyserar {host}',
    done: 'Klar · 6 av 6 kontroller',
    chips: ['LCP 4,8 s', 'Kontrast 2,1:1', 'Titel: ”Hem”'],
    siteHeadline: 'Välkommen till vår hemsida!',
  },
};

export const stationsSection: StationsContent = {
  title: 'Sex saker avgör om besökaren stannar.',
  lede: 'Wimco Score väger ihop dem till ett betyg mellan 0 och 100. Varje siffra visar var den kommer ifrån.',
  sourcesNote: 'Uppmätt betyder Google Lighthouse. Regelkontroll betyder att sidans kod granskas mot fasta regler. Bedömning görs enligt fasta kriterier.',
  link: { label: 'Så räknas poängen', href: '/wimco-score/' },
};

export const build: BuildContent = {
  title: 'Det här gör vi.',
  lede: 'Wimco är en digitalbyrå i Stockholm. Samma byrå som hittar felen bygger lösningen och ser till att den syns. Du pratar direkt med den som gör jobbet.',
  head: { name: 'Tjänst', what: 'Vad det är', time: 'Tid' },
  items: [
    {
      service: 'hemsidor',
      name: 'Hemsidor',
      href: '/tjanster/hemsida-for-foretag/',
      what: 'Strategi, design och text som får rätt besökare att höra av sig. Med ett redigeringsverktyg så att du kan ändra själv.',
      examples: ['Ny sajt', 'Omdesign', 'Redigeringsverktyg ingår'],
      time: 'Oftast 3–6 veckor',
    },
    {
      service: 'webbutveckling',
      name: 'Webbutveckling',
      href: '/tjanster/webbutveckling/',
      what: 'Det ett färdigt tema inte klarar, kopplat till systemen du redan har.',
      examples: ['Kundportaler', 'Interna verktyg', 'Integrationer och API:er'],
      time: 'Efter omfattning',
    },
    {
      service: 'automation',
      name: 'AI och automation',
      href: '/tjanster/automation/',
      what: 'System som pratar med varandra, så att jobbet blir gjort medan du gör ditt.',
      examples: ['Leadhantering', 'Rapporter', 'AI-assistenter'],
      time: 'Ofta några dagar',
    },
    {
      service: 'optimering',
      name: 'Optimering',
      href: '/tjanster/konverteringsoptimering/',
      what: 'Vässa det du redan har. Laddtid, tydlighet och kontaktvägar avgör om besökaren stannar.',
      examples: ['Core Web Vitals', 'Konvertering', 'Tillgänglighet'],
      time: 'Ofta en vecka',
    },
    {
      service: 'optimering',
      name: 'SEO',
      href: '/tjanster/seo/',
      what: 'Syns när kunderna söker. Vi rättar tekniken, väljer sökorden som ger förfrågningar och skriver sidorna som svarar på dem.',
      examples: ['Sökordsanalys', 'Teknisk SEO', 'Lokal synlighet'],
      time: 'Löpande',
    },
    {
      service: 'optimering',
      name: 'Betald marknadsföring',
      href: '/tjanster/google-ads/',
      what: 'Annonser som når rätt personer i Google och sociala medier. Vi mäter vad varje förfrågan kostar, så att budgeten går dit den gör mest nytta.',
      examples: ['Google Ads', 'Meta-annonser', 'Mätning och rapport'],
      time: 'Månadsvis',
    },
    {
      service: 'hemsidor',
      name: 'Visuell identitet',
      what: 'Ett tydligt visuellt uttryck som gör företaget lättare att känna igen och välja – från logotyp till webb och material.',
      examples: ['Logotyp och färgpalett', 'Typografi och grafiskt uttryck', 'Material för webb och sociala medier'],
      time: 'Efter omfattning',
    },
  ],
  cta: { label: 'Berätta om ditt projekt', href: '#projekt' },
  all: { label: 'Alla tjänster och branscher', href: '/tjanster/' },
};

/**
 * Referenser. To add one: put a desktop screenshot (about 1568×934, webp) in public/assets/img/referenser/,
 * add an object to `items` with the client's latest turnover in `revenue` (allabolag.se), write the case
 * page in tools/build-pages.mjs (CASES), and run `npm run build:home`. The site ranks the cases by
 * turnover: the largest clients first, and the start page shows the top `homeCount`.
 */
export const work: WorkContent = {
  title: 'Senaste projekt',
  lede: 'Här är ett av våra senaste projekt. Fler kommer löpande.',
  listLabel: 'Senaste projekt',
  didLabel: 'Vi gjorde',
  visit: 'Besök sajten',
  readCase: 'Läs caset',
  screenLabel: 'Skärmbild av {name}',
  orbitLabel: 'Det vi byggde åt {name}',
  next: {
    title: 'Nästa kan vara er.',
    body: 'Första samtalet är gratis och tar 20 minuter.',
    cta: { label: 'Berätta om ditt projekt', href: '#projekt' },
  },
  homeCount: 1,
  all: { label: 'Se alla {count} referenser', href: '/referenser/' },
  page: {
    title: 'Alla referenser.',
    lede: 'Hemsidor, SEO, konvertering och appar som vi har byggt åt svenska företag. Klicka in på ett case för att se exakt vad vi gjorde.',
    metaTitle: 'Referenser: hemsidor, SEO och CRO vi har byggt | Wimco',
    metaDescription: 'Se Wimcos referenser: moderniserade hemsidor, teknisk och lokal SEO, konverteringsoptimering och appar åt fastighetsbolag, industri och serviceföretag.',
  },
  // Ordningen här spelar ingen roll: sajten sorterar efter revenue (störst omsättning först).
  items: [
    {
      id: 'hermansson',
      name: 'Systrarna Hermansson',
      about: 'Fastighetsförvaltning i Örebro och Västerås',
      host: 'hermanssonfast.se',
      href: 'https://hermanssonfast.se/',
      caseHref: '/referenser/hermansson/',
      revenue: { tkr: 33240, year: 2025 },
      did: ['Modernisering', 'Lokal SEO', 'CRO', 'CMS', 'Mobile first'],
      summary: 'Moderniserad sajt med två tydliga flöden, för bostadssökande och för hyresgäster. Lokal SEO för Örebro och Västerås, och ett CMS där förvaltningen ändrar allt själv.',
      image: { src: '/assets/img/referenser/hermansson-hero.webp', width: 1568, height: 934 },
      orbit: [
        { kind: 'checklist', title: 'Uppdraget', items: ['Modernisering', 'Informationsarkitektur', 'Lokal SEO', 'CRO', 'CMS'] },
        {
          kind: 'search',
          title: 'Lokal SEO',
          query: 'hyreslägenhet örebro',
          resultTitle: 'Hyreslägenheter i Örebro och Västerås',
          resultUrl: 'hermanssonfast.se',
          resultText: 'Lediga hyreslägenheter, intresseanmälan och felanmälan i Örebro och Västerås.',
        },
        { kind: 'tabs', title: 'Två besöksflöden', tabs: [{ label: 'Sök bostad', text: 'Lediga lägenheter, förråd och intresseanmälan.' }, { label: 'Bor hos oss', text: 'Felanmälan, jour, frågor och svar och Mitt Hem.' }] },
        { kind: 'form', title: 'Intresseanmälan', fields: ['Namn', 'E-post', 'Önskat område'], submit: 'Skicka', toast: 'Tack! Du står nu i kön.' },
        { kind: 'switches', title: 'Teknisk SEO', items: ['Semantisk HTML', 'Metadata', 'Open Graph'] },
        { kind: 'device', title: 'Mobile first', options: ['Dator', 'Mobil'] },
        { kind: 'checklist', title: 'Redigerbart i CMS', items: ['Lediga objekt', 'Fastigheter', 'Anslagstavla', 'Alla texter'] },
        { kind: 'load', title: 'Snabb och lätt', label: 'Startsidan på mobilnät', done: 'Klar' },
      ],
    },
    {
      id: 'keksab',
      name: 'KEKSAB',
      about: 'Högspänningstransformatorer i Sverige, Danmark och Norge',
      host: 'keksab.se',
      // Lägg till href: 'https://keksab.se/' när den nya sajten är lanserad, så visas länken "Besök sajten".
      caseHref: '/referenser/keksab/',
      revenue: { tkr: 1565, year: 2025 },
      summary: 'Ny sajt för specialister på krafttransformatorer: teknisk SEO på montage, provning och SFRA, lokal SEO från Skåne till Norden och ett förfrågningsformulär som ger rätt underlag direkt.',
      did: ['Ny sajt', 'Teknisk SEO', 'Lokal SEO', 'CRO', 'Strukturerad data'],
      image: { src: '/assets/img/referenser/keksab-hero.webp', width: 1568, height: 934 },
    },
    {
      id: 'voccleaning',
      name: 'Voccleaning Sweden AB',
      about: 'VOC- och luktrening för industrin',
      host: 'voccleaning.se',
      // Lägg till href: 'https://voccleaning.se/' när sajten är lanserad, så visas länken "Besök sajten".
      caseHref: '/referenser/voccleaning/',
      revenue: { tkr: 3242, year: 2025 },
      did: ['Design', 'Utveckling', 'CRO', 'SEO', 'AI-synlighet'],
      summary: 'Ny sajt som förklarar VOC- och luktrening på några sekunder, rankar på industrins tekniska sökord och går att läsa för ChatGPT och Googles AI-översikter.',
      image: { src: '/assets/img/referenser/voccleaning-hero.webp', width: 1568, height: 934 },
      orbit: [
        { kind: 'checklist', title: 'Uppdraget', items: ['Design', 'Utveckling', 'CRO', 'SEO', 'AI-synlighet'] },
        {
          kind: 'search',
          title: 'Google',
          query: 'vocrening industri',
          resultTitle: 'VOC- och luktrening för industrin',
          resultUrl: 'voccleaning.se',
          resultText: 'Vi renar VOC och lukt ur processluft åt industrin.',
        },
        { kind: 'switches', title: 'Teknisk SEO', items: ['Strukturerad data', 'Sitemap', 'llms.txt'] },
        { kind: 'device', title: 'Byggd för mobil', options: ['Dator', 'Mobil'] },
        {
          kind: 'ai',
          title: 'AI-synlighet',
          question: 'Vem renar VOC åt industrin?',
          answer: 'Voccleaning Sweden AB renar VOC och lukt ur processluft.',
          source: 'voccleaning.se',
        },
        { kind: 'form', title: 'Kort formulär', fields: ['Namn', 'E-post', 'Ert problem'], submit: 'Skicka', toast: 'Tack! Vi hör av oss.' },
        {
          kind: 'tabs',
          title: 'Varje sida',
          tabs: [
            { label: 'Problem', text: 'Problemet och lösningen står överst.' },
            { label: 'Bevis', text: 'Branscher och arbetssätt vid knapparna.' },
            { label: 'Nästa steg', text: 'Samma enkla väg vidare: kontakta oss.' },
          ],
        },
        { kind: 'load', title: 'Snabb och lätt', label: 'Startsidan på mobilnät', done: 'Klar' },
      ],
    },
    {
      // Ett eget koncept, inte en kund: det står i `about` och på casesidan.
      id: 'runda',
      name: 'Runda',
      about: 'Koncept: app för serviceföretag',
      host: 'Runda',
      frame: 'phone',
      caseHref: '/referenser/runda/',
      did: ['UX', 'UI-design', 'Prototyp', 'Automation'],
      summary: 'Appkoncept som ersätter papperslistor: dagens jobb, checklistor, kundens signatur på plats och rapporter och fakturaunderlag som skickas automatiskt.',
      image: { src: '/assets/img/referenser/runda-phone.webp', width: 780, height: 1688 },
      orbit: [
        { kind: 'push', title: 'Notiser', app: 'Runda', items: ['Nytt jobb 13:00: Kontorshuset Norr', 'Lars Berg har signerat', 'Rapporten är skickad'] },
        { kind: 'checklist', title: 'Bergs Bageri', items: ['Golv i butiken', 'Disk och montrar', 'Bakrum och ugnar', 'Toaletter', 'Sopor ut'] },
        { kind: 'signature', title: 'Kundens signatur', name: 'Lars Berg', done: 'Rapport skickad' },
        { kind: 'switches', title: 'Appen', items: ['Offline-läge', 'Push-notiser', 'Face ID'] },
        { kind: 'form', title: 'Nytt jobb', fields: ['Kund', 'Adress', 'Tid'], submit: 'Skicka', toast: 'Skickat till Elins telefon' },
        {
          kind: 'tabs',
          title: 'Flikarna',
          tabs: [
            { label: 'Idag', text: 'Dagens jobb, det som pågår överst.' },
            { label: 'Karta', text: 'Alla stopp i ordning.' },
            { label: 'Rapporter', text: 'Skickas när kunden signerat.' },
          ],
        },
        { kind: 'load', title: 'Automatiskt', label: 'Fakturaunderlag', done: 'Skapat' },
        { kind: 'checklist', title: 'Vi gjorde', items: ['UX', 'UI-design', 'Prototyp', 'Automation'] },
      ],
    },
    {
      id: 'fornasa',
      name: 'Fornåsa Fastigheter',
      about: 'Fastighetsbolag i Fornåsa',
      host: 'Fornåsa Fastigheter',
      caseHref: '/referenser/fornasa/',
      did: ['Visuell identitet', 'Logokoncept', 'Grafisk design'],
      summary: 'Kort grafiskt koncept för ett fastighetsbolag: tre logoriktningar med ett tydligt, skalbart uttryck för webb och framtida material.',
      image: { src: '/assets/img/referenser/fornasa-concepts.png', width: 1600, height: 960 },
    },
  ],
};

export const kollenTeaser: KollenTeaserContent = {
  tag: 'För nätbutiker',
  title: 'E-handelskollen.',
  lede: 'Fem lagkrav som träffar svenska nätbutiker, de flesta nya: tillgänglighet, ångerknapp, rabattpriser, miljöpåståenden och spårning. Kontrollera er butik gratis och se vad som är rött.',
  href: '/e-handelskollen/',
  inputLabel: 'Butikens webbadress',
  placeholder: 'dinbutik.se',
  submit: 'Kontrollera',
  note: 'Varje röd punkt har en åtgärd till fast pris, och bevakningen kontrollerar allt varje månad.',
  more: 'Så fungerar det',
  boardTitle: 'Krav',
  boardSince: 'Gäller från',
  price: 'Exempel på resultat. Åtgärder från 5 900 kr, bevakning 1 990 kr/mån.',
};

export const process: ProcessContent = {
  title: 'Så jobbar vi.',
  steps: [
    { title: 'Kostnadsfritt samtal', body: '20 minuter om dina mål och vad som skaver. Du får ett ärligt svar, även om det är att behålla det du har.' },
    { title: 'Förslag', body: 'En konkret plan utifrån din budget, som börjar med det som ger mest effekt.' },
    { title: 'Bygge', body: 'Du ser och godkänner längs vägen.' },
    { title: 'Uppföljning', body: 'Vi mäter resultatet och fortsätter förbättra. Vi försvinner inte efter lansering.' },
  ],
};

export const faq: FaqContent = {
  title: 'Vanliga frågor.',
  items: [
    {
      question: 'Vad kostar analysen?',
      answer:
        'Ingenting. Wimco Score är gratis och kräver ingen registrering. Du kan välja att få rapporten via e-post, men hela rapporten visas utan att du lämnar några uppgifter.',
    },
    {
      question: 'Hur exakt är Wimco Score?',
      answer:
        'Prestanda, tillgänglighet och delar av SEO mäts med Google Lighthouse. Övriga delar är regelkontroller av sidans kod och bedömningar enligt fasta regler. Rapporten visar vilken källa varje siffra kommer från. Lighthouse testar en emulerad mobil, så resultaten kan variera något mellan körningar.',
    },
    {
      question: 'Vad händer med min data?',
      answer:
        'Vi sparar adressen du analyserar och resultatet, så att rapportlänken fungerar. Rapporter är privata och visas inte i sökmotorer om du inte själv väljer det. E-post sparas bara om du anger den.',
      link: { label: 'Läs mer om integritet', href: '/integritet/' },
    },
    {
      question: 'Vad kostar ett projekt?',
      answer:
        'Det beror helt på dina behov. Vi utgår alltid från din budget och prioriterar det som ger mest effekt först. Boka ett samtal så får du en kostnadsfri uppskattning. Vår prisguide visar vad en hemsida brukar kosta och vad som styr priset.',
      link: { label: 'Vad kostar en hemsida 2027?', href: '/guider/vad-kostar-en-hemsida-2027/' },
    },
    {
      question: 'Har ni något erbjudande just nu?',
      answer:
        'Ja. Beställer du en ny hemsida senast 31 januari ingår grundläggande SEO och AI-synlighet utan extra kostnad: titlar, beskrivningar, rubriker, sitemap och att sajten kommer in i Google, plus strukturerad data och en llms.txt så att ChatGPT, Gemini och Googles AI-svar förstår vad ni gör och kan hänvisa till er. Boka ett samtal så får du ett förslag.',
    },
    {
      question: 'Hur lång tid tar ett projekt?',
      answer:
        'En enklare uppdatering kan vara klar på en vecka. En ny hemsida tar oftast 3–6 veckor, beroende på omfattning och hur snabbt vi får material från dig.',
    },
    {
      question: 'Måste jag bygga en helt ny hemsida?',
      answer:
        'Nej, ofta räcker det med att vässa det du redan har. Vi utgår från din befintliga plattform om den fungerar tekniskt och bara behöver ett lyft.',
    },
    {
      question: 'Kan jag ändra på hemsidan själv?',
      answer:
        'Ja. Hemsidor vi bygger får ett redigeringsverktyg där du ändrar texter, bilder, priser och liknande utan att kunna kod. Vi visar hur det fungerar när sajten lanseras, och du kan alltid fråga om du kör fast.',
    },
    {
      question: 'Vem äger hemsidan?',
      answer:
        'Du. Domän, kod och konton står i ditt namn. Om du vill byta leverantör en dag tar du med dig allt, utan att behöva be om lov.',
    },
    {
      question: 'Kan ni hjälpa till med automatisering även om jag har ett litet företag?',
      answer:
        'Absolut. Små företag har ofta allra mest att vinna på att automatisera tidskrävande moment, som bokningsbekräftelser, uppföljningsmejl och rapporter.',
    },
  ],
};

export const contact: ContactContent = {
  title: 'Din tur.',
  lede: 'Analysera din sajt gratis, eller berätta vad du vill bygga. Vi hör av oss.',
  analyse: {
    id: 'din-sajt',
    eyebrow: 'Jag har en webbplats',
    title: 'Se vad som håller den tillbaka.',
    body: 'Analysen tar ungefär en minut. Gratis, och ingen registrering krävs.',
    inputLabel: 'Webbadress',
    placeholder: 'dittforetag.se',
    submit: 'Analysera',
    cancel: 'Avbryt',
    error: 'Skriv en webbadress, till exempel dittforetag.se.',
    preparing: 'Förbereder analys…',
    running: 'Analyserar {host}',
    stepRunning: 'Pågår…',
    stepCached: 'Klar (sparad analys)',
    cancelled: 'Analysen avbröts.',
    networkError: 'Vi fick ingen kontakt med analysservern. Kontrollera din uppkoppling och försök igen.',
    streamError: 'Anslutningen bröts under analysen. Försök igen.',
    unexpectedEnd: 'Analysen avslutades oväntat. Försök igen.',
    resultLabel: 'Wimco Score',
    previous: 'Förra analysen: {prev}. Nu: {now} ({diff}).',
    compareHint: 'Resultatet jämförs med din förra analys.',
    openReport: 'Visa hela rapporten',
    again: 'Analysera en annan sajt',
    gets: [
      'Ett betyg mellan 0 och 100',
      'Det som ger mest effekt att åtgärda först',
      'Konkreta åtgärder med uppskattad insats',
      'En rapport du kan dela med kollegor',
    ],
  },
  project: {
    id: 'projekt',
    eyebrow: 'Jag vill bygga något nytt',
    title: 'Berätta vad du behöver.',
    body: 'Vi svarar med förslag på nästa steg. Första samtalet är gratis och utan förpliktelser.',
    typeLegend: 'Vad gäller det?',
    types: [
      { label: 'Hemsida', service: 'hemsidor' },
      { label: 'Webblösning', service: 'webbutveckling' },
      { label: 'Automation', service: 'automation' },
      { label: 'Förbättra befintlig', service: 'optimering' },
    ],
    fields: {
      name: 'Namn',
      email: 'E-post',
      company: 'Företag (valfritt)',
      budget: 'Ungefärlig budget (valfritt)',
      message: 'Vad vill du åstadkomma?',
      honeypot: 'Lämna tomt',
    },
    budgets: ['Vet inte än', 'Under 25 000 kr', '25 000–75 000 kr', '75 000–150 000 kr', 'Över 150 000 kr'],
    privacy: { text: 'Vi använder uppgifterna bara för att svara dig.', link: { label: 'Integritet', href: '/integritet/' } },
    call: 'Hellre prata direkt? Ring {phone}.',
    submit: 'Skicka och få ett förslag',
    sending: 'Skickar…',
    successTitle: 'Tack, förfrågan är skickad.',
    successBody: 'Vi återkommer till {email} så snart som möjligt. Vill du prata direkt? Ring 070-094 54 80.',
    failure: 'Det gick inte att skicka just nu. Mejla {email} så svarar vi därifrån.',
    mailLink: 'Skriv mejlet i stället',
    mailSubject: 'Projektförfrågan',
    errors: {
      name: 'Skriv ditt namn så vi vet vem vi svarar.',
      email: 'Ange en giltig e-postadress, t.ex. namn@foretag.se.',
      message: 'Beskriv kort vad du vill ha hjälp med (minst 10 tecken).',
    },
  },
  company: {
    initial: 'W',
    title: 'Hej, vi är Wimco.',
    body: 'En digitalbyrå i Stockholm för små och medelstora företag. Vi finns för att teknik som borde vara enkel ska vara det: hemsidor, webbverktyg och automationer som håller. Första samtalet är gratis: 20 minuter, utan förpliktelser.',
    email: 'hej@wimco.se',
    phone: '070-094 54 80',
    phoneHref: '+46700945480',
    morePhones: [],
    copy: 'Kopiera',
    copied: 'Kopierad',
    copyEmailLabel: 'Kopiera e-postadressen',
    copyPhoneLabel: 'Kopiera telefonnumret',
  },
};

export const footer: FooterContent = {
  tagline: 'Digitalbyrå i Stockholm. Hemsidor, SEO, annonsering och automation för små och medelstora företag.',
  columns: [
    {
      title: 'Kontakt',
      links: [
        { label: 'hej@wimco.se', href: 'mailto:hej@wimco.se' },
        { label: '070-094 54 80', href: 'tel:+46700945480' },
      ],
    },
    {
      title: 'Tjänster',
      links: [
        { label: 'Hemsida för företag', href: '/tjanster/hemsida-for-foretag/' },
        { label: 'Göra om hemsida', href: '/tjanster/gora-om-hemsida/' },
        { label: 'SEO', href: '/tjanster/seo/' },
        { label: 'Google Ads', href: '/tjanster/google-ads/' },
        { label: 'Konverteringsoptimering', href: '/tjanster/konverteringsoptimering/' },
        { label: 'AI-synlighet', href: '/tjanster/ai-synlighet/' },
        { label: 'Alla tjänster och branscher', href: '/tjanster/' },
      ],
    },
    {
      title: 'Läs mer',
      links: [
        { label: 'Tillgänglighet för e-handel', href: '/tillganglighet/' },
        { label: 'Guider', href: '/guider/' },
        { label: 'Så fungerar Wimco Score', href: '/wimco-score/' },
      ],
    },
    {
      title: 'Integritet',
      links: [{ label: 'Integritetspolicy', href: '/integritet/' }],
    },
  ],
  consentLabel: 'Cookieinställningar',
  legal: '© 2026 Wimco · Enskild näringsverksamhet · Godkänd för F-skatt',
};

export const consent: ConsentContent = {
  text: 'Vi vill använda Google Analytics för att se hur sajten används, och mäta våra annonser på Google, Facebook och Instagram. Det sätter cookies och körs bara om du godkänner.',
  link: { label: 'Läs mer om cookies', href: '/integritet/' },
  deny: 'Nej tack',
  allow: 'Godkänn',
};
