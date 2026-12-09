import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { repo } from '@/lib/repo';
import { devices } from '@/data';
import { RiskBadge } from '@/components/ui/RiskBadge';
import { PositionDiagram } from '@/components/ui/PositionDiagram';
import { CopyButton } from '@/components/ui/CopyButton';
import { IconArrowLeft, IconArrowUpLeft, IconWarning } from '@/components/ui/icons';
import { articleJsonLd, breadcrumbJsonLd, jsonLd, BASE } from '@/lib/seo';

export function generateStaticParams() {
  return devices.flatMap((d) => d.components.map((c) => ({ slug: d.slug, component: c.meshName })));
}

export function generateMetadata({ params }: { params: { slug: string; component: string } }): Metadata {
  const device = repo.getDevice(params.slug);
  const component = device ? repo.getComponent(params.slug, params.component) : undefined;
  if (!device || !component) return { title: 'مكوّن غير موجود' };
  return {
    title: `${component.nameAr} في ${device.nameAr}`,
    description: `${component.descriptionAr.slice(0, 120)} — الوظيفة، المادة، وعلامات العطل.`,
    alternates: { canonical: `/devices/${device.slug}/components/${component.meshName}/` },
    openGraph: { title: `${component.nameAr} — ${device.nameAr}`, description: component.descriptionAr.slice(0, 150) },
  };
}

export default function ComponentPage({ params }: { params: { slug: string; component: string } }) {
  const device = repo.getDevice(params.slug);
  const component = device ? repo.getComponent(params.slug, params.component) : undefined;
  if (!device || !component) notFound();

  const related = device.components.filter((c) => component.relatedComponentIds.includes(c.id));
  const faults = device.faults.filter((f) => f.affectedComponents.includes(component.id));
  const stages = device.stages.filter((s) => s.activeComponents.includes(component.id));
  const shareUrl = `${BASE}/devices/${device.slug}/components/${component.meshName}/`;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(articleJsonLd({ title: `${component.nameAr} في ${device.nameAr}`, description: component.descriptionAr, path: `/devices/${device.slug}/components/${component.meshName}/`, section: 'مكونات' }))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbJsonLd([{ name: 'الرئيسية', path: '/' }, { name: device.nameAr, path: `/devices/${device.slug}/` }, { name: component.nameAr, path: `/devices/${device.slug}/components/${component.meshName}/` }]))} />

      <article className="mx-auto max-w-5xl px-4 pb-24 pt-28 sm:px-6">
        <nav className="flex flex-wrap items-center gap-2 text-[11px] text-muted">
          <Link href={`/devices/${device.slug}/`} className="inline-flex items-center gap-1 transition hover:text-paper">
            <IconArrowLeft size={12} /> {device.nameAr}
          </Link>
          <span>/</span>
          <span className="text-paper/70">{component.nameAr}</span>
        </nav>

        <header className="mt-5">
          <p className="text-[11px] uppercase tracking-[0.2em] text-electric">{component.nameEn}</p>
          <h1 className="mt-2 font-display text-[clamp(1.9rem,4vw,2.8rem)] font-semibold text-paper">{component.nameAr}</h1>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <RiskBadge level={component.riskLevel} />
            <span className="chip">{component.materialAr}</span>
            <span className="chip">{device.nameAr}</span>
          </div>
        </header>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="space-y-8">
            <p className="prose-ar text-[15px]">{component.descriptionAr}</p>

            <section>
              <h2 className="label">الوظيفة</h2>
              <p className="mt-2 text-[14px] leading-8 text-paper/75">{component.functionAr}</p>
            </section>

            <section>
              <h2 className="label">علامات العطل الشائعة</h2>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {component.symptomsAr.map((s) => (
                  <li key={s} className="flex gap-2 rounded-lg border border-white/[0.08] bg-white/[0.015] px-3 py-2 text-[12px] leading-6 text-paper/70">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-heat/70" />
                    {s}
                  </li>
                ))}
              </ul>
            </section>

            {component.technicianOnlyAr && (
              <div className="flex gap-3 rounded-xl border border-heat/25 bg-heat/[0.06] p-4">
                <IconWarning size={18} className="mt-0.5 shrink-0 text-heat" />
                <p className="text-[12px] leading-7 text-heat/90">{component.technicianOnlyAr}</p>
              </div>
            )}

            {stages.length > 0 && (
              <section>
                <h2 className="label">بيشتغل في</h2>
                <ul className="mt-3 space-y-2">
                  {stages.map((s) => (
                    <li key={s.id} className="rounded-xl border border-white/[0.08] bg-white/[0.015] p-3">
                      <p className="text-[13px] text-paper">{s.titleAr}</p>
                      <p className="mt-1 text-[12px] leading-6 text-paper/55">{s.descriptionAr}</p>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {faults.length > 0 && (
              <section>
                <h2 className="label">أعطال بتحصل فيه</h2>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {faults.map((f) => (
                    <li key={f.id}>
                      <Link href={`/devices/${device.slug}/faults/${f.slug}/`} className="block rounded-xl border border-white/[0.08] p-3 transition hover:border-heat/40">
                        <span className="flex items-center justify-between gap-2 text-[13px] text-paper">
                          {f.titleAr} <RiskBadge level={f.severity} compact />
                        </span>
                        <span className="mt-1 block text-[11px] text-paper/50">{f.symptomsAr[0]}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          <aside className="space-y-4">
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
              <h2 className="label">مكانه في الجهاز</h2>
              <div className="mt-3">
                <PositionDiagram device={device} position={component.position} />
              </div>
            </div>

            {related.length > 0 && (
              <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                <h2 className="label">مكونات مرتبطة</h2>
                <ul className="mt-3 space-y-1.5">
                  {related.map((r) => (
                    <li key={r.id}>
                      <Link href={`/devices/${device.slug}/components/${r.meshName}/`} className="flex items-center justify-between gap-2 text-[12px] text-paper/70 transition hover:text-paper">
                        {r.nameAr} <IconArrowUpLeft size={12} />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="space-y-2 rounded-2xl border border-white/10 bg-white/[0.02] p-4">
              <Link href={`/devices/${device.slug}/?c=${component.meshName}`} className="btn-primary w-full !text-[13px]">
                شوفه في المشهد
              </Link>
              <CopyButton value={shareUrl} className="w-full justify-center" />
            </div>
          </aside>
        </div>
      </article>
    </>
  );
}
