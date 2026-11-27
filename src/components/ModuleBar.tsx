import { useEffect, useRef } from 'react';
import { PAGES, type PageId } from '../types/navigation';

interface ModuleBarProps {
  activePage: PageId;
  visitedPages: Set<PageId>;
  onNavigate: (page: PageId) => void;
}

export function ModuleBar({
  activePage,
  visitedPages,
  onNavigate,
}: ModuleBarProps) {
  const activeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    activeBtnRef.current?.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest',
    });
  }, [activePage]);

  return (
    <div className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <nav
          aria-label="Daftar modul eksplorasi"
          className="flex items-center gap-1 overflow-x-auto no-scrollbar py-1.5"
        >
          {PAGES.map((page) => {
            const isActive = activePage === page.id;
            const isVisited = visitedPages.has(page.id);
            return (
              <button
                key={page.id}
                ref={isActive ? activeBtnRef : undefined}
                type="button"
                onClick={() => onNavigate(page.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`px-2.5 sm:px-3 py-2 rounded-lg text-xs sm:text-[13px] whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600 ${
                  isActive
                    ? 'bg-blue-700 text-white font-semibold'
                    : isVisited
                    ? 'text-slate-800 hover:bg-slate-100 font-medium'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 font-medium'
                }`}
              >
                <span
                  className={`tabular-nums text-[11px] font-mono ${
                    isActive ? 'text-blue-200' : 'text-slate-500'
                  }`}
                >
                  {String(page.order).padStart(2, '0')}
                </span>
                <span>{page.shortLabel}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
