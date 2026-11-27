import { useEffect, useState } from 'react';
import { TopNav } from './components/TopNav';
import { ModuleBar } from './components/ModuleBar';
import { HomePage } from './pages/HomePage';
import { UnitCirclePage } from './pages/UnitCirclePage';
import { QuadrantSignsPage } from './pages/QuadrantSignsPage';
import { BoundaryAnglesPage } from './pages/BoundaryAnglesPage';
import { TableGraphPage } from './pages/TableGraphPage';
import { RelatedAnglesPage } from './pages/RelatedAnglesPage';
import { PredictionPage } from './pages/PredictionPage';
import { SummaryPage } from './pages/SummaryPage';
import type { PageId } from './types/navigation';

function getInitialPage(): PageId {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') {
      return 'lingkaran';
    }
  }
  return 'beranda';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(getInitialPage);
  const [visitedPages, setVisitedPages] = useState<Set<PageId>>(
    () => new Set([getInitialPage()])
  );
  const [angle, setAngle] = useState<number>(30);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [angleResetCount, setAngleResetCount] = useState<number>(0);

  // Smooth rotation animation when Play is active
  useEffect(() => {
    if (!isPlaying) return;
    const interval = window.setInterval(() => {
      setAngle((prev) => (prev >= 360 ? 0 : prev + 1));
    }, 35);
    return () => window.clearInterval(interval);
  }, [isPlaying]);

  const handleNavigate = (page: PageId) => {
    setIsPlaying(false);
    setActivePage(page);
    setVisitedPages((prev) => new Set(prev).add(page));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAngleChange = (deg: number) => {
    setIsPlaying(false);
    setAngle(deg);
  };

  const handleResetAngle = () => {
    setIsPlaying(false);
    setAngle(30);
    setAngleResetCount((prev) => prev + 1);
  };

  const handleStartExplore = () => {
    handleNavigate('lingkaran');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900">
      <TopNav
        activePage={activePage}
        onNavigate={handleNavigate}
        onStartExplore={handleStartExplore}
        onResetAngle={handleResetAngle}
      />

      <ModuleBar
        activePage={activePage}
        visitedPages={visitedPages}
        onNavigate={handleNavigate}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {activePage === 'beranda' && (
          <HomePage
            angle={angle}
            onAngleChange={handleAngleChange}
            onStartExplore={handleStartExplore}
            onNavigate={handleNavigate}
          />
        )}

        {activePage === 'lingkaran' && (
          <UnitCirclePage
            angle={angle}
            onAngleChange={handleAngleChange}
            isPlaying={isPlaying}
            onTogglePlay={() => setIsPlaying((prev) => !prev)}
            onReset={handleResetAngle}
            onNavigate={handleNavigate}
          />
        )}

        {activePage === 'kuadran' && (
          <QuadrantSignsPage
            angle={angle}
            onAngleChange={handleAngleChange}
            onNavigate={handleNavigate}
          />
        )}

        {activePage === 'batas' && (
          <BoundaryAnglesPage
            angle={angle}
            onAngleChange={handleAngleChange}
            onNavigate={handleNavigate}
          />
        )}

        {activePage === 'tabelgrafik' && (
          <TableGraphPage
            angle={angle}
            onAngleChange={handleAngleChange}
            isPlaying={isPlaying}
            onTogglePlay={() => setIsPlaying((prev) => !prev)}
            onReset={handleResetAngle}
            onNavigate={handleNavigate}
          />
        )}

        {activePage === 'berelasi' && (
          <RelatedAnglesPage
            onNavigate={handleNavigate}
            resetSignal={angleResetCount}
          />
        )}

        {activePage === 'prediksi' && (
          <PredictionPage onNavigate={handleNavigate} />
        )}

        {activePage === 'rangkuman' && (
          <SummaryPage onNavigate={handleNavigate} />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-600">
          <span>Trigonometri Explorer · Media Pembelajaran Matematika SMA Kelas XI</span>
          <span>Lingkaran Satuan, Tabel, dan Grafik Sinus–Kosinus</span>
        </div>
      </footer>
    </div>
  );
}
