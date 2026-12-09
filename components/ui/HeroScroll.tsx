'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { useScroll, useMotionValueEvent, useReducedMotion } from 'framer-motion';
import { Viewer3D } from '@/components/three/Viewer3D';
import { useViewer } from '@/stores/viewer';
import type { Device } from '@/types';

const CHAPTERS = [
  {
    tag: '01 — الغلاف',
    title: 'كل جهاز بيتفتح',
    body: 'صاج ودهان وعزل. أول طبقة بينك وبين اللي جوّه. اسحب لتحت وشيلها.',
  },
  {
    tag: '02 — الأجزاء',
    title: 'سبعتاشر جزء، لكل واحد وظيفة',
    body: 'الضاغط، المبخر، المكثف، الترموستات. كل قطعة اسمها ومكانها ووظيفتها، ومعاها إيه اللي بيحصل لما تعطب.',
  },
  {
    tag: '03 — الدورة',
    title: 'شوف الطاقة وهي بتتحرك',
    body: 'كهربا، ماء، هوا، حرارة، وغاز تبريد. مسارات حقيقية على الجهاز، وتقدر تخفي أي طبقة.',
  },
];

export function HeroScroll({ device }: { device: Device }) {
  const ref = useRef<HTMLDivElement>(null);
  const [chapter, setChapter] = useState(0);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const setExplode = useViewer((s) => s.setExplode);
  const setLayers = useViewer((s) => s.setLayers);
  const flyTo = useViewer((s) => s.flyTo);
  const reset = useViewer((s) => s.reset);

  useEffect(() => {
    reset();
  }, [reset]);

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    if (reduce) return;
    const next = v < 0.34 ? 0 : v < 0.68 ? 1 : 2;
    if (next !== chapter) {
      setChapter(next);
      if (next === 0) {
        setExplode(0);
        setLayers({});
        flyTo(device.defaultCamera);
      }
      if (next === 1) {
        setExplode(0.62);
        setLayers({ 'l-shell': false });
        flyTo({ position: [1.9, 0.6, 2.4], target: [0, 0.0, 0], fov: 40 });
      }
      if (next === 2) {
        setExplode(0.32);
        setLayers({ 'l-shell': false, 'l-electric': true, 'l-refrigerant': true, 'l-air-cold': true });
        flyTo({ position: [2.6, 0.9, 2.2], target: [0, 0.0, 0], fov: 42 });
      }
    }
    if (!reduce) setExplode(chapter === 0 ? 0 : chapter === 1 ? 0.35 + v * 0.5 : 0.3);
  });

  return (
    <section ref={ref} className="relative h-[280vh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div className="absolute inset-0">
          <Viewer3D device={device} hero />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_10%,transparent,rgba(5,7,12,0.75))]" />

        <div className="relative mx-auto flex h-full max-w-[1400px] flex-col justify-center px-4 sm:px-6">
          <div className="pointer-events-auto max-w-xl">
            <p className="chip !border-electric/30 !bg-electric/10 !text-electric">متحف رقمي للأجهزة المنزلية</p>
            <h1 className="mt-5 font-display text-[clamp(2.4rem,6vw,4.4rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-paper">
              اكتشف ما يحدث
              <br />
              <span className="bg-gradient-to-l from-electric via-chill to-paper bg-clip-text text-transparent">داخل أجهزتك</span>
            </h1>
            <p className="mt-5 max-w-md text-[15px] leading-8 text-paper/65">
              شيل الغلاف، فكّك الجهاز، شغّل التيار، وشوف الكهربا والماء والهواء والحرارة وهم بيمشوا في مساراتهم. من غير تسجيل ومن غير تحميل.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link href={`/devices/${device.slug}/`} className="btn-primary">
                ابدأ الاستكشاف
              </Link>
              <Link href="#how" className="btn-ghost">
                شاهد كيف تعمل
              </Link>
            </div>
          </div>

          <div className="pointer-events-none absolute bottom-24 right-4 left-4 sm:right-6 sm:left-6">
            <div className="max-w-sm rounded-2xl border border-white/10 bg-ink-950/70 p-4 backdrop-blur-md">
              <p className="text-[10px] uppercase tracking-[0.22em] text-electric">{CHAPTERS[chapter].tag}</p>
              <p className="mt-1.5 font-display text-lg font-semibold text-paper">{CHAPTERS[chapter].title}</p>
              <p className="mt-1 text-[12px] leading-6 text-paper/60">{CHAPTERS[chapter].body}</p>
            </div>
          </div>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center">
            <div className="mx-auto h-9 w-[1px] bg-gradient-to-b from-transparent via-electric to-transparent" />
            <p className="mt-1 text-[10px] tracking-[0.3em] text-muted">SCROLL</p>
          </div>
        </div>
      </div>
    </section>
  );
}
