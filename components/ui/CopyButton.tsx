'use client';
import { useState } from 'react';
import { IconCheck, IconShare } from './icons';

export function CopyButton({ value, label = 'انسخ الرابط', className = '' }: { value: string; label?: string; className?: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setDone(true);
          setTimeout(() => setDone(false), 1800);
        } catch {
          setDone(false);
        }
      }}
      className={`btn-ghost !px-4 !py-2 !text-[12px] ${className}`}
    >
      {done ? <IconCheck size={15} /> : <IconShare size={15} />}
      {done ? 'اتنسخ' : label}
    </button>
  );
}
