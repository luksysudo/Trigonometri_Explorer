import type { PageId } from '../types/navigation';

interface TopNavProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  onStartExplore: () => void;
  onResetAngle: () => void;
}

export function TopNav({
  activePage,
  onNavigate,
  onStartExplore,
  onResetAngle,
}: TopNavProps) {
  const navLinks: { id: PageId; label: string; groupIds: PageId[] }[] = [
    { id: 'beranda', label: 'Beranda', groupIds: ['beranda'] },
    {
      id: 'lingkaran',
      label: 'Lingkaran & Kuadran',
      groupIds: ['lingkaran', 'kuadran', 'batas'],
    },
    { id: 'tabelgrafik', label: 'Tabel & Grafik', groupIds: ['tabelgrafik'] },
    { id: 'berelasi', label: 'Sudut Berelasi', groupIds: ['berelasi'] },
    { id: 'prediksi', label: 'Latihan & Rangkuman', groupIds: ['prediksi', 'rangkuman'] },
  ];

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-3 lg:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('beranda')}
          className="text-base sm:text-lg font-bold tracking-tight text-slate-900 hover:text-blue-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 rounded"
        >
          Trigonometri Explorer
        </button>

        {/* Zone 2: 5 concise single-line text nav links (shown from lg 1024px+ to prevent tablet 768px clipping) */}
        <nav
          aria-label="Navigasi utama"
          className="hidden lg:flex items-center gap-6 xl:gap-7 text-sm font-medium"
        >
          {navLinks.map((item) => {
            const isActive = item.groupIds.includes(activePage);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`py-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 ${
                  isActive
                    ? 'text-blue-700 border-blue-700 font-semibold'
                    : 'text-slate-600 border-transparent hover:text-slate-900 hover:border-slate-300'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center shrink-0">
          {activePage === 'beranda' ? (
            <button
              type="button"
              onClick={onStartExplore}
              className="px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              Mulai Eksplorasi
            </button>
          ) : (
            <button
              type="button"
              onClick={onResetAngle}
              className="px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold text-blue-800 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              Reset Sudut
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
