import { useEffect } from 'react';
import { X, Info } from 'lucide-react';

export interface PlaceholderNotice {
  title: string;
  message: string;
  fieldHint: string;
}

interface PlaceholderInfoModalProps {
  notice: PlaceholderNotice | null;
  onClose: () => void;
}

export function PlaceholderInfoModal({ notice, onClose }: PlaceholderInfoModalProps) {
  useEffect(() => {
    if (!notice) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [notice, onClose]);

  if (!notice) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="placeholder-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm"
      />
      <div className="relative z-10 w-full max-w-md rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-violet-500/30 p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-violet-700 dark:text-violet-300">
              <Info className="h-5 w-5" />
            </div>
            <h3
              id="placeholder-modal-title"
              className="font-display text-lg font-bold text-slate-900 dark:text-white"
            >
              {notice.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close notice"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {notice.message}
        </p>

        <div className="mt-4 rounded-xl bg-slate-100 dark:bg-slate-950/80 border border-slate-200/80 dark:border-violet-500/20 p-3">
          <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
            Editable config in src/data/portfolioData.ts
          </p>
          <p className="mt-1 font-mono text-xs text-violet-700 dark:text-violet-300 break-all">
            {notice.fieldHint}
          </p>
        </div>

        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl px-5 py-2.5 text-sm font-semibold text-white gradient-button focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
}
