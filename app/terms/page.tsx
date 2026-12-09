import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'شروط الاستخدام',
  description: 'المحتوى للاستكشاف والفهم فقط، ومش دليل صيانة.',
  alternates: { canonical: '/terms/' },
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 pb-24 pt-28 sm:px-6">
      <p className="label">الشروط</p>
      <h1 className="mt-2 font-display text-[clamp(1.9rem,4vw,2.6rem)] font-semibold text-paper">شروط الاستخدام وإخلاء المسؤولية</h1>
      <div className="mt-6 space-y-5 text-[14px] leading-8 text-paper/70">
        <p>المحتوى في المنصة تعليمي وتوضيحي. بيعرض مبدأ العمل والعلاقات بين المكونات، ومش تعليمات صيانة معتمدة لأي جهاز بعينه.</p>
        <p>
          <strong className="text-paper">ممنوع</strong> الاعتماد على المحتوى في فك أو توصيل أو إصلاح أجهزة كهربائية أو دوائر تبريد. أي شغل من النوع ده لازم يتعمل من فني مؤهل وبعد فصل الكهربا.
        </p>
        <p>الأرقام في المحاكاة تقديرية ومبنية على معادلات مبسطة، ومش قياسات معملية. مش بنضمن دقة أي رقم بالنسبة لجهاز معيّن.</p>
        <p>المنصة مش مسؤولة عن أي ضرر ناتج عن استخدام المحتوى في إصلاح أو تعديل جهاز.</p>
        <p>المحتوى مفتوح للمراجعة والتصحيح. أي مساهمة بتتراجع قبل النشر.</p>
        <p className="text-[12px] text-muted">آخر تحديث: ديسمبر ٢٠٢٦.</p>
      </div>
    </div>
  );
}
