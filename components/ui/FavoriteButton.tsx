'use client';
import { usePrefs } from '@/stores/prefs';
import { IconStar } from './icons';

export function FavoriteButton({ deviceId, className = '' }: { deviceId: string; className?: string }) {
  const favorites = usePrefs((s) => s.favorites);
  const toggle = usePrefs((s) => s.toggleFavorite);
  const saved = favorites.includes(deviceId);
  return (
    <button
      onClick={() => toggle(deviceId)}
      aria-pressed={saved}
      aria-label={saved ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}
      className={`icon-btn ${saved ? '!border-spark/50 !text-spark' : ''} ${className}`}
    >
      <IconStar size={17} className={saved ? 'fill-spark/80' : ''} />
    </button>
  );
}
