import type { Metadata } from 'next';
import { repo } from '@/lib/repo';
import { DeviceCard } from '@/components/ui/DeviceCard';
import { Reveal } from '@/components/ui/Reveal';

export const metadata: Metadata = {
  title: 'استكشف الأجهزة',
  description: 'كل الأجهزة المتاحة للاستكشاف ثلاثي الأبعاد: الثلاجة، الغسالة، المكيف. افتح أي جهاز وشوف مكوناته ومسارات الطاقة جوّاه.',
  alternates: { canonical: '/explore/' },
};

export default function ExplorePage() {
  const devices = repo.listDevices();
  return (
    <div className="mx-auto max-w-[1400px] px-4 pb-24 pt-28 sm:px-6">
      <Reveal>
        <p className="label">المكتبة</p>
        <h1 className="mt-2 font-display text-[clamp(2rem,4vw,3rem)] font-semibold text-paper">استكشف الأجهزة</h1>
        <p className="mt-3 max-w-xl text-[14px] leading-7 text-paper/60">
          {devices.length} أجهزة متاحة الآن، وكل واحد فيهم بيتفتح لآخر مكوّن. الأجهزة الجديدة بتتضاف بعد مراجعة المحتوى.
        </p>
      </Reveal>

      <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {devices.map((device, i) => (
          <Reveal key={device.id} delay={i * 0.05}>
            <DeviceCard device={device} index={i} />
          </Reveal>
        ))}
      </div>

      <div className="mt-12 rounded-2xl border border-dashed border-white/15 p-8 text-center">
        <p className="text-[13px] text-paper/60">السخان، الميكروويف، غسالة الأطباق، المكنسة، والفرن — في الطريق.</p>
        <p className="mt-1 text-[11px] text-muted">الترتيب بيتحدد بالاقتراحات. لو جهاز ناقصك، قولهولنا.</p>
      </div>
    </div>
  );
}
