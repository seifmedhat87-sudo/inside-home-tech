import { devices } from '@/data';
import { normalizeAr } from './utils';

export type SearchHit = {
  kind: 'device' | 'component' | 'fault';
  titleAr: string;
  titleEn: string;
  href: string;
  context: string;
  score: number;
};

type Indexed = SearchHit & { haystack: string };

let index: Indexed[] | null = null;

function buildIndex(): Indexed[] {
  const items: Indexed[] = [];
  for (const device of devices) {
    if (device.status !== 'published') continue;
    items.push({
      kind: 'device',
      titleAr: device.nameAr,
      titleEn: device.nameEn,
      href: `/devices/${device.slug}/`,
      context: device.taglineAr,
      score: 0,
      haystack: normalizeAr(`${device.nameAr} ${device.nameEn} ${device.taglineAr} ${device.summaryAr} ${device.category}`),
    });
    for (const c of device.components) {
      items.push({
        kind: 'component',
        titleAr: c.nameAr,
        titleEn: c.nameEn,
        href: `/devices/${device.slug}/components/${c.meshName}/`,
        context: `${device.nameAr} · ${c.functionAr}`,
        score: 0,
        haystack: normalizeAr(`${c.nameAr} ${c.nameEn} ${c.descriptionAr} ${c.functionAr} ${c.materialAr} ${device.nameAr}`),
      });
    }
    for (const f of device.faults) {
      items.push({
        kind: 'fault',
        titleAr: f.titleAr,
        titleEn: f.titleEn,
        href: `/devices/${device.slug}/faults/${f.slug}/`,
        context: `${device.nameAr} · ${f.symptomsAr[0] ?? ''}`,
        score: 0,
        haystack: normalizeAr(`${f.titleAr} ${f.titleEn} ${f.descriptionAr} ${f.symptomsAr.join(' ')} ${device.nameAr}`),
      });
    }
  }
  return items;
}

export function search(query: string, limit = 8): SearchHit[] {
  const q = normalizeAr(query);
  if (!q) return [];
  if (!index) index = buildIndex();
  const tokens = q.split(' ').filter(Boolean);
  const hits: Indexed[] = [];
  for (const item of index) {
    let score = 0;
    for (const token of tokens) {
      if (item.haystack.includes(token)) score += token.length;
      else if (item.titleAr && normalizeAr(item.titleAr).startsWith(token)) score += token.length * 2;
      else score -= 4;
    }
    if (score > 0) hits.push({ ...item, score });
  }
  return hits.sort((a, b) => b.score - a.score).slice(0, limit);
}
