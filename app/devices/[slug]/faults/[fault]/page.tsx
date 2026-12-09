import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { repo } from '@/lib/repo';
import { devices } from '@/data';
import { RiskBadge } from '@/components/ui/RiskBadge';
import { CopyButton } from '@/components/ui/CopyButton';
import { IconArrowLeft, IconArrowUpLeft, IconWarning } from '@/components/ui/icons';
import { articleJsonLd, breadcrumbJsonLd, jsonLd, BASE } from '@/lib/seo';

export function generateStaticParams() {
  return devices.flatMap((d) => d.faults.map((f) => ({ slug: d.slug, fault: f.slug })));
}

export function generateMetadata({ params }: { params: { slug: string; fault: string } }): Metadata {
  const device = repo.getDevice(params.slug);
  const fault = device ? repo.getFault(params.slug, params.fault) : undefined;
  if (!device || !fault) return { title: 'عطل غير موجود' };
  return {
    title: `${fault.titleAr} — ${device.nameAr}`,
    description: fault.descriptionAr.slice(0, 155),
    alternates: { canonical: `/devices/${device.slug}/faults/${fault.slug}/` },
    openGraph: { title: fault.titleAr, description: fault.descriptionAr.slice(0, 150) },
  };
}

export default function FaultPage({ params }: { params: { slug: string; fault: string } }) {
  const device = repo.getDevice(params.slug);
  const fault = device ? repo.getFault(params.slug, params.fault) : undefined;
  if (!device || !fault) notFound();

  const affected = device.components.filter((c) => fault.affectedComponents.includes(c.id));
  const shareUrl = `${BASE}/devices/${device.slug}/faults/${fault.slug}/`;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(articleJsonLd({ title: fault.titleAr, description: fault.descriptionAr, path: `/devices/${device.slug}/faults/${fault.slug}/`, section: 'أعطال' }))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbJsonLd([{ name: 'الرئيسية', path: '/' }, { name: device.nameAr, path: `/devices/${device.slug}/` }, { name: fault.titleAr, path: `/devices/${device.slug}/faults/${fault.slug}/` }]))} />

      <article className="mx-auto max-w-5xl px-4 pb-24 pt-28 sm:px-6">
        <nav className="flex flex-wrap items-center gap-2 text-[11px] text-muted">
          <Link href={`/devices/${device.slug}/`} className="inline-flex items-center gap-1 transition hover:text-paper">
            <IconArrowLeft size={12} /> {device.nameAr}
          </Link>
          <span>/</span>
          <span className="text-paper/70">عطل</span>
        </nav>

        <header className="mt-5">
          <div className="flex flex-wrap items-center gap-2">
            <RiskBadge level={fault.severity} />
            <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] ${fault.technicianRequired ? 'border-heat/40 bg-heat/10 text-heat' : 'border-mech/40 bg-mech/10 text-mech'}`}>
              <IconWarning size={12} /> {fault.technicianRequired ? 'محتاج فني' : 'ممكن تتعامل معاه بنفسك'}
            </span>
          </div>
          <h1 className="mt-3 font-display text-[clamp(1.9rem,4vw,2.8rem)] font-semibold text-paper">{fault.titleAr}</h1>
          <p className="mt-3 max-w-2xl text-[15px] leading-8 text-paper/70">{fault.descriptionAr}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Link href={`/devices/${device.slug}/?f=${fault.slug}`} className="btn-primary !text-[13px]">جرّب العطل في المشهد</Link>
            <CopyButton value={shareUrl} />
          </div>
        </header>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_0.75fr]">
          <div className="space-y-8">
            <section>
              <h2 className="label">مسار العطل</h2>
              <ol className="mt-3 space-y-3 border-r border-white/10 pr-4">
                {fault.timeline.map((step, i) => (
                  <li key={step.t} className="relative">
                    <span className="absolute -right-[21px] top-1.5 h-2 w-2 rounded-full bg-heat" />
                    <p className="text-[10px] text-muted">{Math.round(step.t / 1000)} ثانية</p>
                    <p className="mt-0.5 text-[13px] text-paper/80">{step.labelAr}</p>
                    {i < fault.timeline.length - 1 && <span className="mt-1 block text-[11px] text-paper/40">↓</span>}
                  </li>
                ))}
              </ol>
            </section>

            <section>
              <h2 className="label">الأعراض اللي هتلاحظها</h2>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {fault.symptomsAr.map((s) => (
                  <li key={s} className="flex gap-2 rounded-lg border border-white/[0.08] bg-white/[0.015] px-3 py-2 text-[12px] leading-6 text-paper/70">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-spark/70" />
                    {s}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="label">إيه اللي تعمله</h2>
              <p className="mt-2 rounded-xl border border-white/10 bg-white/[0.02] p-4 text-[13px] leading-7 text-paper/75">{fault.adviceAr}</p>
            </section>
          </div>

          <aside className="space-y-4">
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
              <h2 className="label">المكونات المتأثرة</h2>
              <ul className="mt-3 space-y-1.5">
                {affected.map((c) => (
                  <li key={c.id}>
                    <Link href={`/devices/${device.slug}/components/${c.meshName}/`} className="flex items-center justify-between gap-2 rounded-lg border border-white/[0.08] px-3 py-2 text-[12px] text-paper/75 transition hover:border-electric/40 hover:text-paper">
                      {c.nameAr} <IconArrowUpLeft size={12} />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
              <h2 className="label">أعطال تانية في نفس الجهاز</h2>
              <ul className="mt-3 space-y-1.5">
                {device.faults.filter((f) => f.id !== fault.id).map((f) => (
                  <li key={f.id}>
                    <Link href={`/devices/${device.slug}/faults/${f.slug}/`} className="text-[12px] text-paper/65 transition hover:text-paper">{f.titleAr}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <p className="rounded-xl border border-heat/20 bg-heat/[0.05] p-3 text-[11px] leading-6 text-paper/60">
              المحتوى للفهم. أي شغل كهربا أو غاز أو دورة تبريد لازم يتعمل من فني مختص.
            </p>
          </aside>
        </div>
      </article>
    </>
  );
}
