import type { Metadata } from 'next';
import Link from 'next/link';
import { repo } from '@/lib/repo';
import { IconArrowUpLeft } from '@/components/ui/icons';

export const metadata: Metadata = {
  title: 'قارن التقنيات',
  description: 'مقارنات مباشرة بين تقنيات الأجهزة: نوفروست ضد تبريد مباشر، إنفرتر ضد سرعة ثابتة، تحميل أمامي ضد علوي.',
  alternates: { canonical: '/compare/' },
};

export default function ComparePage() {
  const pairs = repo.comparePairs();
  return (
    <div className="mx-auto max-w-5xl px-4 pb-24 pt-28 sm:px-6">
      <p className="label">مقارنة</p>
      <h1 className="mt-2 font-display text-[clamp(2rem,4vw,3rem)] font-semibold text-paper">نفس الوظيفة، تقنيتين</h1>
      <p className="mt-3 max-w-xl text-[14px] leading-7 text-paper/60">
        الفرق بين التقنيات مش في البروشور، هو في إيه اللي بيحصل جوّه. كل مقارنة مبنية على فرق ميكانيكي حقيقي، مش على أرقام تسويقية.
      </p>

      <div className="mt-12 space-y-14">
        {pairs.map((pair) => (
          <section key={pair.id} id={pair.slug}>
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="font-display text-2xl font-semibold text-paper">{pair.titleAr}</h2>
                <p className="mt-1 text-[12px] text-muted">{pair.subtitleAr}</p>
              </div>
              <Link href={`/devices/${pair.deviceSlug}/`} className="text-[12px] text-electric hover:underline">
                افتح الجهاز <IconArrowUpLeft size={12} className="inline" />
              </Link>
            </div>

            <div className="mt-4 overflow-x-auto rounded-2xl border border-white/10">
              <table className="w-full min-w-[520px] border-collapse text-right text-[12px]">
                <thead>
                  <tr className="bg-white/[0.03] text-[11px] text-muted">
                    <th className="px-4 py-3 font-normal">المعيار</th>
                    <th className="px-4 py-3 font-normal text-paper">{pair.aNameAr}</th>
                    <th className="px-4 py-3 font-normal text-paper">{pair.bNameAr}</th>
                  </tr>
                </thead>
                <tbody>
                  {pair.rows.map((row) => (
                    <tr key={row.labelAr} className="border-t border-white/[0.08]">
                      <td className="px-4 py-3 text-muted">{row.labelAr}</td>
                      <td className={`px-4 py-3 ${row.better === 'a' ? 'text-mech' : 'text-paper/80'}`}>{row.a}</td>
                      <td className={`px-4 py-3 ${row.better === 'b' ? 'text-mech' : 'text-paper/80'}`}>{row.b}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 rounded-xl border border-white/10 bg-white/[0.02] p-4 text-[12px] leading-7 text-paper/60">
              <span className="text-paper">الخلاصة: </span>
              {pair.verdictAr}
            </p>
          </section>
        ))}
      </div>
    </div>
  );
}
