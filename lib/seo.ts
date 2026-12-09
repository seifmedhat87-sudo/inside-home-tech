import { site } from '@/data/site';

export const BASE = site.url;

export function abs(path: string): string {
  return `${BASE}${path.startsWith('/') ? path : `/${path}`}`;
}

export function jsonLd(data: Record<string, unknown>) {
  return { __html: JSON.stringify(data) };
}

export function articleJsonLd(opts: { title: string; description: string; path: string; section?: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: opts.title,
    description: opts.description,
    inLanguage: 'ar',
    mainEntityOfPage: abs(opts.path),
    articleSection: opts.section,
    isPartOf: { '@type': 'WebSite', name: site.nameAr, url: BASE },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: abs(item.path),
    })),
  };
}
