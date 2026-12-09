import Link from 'next/link';
import { repo } from '@/lib/repo';
import { devices } from '@/data';
import { HeroScroll } from '@/components/ui/HeroScroll';
import { DeviceCard } from '@/components/ui/DeviceCard';
import { Reveal } from '@/components/ui/Reveal';
import { IconBolt, IconCube, IconHeat, IconLayers, IconWarning, IconArrowUpLeft } from '@/components/ui/icons';
import { jsonLd } from '@/lib/seo';
import { site } from '@/data/site';

const FEATURES = [
  {
    icon: IconCube,
    title: 'تفكيك سينمائي',
    body: 'الجهاز بيتفكك لقطعه في اتجاهات منطقية، وكل قطعة بترجع لمكانها. تقدر توقف عند أي مرحلة.',
  },
  {
    icon: IconLayers,
    title: 'طبقات الطاقة',
    body: 'كهربا، غاز تبريد، ماء، هوا بارد وسخن، وحرارة. كل طبقة لونها ومسارها، وتقدر تخفيها.',
  },
  {
    icon: IconHeat,
    title: 'محاكاة تشغيل',
    body: 'المروحة بتلف، الضاغط بيدور، والترموستات بيفصل. الأرقام محسوبة من معادلات، مش أرقام مزخرفة.',
  },
  {
    icon: IconWarning,
    title: 'أعطال حقيقية',
    body: 'اختار عطل وشوف أثره على الجهاز والقراءات والأعراض، وإمتى الموضوع محتاج فني.',
  },
];

export default function HomePage() {
  const totals = repo.totals();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd({
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: site.nameAr,
          url: site.url,
          description: site.descriptionAr,
          inLanguage: 'ar',
        })}
      />

      <HeroScroll device={devices[0]} />

      <section className="mx-auto max-w-[1400px] px-4 py-20 sm:px-6" id="devices">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="label">الأجهزة</p>
              <h2 className="mt-2 font-display text-[clamp(1.8rem,3.4vw,2.8rem)] font-semibold text-paper">كل جهاز يتفتح ويتفكك ويتشغّل</h2>
            </div>
            <Link href="/explore/" className="btn-ghost">
              استكشف الكل <IconArrowUpLeft size={14} />
            </Link>
          </div>
        </Reveal>
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {repo.listDevices().map((device, i) => (
            <Reveal key={device.id} delay={i * 0.06}>
              <DeviceCard device={device} index={i} />
            </Reveal>
          ))}
        </div>
      </section>

      <section id="how" className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6">
        <Reveal>
          <p className="label">كيف تعمل الأشياء حولك؟</p>
          <h2 className="mt-2 max-w-2xl font-display text-[clamp(1.7rem,3vw,2.4rem)] font-semibold leading-tight text-paper">
            الجهاز مش صندوق أسود. جوّاه دورة واضحة تقدر تتبعها خطوة بخطوة.
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.05}>
              <div className="group h-full rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition hover:border-white/25">
                <span className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-electric">
                  <f.icon size={18} />
                </span>
                <h3 className="mt-4 text-[15px] font-semibold text-paper">{f.title}</h3>
                <p className="mt-2 text-[12px] leading-6 text-paper/55">{f.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-4 py-10 sm:px-6">
        <div className="grid grid-cols-2 gap-3 rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:grid-cols-4">
          {[
            { v: totals.components, l: 'مكوّن مشروح' },
            { v: totals.faults, l: 'عطل محاكى' },
            { v: totals.stages, l: 'مرحلة تشغيل' },
            { v: totals.layers, l: 'طبقة عرض' },
          ].map((s) => (
            <div key={s.l}>
              <p className="num font-display text-3xl font-semibold text-paper">{s.v}</p>
              <p className="mt-1 text-[11px] text-muted">{s.l}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="label">آخر ما أضفناه</p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-paper">أجهزة جديدة</h2>
          </div>
        </div>
        <ul className="mt-6 divide-y divide-white/10 border-y border-white/10">
          {[...repo.listDevices()].reverse().map((d) => (
            <li key={d.id}>
              <Link href={`/devices/${d.slug}/`} className="flex flex-wrap items-center justify-between gap-3 py-4 transition hover:bg-white/[0.02]">
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-xl border border-white/10 text-[11px] text-muted">{d.nameEn.slice(0, 2).toUpperCase()}</span>
                  <div>
                    <p className="text-[14px] text-paper">{d.nameAr}</p>
                    <p className="text-[11px] text-muted">{d.taglineAr}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-[11px] text-muted">
                  <span>{d.components.length} مكوّن</span>
                  <span>·</span>
                  <span>{d.faults.length} أعطال</span>
                  <span className="text-electric">افتح <IconArrowUpLeft size={11} className="inline" /></span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-[1400px] px-4 pb-24 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-l from-electric/10 via-ink-900 to-ink-900 p-8 sm:p-12">
          <div className="max-w-lg">
            <span className="chip !border-electric/30 !bg-electric/10 !text-electric"><IconBolt size={13} /> مفتوح للاقتراحات</span>
            <h2 className="mt-4 font-display text-2xl font-semibold text-paper sm:text-3xl">ناقص جهاز؟ قولهولنا</h2>
            <p className="mt-3 text-[13px] leading-7 text-paper/60">
              كل جهاز بنضيفه بيبدأ من اقتراح. لو شفت معلومة غلط أو جهاز محتاج يتفتح، ابعت الطلب وهنراجعه قبل النشر.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/suggest/" className="btn-primary">اقترح جهاز</Link>
              <Link href="/about/" className="btn-ghost">إزاي بنشتغل</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
