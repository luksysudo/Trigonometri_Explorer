import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PAGES, type PageId } from '../types/navigation';

interface PageFooterNavProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

export function PageFooterNav({ currentPage, onNavigate }: PageFooterNavProps) {
  const idx = PAGES.findIndex((p) => p.id === currentPage);
  const prevPage = idx > 0 ? PAGES[idx - 1] : null;
  const nextPage = idx >= 0 && idx < PAGES.length - 1 ? PAGES[idx + 1] : null;

  return (
    <div className="mt-10 sm:mt-12 pt-6 border-t border-slate-200 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3">
      {prevPage ? (
        <button
          type="button"
          onClick={() => onNavigate(prevPage.id)}
          className="w-full sm:w-auto px-4 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:border-blue-400 hover:text-blue-700 rounded-xl sm:rounded-lg flex items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" />
          <span>{prevPage.shortLabel}</span>
        </button>
      ) : (
        <div className="hidden sm:block" />
      )}

      {nextPage && (
        <button
          type="button"
          onClick={() => onNavigate(nextPage.id)}
          className="w-full sm:w-auto px-4 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-xl sm:rounded-lg flex items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          <span>Lanjut: {nextPage.shortLabel}</span>
          <ArrowRight className="w-4 h-4 shrink-0" />
        </button>
      )}
    </div>
  );
}
