type P = { className?: string; size?: number };

const base = (size = 18) => ({ width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const });

export const IconSearch = ({ className, size }: P) => (
  <svg {...base(size)} className={className}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
);
export const IconStar = ({ className, size }: P) => (
  <svg {...base(size)} className={className}><path d="m12 3 2.7 5.7 6.3.8-4.6 4.3 1.2 6.2-5.6-3-5.6 3 1.2-6.2L3 9.5l6.3-.8z" /></svg>
);
export const IconClose = ({ className, size }: P) => (
  <svg {...base(size)} className={className}><path d="M6 6l12 12M18 6L6 18" /></svg>
);
export const IconLayers = ({ className, size }: P) => (
  <svg {...base(size)} className={className}><path d="m12 3 9 5-9 5-9-5z" /><path d="m3 13 9 5 9-5" /></svg>
);
export const IconCube = ({ className, size }: P) => (
  <svg {...base(size)} className={className}><path d="M12 2.6 20.5 7v10L12 21.4 3.5 17V7z" /><path d="M3.5 7 12 11.6 20.5 7M12 21.4V11.6" /></svg>
);
export const IconShare = ({ className, size }: P) => (
  <svg {...base(size)} className={className}><circle cx="18" cy="5" r="2.6" /><circle cx="6" cy="12" r="2.6" /><circle cx="18" cy="19" r="2.6" /><path d="m8.3 10.8 7.4-4.3M8.3 13.2l7.4 4.3" /></svg>
);
export const IconCamera = ({ className, size }: P) => (
  <svg {...base(size)} className={className}><path d="M4 8h3l1.6-2h6.8L17 8h3v11H4z" /><circle cx="12" cy="13.4" r="3.2" /></svg>
);
export const IconExpand = ({ className, size }: P) => (
  <svg {...base(size)} className={className}><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /></svg>
);
export const IconReset = ({ className, size }: P) => (
  <svg {...base(size)} className={className}><path d="M4 10a8 8 0 1 1 2.4 7.4" /><path d="M4 4v6h6" /></svg>
);
export const IconPlay = ({ className, size }: P) => (
  <svg {...base(size)} className={className}><path d="M7 4.5v15l12-7.5z" /></svg>
);
export const IconPause = ({ className, size }: P) => (
  <svg {...base(size)} className={className}><path d="M8 4.5v15M16 4.5v15" /></svg>
);
export const IconArrowLeft = ({ className, size }: P) => (
  <svg {...base(size)} className={className}><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
);
export const IconArrowUpLeft = ({ className, size }: P) => (
  <svg {...base(size)} className={className}><path d="M17 17 7 7M7 17V7h10" /></svg>
);
export const IconCheck = ({ className, size }: P) => (
  <svg {...base(size)} className={className}><path d="m4 12.5 5 5L20 6.5" /></svg>
);
export const IconWarning = ({ className, size }: P) => (
  <svg {...base(size)} className={className}><path d="M12 3.5 21 19H3z" /><path d="M12 9.5v4M12 16.5h.01" /></svg>
);
export const IconGithub = ({ className, size }: P) => (
  <svg width={size ?? 18} height={size ?? 18} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.85-2.34 4.7-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
  </svg>
);
export const IconHeat = ({ className, size }: P) => (
  <svg {...base(size)} className={className}><path d="M12 3s4 4.2 4 8a4 4 0 0 1-8 0c0-1.4.6-2.6 1.3-3.6" /><path d="M12 21a5 5 0 0 0 5-5" /></svg>
);
export const IconBolt = ({ className, size }: P) => (
  <svg {...base(size)} className={className}><path d="M13 2 4.5 13.5H11l-1 8.5 9-12h-6.5z" /></svg>
);
export const IconDrop = ({ className, size }: P) => (
  <svg {...base(size)} className={className}><path d="M12 3s6 6.2 6 10.4A6 6 0 0 1 6 13.4C6 9.2 12 3 12 3Z" /></svg>
);
export const IconWind = ({ className, size }: P) => (
  <svg {...base(size)} className={className}><path d="M3 8h11a3 3 0 1 0-3-3M3 16h13a3 3 0 1 1-3 3M3 12h7" /></svg>
);
