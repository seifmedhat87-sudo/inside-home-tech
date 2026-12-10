import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { repo } from '@/lib/repo';
import { devices } from '@/data';
import { DeviceExperience } from '@/components/device-viewer/DeviceExperience';
import { RiskBadge } from '@/components/ui/RiskBadge';
import { IconArrowUpLeft } from '@/components/ui/icons';
import { articleJsonLd, breadcrumbJsonLd, jsonLd } from '@/lib/seo';

export function generateStaticParams() {
  return devices.map((d) => ({ slug: d.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const device = repo.getDevice(params.slug);
  if (!device) return { title: 'جهاز غير موجود' };
  return {
    title: `${device.nameAr} من الداخل — ${device.components.length} مكوّن`,
    description: device.summaryAr.slice(0, 158),
    alternates: { canonical: `/devices/${device.slug}/` },
    openGraph: {
      title: `${device.nameAr} من الداخل`,
      description: device.summaryAr.slice(0, 158),
      images: [{ url: device.posterUrl, width: 1200, height: 630, alt: device.nameAr }],
    },
  };
}

export default function DevicePage({ params }: { params: { slug: string } }) {
  const device = repo.getDevice(params.slug);
  if (!device) notFound();

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(articleJsonLd({ title: `${device.nameAr} من الداخل`, description: device.summaryAr, path: `/devices/${device.slug}/`, section: 'أجهزة' }))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbJsonLd([{ name: 'الرئيسية', path: '/' }, { name: 'الأجهزة', path: '/explore/' }, { name: device.nameAr, path: `/devices/${device.slug}/` }]))} />

      <div className="lg:h-[100svh]">
        <DeviceExperience device={device} />
      </div>

      <section className="mx-auto max-w-[1400px] px-4 pb-20 sm:px-6">
        {device.slug === 'fridge' && (
          <Link
            href="/devices/fridge/3d/"
            className="group mt-10 flex flex-col gap-4 rounded-2xl border border-electric/30 bg-electric/[0.06] p-5 transition hover:border-electric/60 hover:bg-electric/[0.1] sm:flex-row sm:items-center sm:justify-between sm:p-6"
          >
            <div>
              <p className="label text-electric">شرح تفاعلي 3D</p>
              <p className="mt-2 text-[15px] font-semibold text-paper">شوف دورة التبريد كاملة في ثلاثي الأبعاد</p>
              <p className="mt-1 max-w-xl text-[13px] leading-7 text-paper/65">
                مقطع مفتوح للتلاجة تدور فيه بنفسك: الضاغط، المكثف، الأنبوب الشعري، المبخر، مسار الهوا، الترموستات، والجاسكيت — سبع خطوات بالعربي.
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-electric/40 px-4 py-2 text-[13px] font-semibold text-electric transition group-hover:bg-electric group-hover:text-ink">
              افتح الشرح
              <IconArrowUpLeft className="h-3.5 w-3.5" />
            </span>
          </Link>
        )}

        <div className="grid gap-10 border-t border-white/10 pt-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <p className="label">عن الجهاز</p>
            <p className="mt-3 max-w-2xl text-[15px] leading-8 text-paper/70">{device.summaryAr}</p>
            <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {device.specs.map((s) => (
                <div key={s.labelAr} className="rounded-xl border border-white/10 bg-white/[0.02] px-3 py-2.5">
                  <dt className="text-[10px] text-muted">{s.labelAr}</dt>
                  <dd className="mt-0.5 text-[13px] text-paper">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <p className="label">المكونات ({device.components.length})</p>
            <ul className="mt-3 grid gap-1.5 sm:grid-cols-2">
              {device.components.map((c) => (
                <li key={c.id}>
                  <Link href={`/devices/${device.slug}/components/${c.meshName}/`} className="flex items-center justify-between gap-2 rounded-lg border border-white/[0.08] px-3 py-2 text-[12px] text-paper/75 transition hover:border-electric/40 hover:text-paper">
                    <span className="truncate">{c.nameAr}</span>
                    <RiskBadge level={c.riskLevel} compact />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <div>
            <p className="label">مراحل التشغيل</p>
            <ol className="mt-3 space-y-3">
              {device.stages.map((s) => (
                <li key={s.id} className="rounded-xl border border-white/[0.08] bg-white/[0.015] p-3">
                  <p className="text-[13px] text-paper">
                    <span className="num ml-2 text-[11px] text-electric">{String(s.order).padStart(2, '0')}</span>
                    {s.titleAr}
                  </p>
                  <p className="mt-1 text-[12px] leading-6 text-paper/55">{s.descriptionAr}</p>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <p className="label">الأعطال</p>
            <ul className="mt-3 space-y-2">
              {device.faults.map((f) => (
                <li key={f.id}>
                  <Link href={`/devices/${device.slug}/faults/${f.slug}/`} className="block rounded-xl border border-white/[0.08] bg-white/[0.015] p-3 transition hover:border-heat/40">
                    <span className="flex items-center justify-between gap-2">
                      <span className="text-[13px] text-paper">{f.titleAr}</span>
                      <RiskBadge level={f.severity} compact />
                    </span>
                    <span className="mt-1 block text-[12px] leading-6 text-paper/55">{f.symptomsAr.slice(0, 2).join(' · ')}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/compare/" className="mt-4 inline-flex items-center gap-1.5 text-[12px] text-electric hover:underline">
              قارن تقنيات مختلفة <IconArrowUpLeft size={13} />
            </Link>
          </div>
        </div>

        <p className="mt-12 rounded-xl border border-white/10 bg-white/[0.02] p-4 text-[12px] leading-6 text-paper/50">
          المحتوى للفهم والاستكشاف. مش بديل عن فني مختص، وأي شغل كهربا أو غاز لازم يتعمل من متخصص.
        </p>
      </section>
    </>
  );
}
