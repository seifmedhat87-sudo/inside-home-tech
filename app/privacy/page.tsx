import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'سياسة الخصوصية',
  description: 'المنصة مش بتجمع بيانات شخصية. المفضلة والاقتراحات محلية في المتصفح.',
  alternates: { canonical: '/privacy/' },
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 pb-24 pt-28 sm:px-6">
      <p className="label">الخصوصية</p>
      <h1 className="mt-2 font-display text-[clamp(1.9rem,4vw,2.6rem)] font-semibold text-paper">مفيش حساب، ومفيش تتبع</h1>
      <div className="mt-6 space-y-5 text-[14px] leading-8 text-paper/70">
        <p>المنصة مش بتطلب تسجيل، ومش بتجمع بيانات شخصية، ومش بتستخدم كوكيز تتبع أو إعلانات.</p>
        <p>
          المفضلة والأجهزة اللي شوفتها مؤخرًا بتتخزن في <strong className="text-paper">متصفحك</strong> (localStorage) على جهازك. مش بتروح لأي سيرفر، وبتمسحها بنفسك من إعدادات المتصفح.
        </p>
        <p>
          الاقتراحات والتصحيحات بتتبعت كطلب على GitHub، وساعتها المحتوى اللي بتكتبه بيبقى ظاهر للعامة على GitHub حسب سياسة الخصوصية بتاعتهم.
        </p>
        <p>مفيش تحليلات سلوكية، ومفيش مشاركة بيانات مع أطراف تالتة.</p>
        <p className="text-[12px] text-muted">آخر تحديث: ديسمبر ٢٠٢٦.</p>
      </div>
    </div>
  );
}
