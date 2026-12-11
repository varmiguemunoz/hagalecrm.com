import { site } from './site';
import type { Copy } from '../i18n';

const orgId = `${site.url}/#organization`;
const absolute = (path: string) => new URL(path, site.url).href;

export const organization = () => ({
  '@type': 'Organization',
  '@id': orgId,
  name: site.legalName,
  brand: site.name,
  url: site.url,
  logo: absolute('/favicon-512.png'),
  email: site.contactEmail,
  sameAs: [site.repo],
  address: {
    '@type': 'PostalAddress',
    streetAddress: '4022 E Greenway Rd',
    addressLocality: 'Phoenix',
    addressRegion: 'AZ',
    postalCode: '85032',
    addressCountry: 'US',
  },
});

export const website = (t: Copy) => ({
  '@type': 'WebSite',
  '@id': `${site.url}/#website`,
  name: site.name,
  url: absolute(t.home),
  inLanguage: t.lang,
  publisher: { '@id': orgId },
});

export const softwareApplication = (t: Copy) => ({
  '@type': 'SoftwareApplication',
  '@id': `${site.url}/#app`,
  name: site.name,
  description: t.meta.description,
  url: site.app,
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  inLanguage: ['es', 'en'],
  license: 'https://opensource.org/licenses/MIT',
  isAccessibleForFree: true,
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  publisher: { '@id': orgId },
});

export const faqPage = (items: { q: string; a: string }[]) => ({
  '@type': 'FAQPage',
  mainEntity: items.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: item.a },
  })),
});

export const breadcrumbs = (items: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: absolute(item.path),
  })),
});

type Post = { title: string; description: string; path: string; lang: string; published: Date; updated?: Date };

export const blogPosting = (post: Post) => ({
  '@type': 'BlogPosting',
  headline: post.title,
  description: post.description,
  url: absolute(post.path),
  mainEntityOfPage: absolute(post.path),
  inLanguage: post.lang,
  datePublished: post.published.toISOString(),
  dateModified: (post.updated ?? post.published).toISOString(),
  image: absolute(post.lang === 'en' ? '/img/og-en.png' : '/img/og-es.png'),
  author: { '@id': orgId },
  publisher: { '@id': orgId },
});

export const graph = (...nodes: object[]) => JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes });
