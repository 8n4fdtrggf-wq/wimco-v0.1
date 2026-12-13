import type { Metadata } from 'next';
import * as site from '@/content/site';
import { rankByRevenue } from '@/lib/work';
import { SiteNav } from '@/components/nav/SiteNav';
import { Motion } from '@/components/motion/Motion';
import { Work } from '@/components/sections/Work';
import { Footer } from '@/components/sections/Footer';
import { ConsentBanner } from '@/components/sections/ConsentBanner';

const page = site.work.page;

export const metadata: Metadata = {
  title: page.metaTitle,
  description: page.metaDescription,
  alternates: { canonical: '/referenser/' },
  openGraph: {
    type: 'website',
    url: '/referenser/',
    siteName: site.meta.siteName,
    locale: site.meta.locale,
    title: page.metaTitle,
    description: page.metaDescription,
    images: [{ url: site.meta.ogImage, width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image', title: page.metaTitle, description: page.metaDescription, images: [site.meta.ogImage] },
};

function StructuredData() {
  const url = site.meta.siteUrl;
  const items = rankByRevenue(site.work.items);
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${url}/referenser/#page`,
        url: `${url}/referenser/`,
        name: page.metaTitle,
        description: page.metaDescription,
        inLanguage: 'sv-SE',
        isPartOf: { '@id': `${url}/#website` },
        about: { '@id': `${url}/#org` },
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: items.map((w, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: w.name,
            url: w.caseHref ? `${url}${w.caseHref}` : `${url}/referenser/`,
          })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Wimco', item: `${url}/` },
          { '@type': 'ListItem', position: 2, name: 'Referenser', item: `${url}/referenser/` },
        ],
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

/** /referenser/: alla case, största kunden först. Startsidan visar bara de första. */
export default function Page() {
  return (
    <>
      <StructuredData />
      <a className="skip" href="#main">
        {site.nav.skip}
      </a>
      <SiteNav content={site.nav} home={false} current="referenser" />
      <main id="main">
        <Work content={site.work} variant="all" title={page.title} lede={page.lede} />
      </main>
      <Footer content={site.footer} logoHref="/" />
      <ConsentBanner content={site.consent} />
      <Motion />
    </>
  );
}
