'use client';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { repo } from '@/lib/repo';
import type { Device, RiskLevel } from '@/types';
import { IconCheck, IconWarning, IconArrowUpLeft } from '@/components/ui/icons';

const KEY = 'iht-studio-v1';

type Drafts = Record<string, Device>;

export default function AdminPage() {
  const source = repo.listDevices();
  const [drafts, setDrafts] = useState<Drafts>({});
  const [slug, setSlug] = useState(source[0]?.slug ?? '');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setDrafts(JSON.parse(raw) as Drafts);
    } catch {
      /* ignore corrupt drafts */
    }
  }, []);

  const device = drafts[slug] ?? source.find((d) => d.slug === slug)!;

  const persist = (next: Drafts) => {
    setDrafts(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
      setSaved(true);
      setTimeout(() => setSaved(false), 1500);
    } catch {
      /* storage full or blocked */
    }
  };

  const patch = (updater: (d: Device) => Device) => {
    if (!device) return;
    const next = updater(structuredClone(device));
    persist({ ...drafts, [slug]: next });
  };

  const checks = useMemo(() => {
    if (!device) return [];
    return [
      { label: '10 مكونات على الأقل', ok: device.components.length >= 10, value: device.components.length },
      { label: '6 نقاط تفاعلية', ok: device.hotspots.length >= 6, value: device.hotspots.length },
      { label: '5 مراحل تشغيل', ok: device.stages.length >= 5, value: device.stages.length },
      { label: '4 طبقات عرض', ok: device.layers.length >= 4, value: device.layers.length },
      { label: '3 سيناريوهات أعطال', ok: device.faults.length >= 3, value: device.faults.length },
      { label: 'كل عطل له إجراء واضح', ok: device.faults.every((f) => f.adviceAr.length > 20), value: device.faults.filter((f) => f.adviceAr.length > 20).length },
      { label: 'كل مكوّن مربوط بـ Mesh', ok: device.components.every((c) => Boolean(c.meshName)), value: device.components.length },
    ];
  }, [device]);

  const exportJson = () => {
    if (!device) return;
    const blob = new Blob([JSON.stringify(device, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${device.slug}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  if (!device) {
    return <div className="mx-auto max-w-3xl px-4 pt-28 text-[13px] text-muted">مفيش أجهزة.</div>;
  }

  return (
    <div className="mx-auto max-w-6xl px-4 pb-24 pt-28 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="label">لوحة الإدارة</p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-paper">استوديو المحتوى</h1>
          <p className="mt-2 max-w-xl text-[12px] leading-6 text-paper/55">
            تحرير محلي لبيانات الجهاز، معاينة، وتصدير JSON. التعديلات بتتحفظ في المتصفح ده بس — النشر بيتم بمراجعة الملف المصدّر قبل الرفع.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button onClick={exportJson} className="btn-ghost !text-[12px]">تصدير JSON</button>
          <button
            onClick={() => {
              const next = { ...drafts };
              delete next[slug];
              persist(next);
            }}
            className="btn-ghost !text-[12px]"
          >
            رجوع للأصل
          </button>
          <Link href={`/devices/${device.slug}/`} className="btn-primary !text-[12px]">
            معاينة <IconArrowUpLeft size={13} />
          </Link>
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[220px_1fr]">
        <aside className="space-y-1.5">
          <p className="label mb-2">الأجهزة</p>
          {source.map((d) => (
            <button
              key={d.id}
              onClick={() => setSlug(d.slug)}
              className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-[12px] transition ${slug === d.slug ? 'border-electric/50 bg-electric/10 text-paper' : 'border-white/[0.08] text-paper/60 hover:border-white/20'}`}
            >
              {d.nameAr}
              <span className={`rounded-full px-1.5 py-0.5 text-[9px] ${drafts[d.slug] ? 'bg-spark/20 text-spark' : 'bg-white/5 text-muted'}`}>
                {drafts[d.slug] ? 'مسودة' : 'منشور'}
              </span>
            </button>
          ))}
          <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.02] p-3">
            <p className="label mb-2">فحص الجودة</p>
            <ul className="space-y-1.5">
              {checks.map((c) => (
                <li key={c.label} className="flex items-center gap-2 text-[11px]">
                  {c.ok ? <IconCheck size={13} className="text-mech" /> : <IconWarning size={13} className="text-spark" />}
                  <span className={c.ok ? 'text-paper/60' : 'text-spark'}>{c.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <div className="space-y-6">
          <section className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
            <div className="flex items-center justify-between">
              <p className="label">بيانات الجهاز</p>
              {saved && <span className="text-[10px] text-mech">اتحفظ</span>}
            </div>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <label className="block">
                <span className="text-[10px] text-muted">الاسم العربي</span>
                <input
                  value={device.nameAr}
                  onChange={(e) => patch((d) => ({ ...d, nameAr: e.target.value }))}
                  className="mt-1 w-full rounded-lg border border-white/[0.12] bg-ink-950/60 px-3 py-2 text-[12px] text-paper outline-none focus:border-electric"
                />
              </label>
              <label className="block">
                <span className="text-[10px] text-muted">الاسم الإنجليزي</span>
                <input
                  value={device.nameEn}
                  onChange={(e) => patch((d) => ({ ...d, nameEn: e.target.value }))}
                  className="mt-1 w-full rounded-lg border border-white/[0.12] bg-ink-950/60 px-3 py-2 text-[12px] text-paper outline-none focus:border-electric"
                />
              </label>
              <label className="block sm:col-span-2">
                <span className="text-[10px] text-muted">الوصف</span>
                <textarea
                  value={device.summaryAr}
                  rows={3}
                  onChange={(e) => patch((d) => ({ ...d, summaryAr: e.target.value }))}
                  className="mt-1 w-full resize-y rounded-lg border border-white/[0.12] bg-ink-950/60 px-3 py-2 text-[12px] leading-6 text-paper outline-none focus:border-electric"
                />
              </label>
              <label className="block">
                <span className="text-[10px] text-muted">الحالة</span>
                <select
                  value={device.status}
                  onChange={(e) => patch((d) => ({ ...d, status: e.target.value as Device['status'] }))}
                  className="mt-1 w-full rounded-lg border border-white/[0.12] bg-ink-950/60 px-3 py-2 text-[12px] text-paper outline-none focus:border-electric"
                >
                  <option value="published">منشور</option>
                  <option value="draft">مسودة</option>
                </select>
              </label>
              <label className="block">
                <span className="text-[10px] text-muted">الإصدار</span>
                <input
                  value={device.version}
                  onChange={(e) => patch((d) => ({ ...d, version: e.target.value }))}
                  className="mt-1 w-full rounded-lg border border-white/[0.12] bg-ink-950/60 px-3 py-2 text-[12px] text-paper outline-none focus:border-electric"
                />
              </label>
            </div>
          </section>

          <section className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
            <p className="label">المكونات وربط الـ Mesh</p>
            <div className="mt-3 max-h-[420px] space-y-2 overflow-y-auto pr-1">
              {device.components.map((c, i) => (
                <div key={c.id} className="rounded-xl border border-white/[0.08] bg-ink-950/40 p-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-chill">{c.meshName}</span>
                    <input
                      value={c.nameAr}
                      onChange={(e) => patch((d) => ({ ...d, components: d.components.map((x, xi) => (xi === i ? { ...x, nameAr: e.target.value } : x)) }))}
                      className="min-w-[120px] flex-1 rounded-lg border border-white/[0.12] bg-ink-950/60 px-2 py-1 text-[12px] text-paper outline-none focus:border-electric"
                    />
                    <select
                      value={c.riskLevel}
                      onChange={(e) => patch((d) => ({ ...d, components: d.components.map((x, xi) => (xi === i ? { ...x, riskLevel: e.target.value as RiskLevel } : x)) }))}
                      className="rounded-lg border border-white/[0.12] bg-ink-950/60 px-2 py-1 text-[11px] text-paper outline-none focus:border-electric"
                    >
                      <option value="low">منخفضة</option>
                      <option value="medium">متوسطة</option>
                      <option value="high">عالية</option>
                    </select>
                  </div>
                  <textarea
                    value={c.descriptionAr}
                    rows={2}
                    onChange={(e) => patch((d) => ({ ...d, components: d.components.map((x, xi) => (xi === i ? { ...x, descriptionAr: e.target.value } : x)) }))}
                    className="mt-2 w-full resize-y rounded-lg border border-white/[0.12] bg-ink-950/60 px-2 py-1.5 text-[11px] leading-5 text-paper/80 outline-none focus:border-electric"
                  />
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
            <p className="label">الطبقات والمراحل</p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <ul className="space-y-1">
                {device.layers.map((l) => (
                  <li key={l.id} className="flex items-center justify-between text-[11px] text-paper/60">
                    {l.labelAr}
                    <span className="font-mono text-[9px] text-muted">{l.type}</span>
                  </li>
                ))}
              </ul>
              <ul className="space-y-1">
                {device.stages.map((s) => (
                  <li key={s.id} className="flex items-center justify-between text-[11px] text-paper/60">
                    {s.titleAr}
                    <span className="font-mono text-[9px] text-muted">{s.activeComponents.length} مكوّن</span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-4 text-[11px] leading-6 text-muted">
              رفع نماذج GLB وربط كل Mesh من الواجهة محتاج باك-إند (تخزين ملفات + قاعدة بيانات). دلوقتي الربط بيتم بملف بيانات الجهاز + اسم الـ Mesh، والمسار موثّق في README.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
