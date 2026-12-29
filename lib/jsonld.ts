import { SOCIALS } from '@/components/SocialLinks';
import { SITE_URL } from '@/lib/site';

// Dane strukturalne schema.org wspólne dla wielu stron. Wydawnictwo ma stały
// @id, więc Book i BlogPosting tylko się do niego odwołują, a pełny opis
// (logo, profile) stoi raz, na stronach głównych.

type Lang = 'pl' | 'de' | 'en';

export const ORG_ID = `${SITE_URL}/#organization`;

export const organizationRef = { '@type': 'Organization', '@id': ORG_ID, name: 'ZALKA BOOKS', url: SITE_URL };

export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORG_ID,
    name: 'ZALKA BOOKS',
    url: SITE_URL,
    logo: `${SITE_URL}/icon.png`,
    sameAs: SOCIALS.map((social) => social.href),
  };
}

const SITE_NAMES: Record<Lang, string> = {
  pl: 'ZALKA BOOKS — książki z łamigłówkami',
  de: 'ZALKA BOOKS — Rätselbücher',
  en: 'ZALKA BOOKS — puzzle books',
};

export function websiteJsonLd(lang: Lang) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/${lang}#website`,
    // Google bierze nazwę witryny z adresu głównego, a ten pokazuje wersję polską.
    name: 'ZALKA BOOKS',
    alternateName: SITE_NAMES[lang],
    url: lang === 'pl' ? `${SITE_URL}/` : `${SITE_URL}/${lang}`,
    inLanguage: lang,
    publisher: organizationRef,
  };
}

const CRUMB_NAMES: Record<Lang, { books: string; blog: string }> = {
  pl: { books: 'Książki', blog: 'Blog' },
  de: { books: 'Bücher', blog: 'Blog' },
  en: { books: 'Books', blog: 'Blog' },
};

// Ścieżka: strona główna → katalog albo blog → ta strona.
export function breadcrumbJsonLd(lang: Lang, section: 'books' | 'blog', name: string, url: string) {
  const items = [
    { name: 'ZALKA BOOKS', item: `${SITE_URL}/${lang}` },
    { name: CRUMB_NAMES[lang][section], item: `${SITE_URL}/${lang}/${section}` },
    { name, item: url },
  ];
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((crumb, index) => ({ '@type': 'ListItem', position: index + 1, ...crumb })),
  };
}
