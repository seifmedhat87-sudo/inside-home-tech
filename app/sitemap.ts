import type { MetadataRoute } from 'next';
import { devices } from '@/data';
import { comparePairs } from '@/data';
import { site } from '@/data/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url;
  const staticPages = ['/', '/explore/', '/compare/', '/favorites/', '/suggest/', '/about/', '/privacy/', '/terms/', '/admin/'];
  const entries: MetadataRoute.Sitemap = staticPages.map((p) => ({
    url: `${base}${p}`,
    lastModified: new Date('2026-12-09'),
    changeFrequency: 'weekly',
    priority: p === '/' ? 1 : 0.6,
  }));

  for (const device of devices) {
    entries.push({ url: `${base}/devices/${device.slug}/`, lastModified: new Date(device.publishedAt), changeFrequency: 'weekly', priority: 0.9 });
    for (const c of device.components) {
      entries.push({ url: `${base}/devices/${device.slug}/components/${c.meshName}/`, lastModified: new Date(device.publishedAt), changeFrequency: 'monthly', priority: 0.7 });
    }
    for (const f of device.faults) {
      entries.push({ url: `${base}/devices/${device.slug}/faults/${f.slug}/`, lastModified: new Date(device.publishedAt), changeFrequency: 'monthly', priority: 0.7 });
    }
  }
  for (const p of comparePairs) {
    entries.push({ url: `${base}/compare/#${p.slug}`, lastModified: new Date('2026-12-09'), changeFrequency: 'monthly', priority: 0.5 });
  }
  return entries;
}
