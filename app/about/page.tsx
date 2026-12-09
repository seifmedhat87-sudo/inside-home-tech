import type { Metadata } from 'next';
import Link from 'next/link';
import { repo } from '@/lib/repo';
import { site } from '@/data/site';
import { IconGithub, IconWarning } from '@/components/ui/icons';

export const metadata: Metadata = {
  title: 'عن المنصة',
  description: 'إزاي بنبني المحتوى، منين بتيجي الأرقام، وإيه حدود النماذج ثلاثية الأبعاد الحالية.',
  alternates: { canonical: '/about/' },
};

export default function AboutPage() {
  const totals = repo.totals();
  return (
    <div className="mx-auto max-w-3xl px-4 pb-24 pt-28 sm:px-6">
      <p className="label">عن المنصة</p>
      <h1 className="mt-2 font-display text-[clamp(2rem,4vw,3rem)] font-semibold text-paper">جهازك مش صندوق أسود</h1>
      <p className="mt-4 text-[15px] leading-8 text-paper/70">
        Inside Home Tech تجربة استكشاف بصرية للأجهزة المنزلية. الهدف مش إنك تحفظ مكوّن، الهدف إنك تقدر تفتح الجهاز وتتبع الطاقة جوّاه خطوة بخطوة، وتفهم ليه بيعمل كده.
      </p>

      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { v: totals.components, l: 'مكوّن' },
          { v: totals.faults, l: 'عطل' },
          { v: totals.stages, l: 'مرحلة' },
          { v: totals.layers, l: 'طبقة' },
        ].map((s) => (
          <div key={s.l} className="rounded-xl border border-white/10 bg-white/[0.02] p-3">
            <p className="num font-display text-2xl font-semibold text-paper">{s.v}</p>
            <p className="text-[11px] text-muted">{s.l}</p>
          </div>
        ))}
      </div>

      <section className="mt-12 space-y-4">
        <h2 className="font-display text-xl font-semibold text-paper">الأرقام منين؟</h2>
        <p className="text-[14px] leading-8 text-paper/65">
          كل قراءة في المشهد بتتحسب من معادلة فيزيائية وقت التشغيل، مش رقم ثابت مكتوب في الكود. حرارة الثلاجة بتتحسب من ميزان حراري (سعة حرارية × فرق حرارة ÷ زمن)، وقدرة الضاغط من حمل التبريد، والاستهلاك من تكامل القدرة على الزمن. لو غيّرت عطل، المعاملات بتتغير والنتيجة بتتغير معاها.
        </p>
        <p className="text-[14px] leading-8 text-paper/65">
          أرقام العطل نفسها (زي إن التبريد بينزل ٣٥٪ عند انسداد الأنبوب الشعري) تقديرات هندسية مبنية على سلوك الدورة، ومش قياسات من جهاز معيّن. مكتوبة كتقدير ومش كرقم قاطع.
        </p>
      </section>

      <section className="mt-10 space-y-4">
        <h2 className="font-display text-xl font-semibold text-paper">النماذج ثلاثية الأبعاد — بصراحة</h2>
        <p className="text-[14px] leading-8 text-paper/65">
          النماذج الحالية مبنية إجرائيًا في الكود (parametric): كل مكوّن Mesh منفصل باسم مطابق لبياناته، ومواد PBR، وإضاءة استوديو مولّدة داخل المشهد. دي نماذج دقيقة في التركيب والنسب، لكنها مش مسح ثلاثي الأبعاد لجهاز حقيقي، ومش الهدف منها تطابق مادي 100٪.
        </p>
        <p className="text-[14px] leading-8 text-paper/65">
          مسار الاستبدال جاهز: تحط ملف GLB في <code className="rounded bg-white/10 px-1.5 py-0.5 text-[12px]">public/models</code> وتكتب <code className="rounded bg-white/10 px-1.5 py-0.5 text-[12px]">modelUrl</code> في بيانات الجهاز، وكل Mesh اسمه مطابق لـ <code className="rounded bg-white/10 px-1.5 py-0.5 text-[12px]">meshName</code> هيبقى قابل للتحديد والتفكيك من غير تعديل كود.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="font-display text-xl font-semibold text-paper">الحدود</h2>
        <ul className="mt-3 space-y-2">
          {[
            'المحتوى للفهم والاستكشاف، ومش دليل صيانة ولا بديل عن فني مختص.',
            'أي شغل في الكهربا أو دورة التبريد أو الغاز لازم يتعمل من متخصص مؤهل.',
            'المحاكاة بتوضح الاتجاه والسلوك، مش قياسات معملية لدقة الجهاز.',
            'المفضلة والاقتراحات محلية في المتصفح، والاقتراحات بتفتح طلب على GitHub.',
          ].map((t) => (
            <li key={t} className="flex gap-2 text-[13px] leading-7 text-paper/65">
              <IconWarning size={14} className="mt-1.5 shrink-0 text-spark/70" />
              {t}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10 rounded-2xl border border-white/10 bg-white/[0.02] p-5">
        <h2 className="font-display text-lg font-semibold text-paper">المشروع مفتوح</h2>
        <p className="mt-2 text-[13px] leading-7 text-paper/60">
          الكود والبيانات على GitHub. أي تصحيح بيتراجع قبل النشر، ومفيش نشر مباشر بدون مراجعة.
        </p>
        <a href={site.repo} target="_blank" rel="noreferrer" className="btn-ghost mt-4 !text-[12px]">
          <IconGithub size={15} /> المشروع على GitHub
        </a>
      </section>

      <p className="mt-10 text-[12px] text-muted">
        <Link href="/suggest/" className="text-electric hover:underline">عندك تصحيح أو اقتراح؟</Link>
      </p>
    </div>
  );
}
