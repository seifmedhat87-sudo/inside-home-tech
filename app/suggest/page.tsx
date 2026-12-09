'use client';
import { useState } from 'react';
import { site } from '@/data/site';
import { repo } from '@/lib/repo';
import { IconGithub } from '@/components/ui/icons';

export default function SuggestPage() {
  const [kind, setKind] = useState<'device' | 'correction'>('device');
  const [name, setName] = useState('');
  const [device, setDevice] = useState('');
  const [notes, setNotes] = useState('');
  const devices = repo.listDevices();

  const title = kind === 'device' ? `اقتراح جهاز: ${name || 'جهاز جديد'}` : `تصحيح معلومة: ${name || device}`;
  const body = [
    kind === 'device' ? '### جهاز مقترح' : '### تصحيح معلومة',
    `**الاسم:** ${name}`,
    device ? `**الجهاز:** ${device}` : '',
    '',
    '**التفاصيل:**',
    notes || '(اكتب التفاصيل هنا)',
    '',
    '---',
    `أُرسل من ${site.nameAr}`,
  ]
    .filter(Boolean)
    .join('\n');

  const href = `${site.issues}?title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}&labels=${kind === 'device' ? 'suggestion' : 'correction'}`;

  return (
    <div className="mx-auto max-w-2xl px-4 pb-24 pt-28 sm:px-6">
      <p className="label">اقتراح</p>
      <h1 className="mt-2 font-display text-[clamp(2rem,4vw,2.8rem)] font-semibold text-paper">إيه الجهاز اللي نفسه تشوفه؟</h1>
      <p className="mt-3 text-[14px] leading-7 text-paper/60">
        كل جهاز جديد بيبدأ باقتراح. لو لقيت معلومة غلط، استخدم نفس النموذج واختار «تصحيح». الطلب بيتفتح على GitHub عشان يفضل متتبع ومتراجع قبل النشر.
      </p>

      <div className="mt-8 space-y-5 rounded-2xl border border-white/10 bg-white/[0.02] p-5">
        <div className="grid grid-cols-2 gap-2">
          {(['device', 'correction'] as const).map((k) => (
            <button
              key={k}
              onClick={() => setKind(k)}
              className={`rounded-xl border px-3 py-2 text-[12px] transition ${kind === k ? 'border-electric bg-electric/10 text-paper' : 'border-white/10 text-paper/60 hover:border-white/25'}`}
            >
              {k === 'device' ? 'اقترح جهاز' : 'صحّح معلومة'}
            </button>
          ))}
        </div>

        <label className="block">
          <span className="label">{kind === 'device' ? 'اسم الجهاز' : 'المعلومة الغلط'}</span>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={kind === 'device' ? 'مثال: ميكروويف، سخان كهربائي' : 'مثال: قدرة الضاغط في صفحة الثلاجة'}
            className="mt-1.5 w-full rounded-xl border border-white/[0.12] bg-ink-950/60 px-3 py-2.5 text-[13px] text-paper outline-none transition focus:border-electric"
          />
        </label>

        <label className="block">
          <span className="label">الجهاز المرتبط (اختياري)</span>
          <select
            value={device}
            onChange={(e) => setDevice(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-white/[0.12] bg-ink-950/60 px-3 py-2.5 text-[13px] text-paper outline-none transition focus:border-electric"
          >
            <option value="">—</option>
            {devices.map((d) => (
              <option key={d.id} value={d.nameAr}>{d.nameAr}</option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="label">تفاصيل</span>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={5}
            placeholder="إيه اللي محتاج يظهر؟ فيه مرجع أو دليل للجهاز؟"
            className="mt-1.5 w-full resize-y rounded-xl border border-white/[0.12] bg-ink-950/60 px-3 py-2.5 text-[13px] leading-6 text-paper outline-none transition focus:border-electric"
          />
        </label>

        <a href={href} target="_blank" rel="noreferrer" className="btn-primary w-full">
          <IconGithub size={16} /> افتح الطلب على GitHub
        </a>
        <p className="text-center text-[11px] text-muted">مفيش تسجيل هنا. GitHub بس عشان الطلب يبقى متتبع.</p>
      </div>
    </div>
  );
}
