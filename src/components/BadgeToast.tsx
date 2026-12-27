import { useEffect } from 'react';
import { X } from 'lucide-react';
import { BadgeDefinition } from '../types/game';
import { BadgeGlyph, TIER_STYLES } from './BadgeIcon';

export interface ToastNotice {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  icon: string;
  tier: BadgeDefinition['tier'];
}

interface BadgeToastProps {
  notice: ToastNotice | null;
  onDismiss: () => void;
}

export function BadgeToast({ notice, onDismiss }: BadgeToastProps) {
  useEffect(() => {
    if (!notice) return;
    const t = window.setTimeout(onDismiss, 5500);
    return () => window.clearTimeout(t);
  }, [notice, onDismiss]);

  if (!notice) return null;
  const style = TIER_STYLES[notice.tier];

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 top-20 z-50 flex justify-center px-4"
    >
      <div
        className={`pointer-events-auto flex w-full max-w-md items-center gap-3.5 rounded-xl border ${style.border} ${style.bg} px-4 py-3.5 shadow-[0_12px_32px_rgba(0,0,0,0.65)]`}
      >
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border ${style.iconBg}`}
        >
          <BadgeGlyph icon={notice.icon} className={`h-5 w-5 ${style.iconColor}`} />
        </div>
        <div className="min-w-0 flex-1">
          <p className={`text-[10px] font-semibold uppercase tracking-[0.18em] ${style.text}`}>
            {notice.eyebrow}
          </p>
          <p className="font-display truncate text-sm font-semibold text-[#f5f0e6]">
            {notice.title}
          </p>
          <p className="truncate text-xs text-[#c7c0b2]">{notice.subtitle}</p>
        </div>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="cursor-pointer rounded p-1 text-[#8f897d] hover:text-[#f5f0e6]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
