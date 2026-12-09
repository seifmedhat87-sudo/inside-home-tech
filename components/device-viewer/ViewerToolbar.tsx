'use client';
import { useState } from 'react';
import { useViewer, type Quality } from '@/stores/viewer';
import { LayersPanel } from './LayersPanel';
import { IconLayers, IconCube, IconReset, IconExpand, IconCamera, IconShare, IconClose, IconBolt, IconCheck } from '@/components/ui/icons';
import type { Device } from '@/types';

const QUALITY_LABEL: Record<Quality, string> = { auto: 'تلقائي', high: 'عالي', medium: 'متوسط', low: 'اقتصادي' };
const QUALITY_ORDER: Quality[] = ['auto', 'high', 'medium', 'low'];

export function ViewerToolbar({ device }: { device: Device }) {
  const [panel, setPanel] = useState<'layers' | 'explode' | null>(null);
  const [copied, setCopied] = useState(false);
  const explode = useViewer((s) => s.explode);
  const setExplode = useViewer((s) => s.setExplode);
  const xray = useViewer((s) => s.xray);
  const toggleXray = useViewer((s) => s.toggleXray);
  const doorOpen = useViewer((s) => s.doorOpen);
  const toggleDoor = useViewer((s) => s.toggleDoor);
  const power = useViewer((s) => s.power);
  const togglePower = useViewer((s) => s.togglePower);
  const labels = useViewer((s) => s.labels);
  const toggleLabels = useViewer((s) => s.toggleLabels);
  const quality = useViewer((s) => s.quality);
  const setQuality = useViewer((s) => s.setQuality);
  const flyTo = useViewer((s) => s.flyTo);
  const reset = useViewer((s) => s.reset);

  const snapshot = () => {
    const canvas = document.querySelector<HTMLCanvasElement>('#device-stage canvas');
    if (!canvas) return;
    const url = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = `inside-home-tech-${device.slug}.png`;
    a.click();
  };

  const share = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: `${device.nameAr} — Inside Home Tech`, url });
        return;
      } catch {
        /* fall through to copy */
      }
    }
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  const fullscreen = () => {
    const el = document.getElementById('device-stage');
    if (!el) return;
    if (document.fullscreenElement) void document.exitFullscreen();
    else void el.requestFullscreen?.();
  };

  return (
    <div className="pointer-events-none absolute bottom-2 left-1/2 z-30 flex -translate-x-1/2 flex-row items-center gap-1.5 lg:bottom-auto lg:left-3 lg:top-20 lg:translate-x-0 lg:flex-col lg:items-start">
      <div className="pointer-events-auto flex flex-row items-center gap-1 rounded-2xl border border-white/10 bg-ink-950/70 p-1.5 backdrop-blur-xl lg:flex-col lg:gap-1.5">
        <button onClick={() => setPanel(panel === 'layers' ? null : 'layers')} className={`icon-btn ${panel === 'layers' ? '!border-electric !text-electric' : ''}`} aria-label="الطبقات" title="الطبقات">
          <IconLayers size={16} />
        </button>
        <button onClick={() => setPanel(panel === 'explode' ? null : 'explode')} className={`icon-btn ${explode > 0.01 ? '!border-electric !text-electric' : ''}`} aria-label="تفكيك" title="تفكيك">
          <IconCube size={16} />
        </button>
        <button onClick={toggleXray} className={`icon-btn ${xray ? '!border-electric !text-electric' : ''}`} aria-label="أشعة" title="أشعة">
          <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round">
            <circle cx="12" cy="12" r="8" strokeDasharray="2 3" />
            <path d="M12 4v16M4 12h16" />
          </svg>
        </button>
        <button onClick={toggleDoor} className={`icon-btn ${doorOpen ? '!border-chill !text-chill' : ''}`} aria-label="الباب" title="افتح الباب">
          <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round">
            <path d="M5 3h9v18H5z" /><path d="M14 3l5 2v14l-5 2" />
          </svg>
        </button>
        <button onClick={togglePower} className={`icon-btn ${power ? '!border-spark !text-spark' : ''}`} aria-label="التيار" title="التيار">
          <IconBolt size={16} />
        </button>
        <button onClick={toggleLabels} className={`icon-btn ${labels ? '!border-white/40 !text-paper' : ''}`} aria-label="الأسماء" title="أسماء المكونات">
          <span className="text-[11px] font-semibold">Aa</span>
        </button>
        <span className="mx-1 my-0.5 hidden h-px bg-white/10 lg:block" />
        <button onClick={() => { reset(); flyTo(device.defaultCamera); }} className="icon-btn" aria-label="إعادة الكاميرا" title="إعادة الكاميرا">
          <IconReset size={16} />
        </button>
        <button onClick={snapshot} className="icon-btn hidden lg:inline-flex" aria-label="صورة" title="التقاط صورة">
          <IconCamera size={16} />
        </button>
        <button onClick={share} className="icon-btn hidden lg:inline-flex" aria-label="مشاركة" title="مشاركة">
          {copied ? <IconCheck size={16} className="text-mech" /> : <IconShare size={16} />}
        </button>
        <button onClick={fullscreen} className="icon-btn hidden lg:inline-flex" aria-label="ملء الشاشة" title="ملء الشاشة">
          <IconExpand size={16} />
        </button>
        <button
          onClick={() => setQuality(QUALITY_ORDER[(QUALITY_ORDER.indexOf(quality) + 1) % QUALITY_ORDER.length])}
          className="icon-btn hidden w-auto px-1.5 text-[9px] font-semibold lg:inline-flex"
          aria-label="الجودة"
          title={`الجودة: ${QUALITY_LABEL[quality]}`}
        >
          {QUALITY_LABEL[quality]}
        </button>
      </div>

      {panel === 'layers' && (
        <div className="pointer-events-auto absolute bottom-full left-0 mb-2 w-[min(300px,calc(100vw-1.5rem))] rounded-2xl border border-white/[0.12] bg-ink-950/90 p-3 backdrop-blur-xl lg:bottom-auto lg:left-full lg:top-0 lg:mb-0 lg:ml-2">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[11px] text-muted">طبقات العرض</span>
            <button onClick={() => setPanel(null)} className="text-muted hover:text-paper" aria-label="إغلاق">
              <IconClose size={14} />
            </button>
          </div>
          <LayersPanel device={device} />
        </div>
      )}

      {panel === 'explode' && (
        <div className="pointer-events-auto absolute bottom-full left-0 mb-2 w-[min(260px,calc(100vw-1.5rem))] rounded-2xl border border-white/[0.12] bg-ink-950/90 p-4 backdrop-blur-xl lg:bottom-auto lg:left-full lg:top-0 lg:mb-0 lg:ml-2">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[11px] text-muted">مستوى التفكيك</span>
            <button onClick={() => setPanel(null)} className="text-muted hover:text-paper" aria-label="إغلاق">
              <IconClose size={14} />
            </button>
          </div>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={explode}
            onChange={(e) => setExplode(Number(e.target.value))}
            className="w-full accent-electric"
            aria-label="مستوى التفكيك"
          />
          <div className="mt-1 flex justify-between text-[10px] text-muted">
            <span>مجمع</span>
            <span>{Math.round(explode * 100)}%</span>
            <span>مفكك</span>
          </div>
          <div className="mt-3 flex gap-1.5">
            {[0, 0.45, 1].map((v) => (
              <button key={v} onClick={() => setExplode(v)} className="chip !text-[10px] hover:border-electric/50">
                {v === 0 ? 'تجميع' : v === 0.45 ? 'نص' : 'كامل'}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
