import { useState } from 'react';
import { CheckSquare, Square } from 'lucide-react';
import { PageFooterNav } from '../components/PageFooterNav';
import type { PageId } from '../types/navigation';

interface SummaryPageProps {
  onNavigate: (page: PageId) => void;
}

const REFLECTION_ITEMS = [
  'Saya memahami bahwa koordinat titik pada lingkaran satuan adalah P(cos θ, sin θ).',
  'Saya dapat menjelaskan tanda positif dan negatif sinus serta kosinus di Kuadran I–IV berdasarkan posisi x dan y.',
  'Saya memahami bahwa sudut 0°, 90°, 180°, 270°, dan 360° terletak pada sumbu koordinat, bukan di dalam kuadran.',
  'Saya dapat menghubungkan posisi sudut pada lingkaran satuan dengan baris tabel nilai dan kurva grafik y = sin θ serta y = cos θ.',
  'Saya dapat menentukan nilai sinus dan kosinus sudut > 90° dan sudut berelasi (180° − α, 180° + α, 360° − α).',
  'Saya dapat menjelaskan alasan matematis di balik tanda dan nilai fungsi berdasarkan koordinat titik P pada lingkaran.',
];

export function SummaryPage({ onNavigate }: SummaryPageProps) {
  const [checkedItems, setCheckedItems] = useState<Set<number>>(new Set());

  const toggleItem = (idx: number) => {
    setCheckedItems((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <p className="text-xs font-semibold text-blue-700">
          Tahap 08 · Rangkuman &amp; Refleksi 1 Pertemuan (~5 menit)
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
          Rangkuman Konsep Sinus dan Kosinus (0°–360°)
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
          Tinjau kembali seluruh konsep utama untuk mencapai Tujuan Pembelajaran 1 dan 2: hubungan
          lingkaran satuan, tabel nilai, grafik sinus–kosinus, sudut batas, dan sudut berelasi.
        </p>
      </div>

      {/* Core Concept Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* 1. P = (cos theta, sin theta) */}
        <section className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 space-y-4">
          <div className="flex items-start justify-between gap-3 sm:gap-4">
            <div className="space-y-1.5">
              <h2 className="text-base font-bold text-slate-900">
                1. Koordinat Titik <span className="math-var">P</span> = (cos <span className="math-var">θ</span>, sin <span className="math-var">θ</span>)
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Pada lingkaran berjari-jari 1 dengan pusat (0, 0), posisi setiap titik{' '}
                <span className="math-var font-semibold">P</span> ditentukan oleh{' '}
                <strong className="text-blue-700">x = cos θ</strong> dan{' '}
                <strong className="text-violet-700">y = sin θ</strong>.
              </p>
            </div>
            <svg viewBox="0 0 110 110" className="w-20 h-20 sm:w-24 sm:h-24 shrink-0" aria-hidden="true">
              <line x1="10" y1="55" x2="100" y2="55" stroke="#94A3B8" strokeWidth="1" />
              <line x1="55" y1="10" x2="55" y2="100" stroke="#94A3B8" strokeWidth="1" />
              <circle cx="55" cy="55" r="36" fill="none" stroke="#64748B" strokeWidth="1.5" />
              <line x1="55" y1="55" x2="82" y2="55" stroke="#1D4ED8" strokeWidth="2.5" />
              <line x1="82" y1="55" x2="82" y2="31" stroke="#6D28D9" strokeWidth="2.5" />
              <line x1="55" y1="55" x2="82" y2="31" stroke="#0F172A" strokeWidth="1.75" />
              <circle cx="82" cy="31" r="4" fill="#1D4ED8" />
            </svg>
          </div>
          <div className="bg-slate-50 rounded-xl p-3.5 text-xs sm:text-sm math-eq text-slate-800">
            cos θ = x (jarak mendatar) · sin θ = y (tinggi vertikal) · −1 ≤ cos θ, sin θ ≤ 1
          </div>
        </section>

        {/* 2. Tanda Sinus dan Kosinus */}
        <section className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 space-y-4">
          <div className="flex items-start justify-between gap-3 sm:gap-4">
            <div className="space-y-1.5">
              <h2 className="text-base font-bold text-slate-900">
                2. Tanda Kosinus &amp; Sinus di Kuadran I–IV
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Tanda cos dan sin langsung mengikuti letak titik terhadap sumbu koordinat:{' '}
                <strong className="text-blue-700">x positif di kanan</strong>,{' '}
                <strong className="text-violet-700">y positif di atas</strong>.
              </p>
            </div>
            <svg viewBox="0 0 110 110" className="w-20 h-20 sm:w-24 sm:h-24 shrink-0" aria-hidden="true">
              <rect x="10" y="10" width="90" height="90" rx="8" fill="#F8FAFC" stroke="#CBD5E1" />
              <line x1="10" y1="55" x2="100" y2="55" stroke="#64748B" strokeWidth="1.2" />
              <line x1="55" y1="10" x2="55" y2="100" stroke="#64748B" strokeWidth="1.2" />
              <text x="77" y="34" textAnchor="middle" className="text-[9px] font-bold fill-blue-700">cos +, sin +</text>
              <text x="32" y="34" textAnchor="middle" className="text-[9px] font-bold fill-violet-700">cos −, sin +</text>
              <text x="32" y="80" textAnchor="middle" className="text-[9px] font-bold fill-slate-700">cos −, sin −</text>
              <text x="77" y="80" textAnchor="middle" className="text-[9px] font-bold fill-blue-700">cos +, sin −</text>
            </svg>
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs sm:text-sm text-slate-700 pt-1">
            <div>Kuadran I: (+, +) → cos +, sin +</div>
            <div>Kuadran II: (−, +) → cos −, sin +</div>
            <div>Kuadran III: (−, −) → cos −, sin −</div>
            <div>Kuadran IV: (+, −) → cos +, sin −</div>
          </div>
        </section>

        {/* 3. Sudut Batas pada Sumbu */}
        <section className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 space-y-3">
          <h2 className="text-base font-bold text-slate-900">
            3. Sudut Batas (0°, 90°, 180°, 270°, 360°)
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Sudut batas terletak tepat di atas sumbu koordinat, sehingga tidak masuk ke dalam kuadran mana pun. Contohnya pada{' '}
            <strong>270°</strong>, titik <span className="math-eq font-semibold">P(0, -1)</span> berada di sumbu y negatif sehingga{' '}
            <strong className="text-blue-700">cos 270° = 0</strong> dan{' '}
            <strong className="text-violet-700">sin 270° = -1</strong>.
          </p>
          <div className="flex flex-wrap gap-2 text-xs sm:text-sm math-eq text-slate-800 bg-slate-50 p-3.5 rounded-xl">
            <span>0°:(1,0)</span>
            <span>·</span>
            <span>90°:(0,1)</span>
            <span>·</span>
            <span>180°:(-1,0)</span>
            <span>·</span>
            <span>270°:(0,-1)</span>
            <span>·</span>
            <span>360°:(1,0)</span>
          </div>
        </section>

        {/* 4. Keterhubungan Lingkaran, Tabel, dan Grafik */}
        <section className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 space-y-3">
          <div className="flex items-start justify-between gap-3 sm:gap-4">
            <div className="space-y-1.5">
              <h2 className="text-base font-bold text-slate-900">
                4. Lingkaran Satuan, Tabel &amp; Grafik
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Ketiganya menggambarkan hal yang sama: titik (x, y) pada lingkaran, pasangan nilai
                pada baris tabel, serta kurva gelombang{' '}
                <span className="math-eq font-semibold">y = cos θ</span> dan{' '}
                <span className="math-eq font-semibold">y = sin θ</span>.
              </p>
            </div>
            <svg viewBox="0 0 110 70" className="w-20 h-14 sm:w-24 sm:h-16 shrink-0" aria-hidden="true">
              <line x1="8" y1="35" x2="102" y2="35" stroke="#94A3B8" strokeWidth="1" />
              <polyline
                fill="none"
                stroke="#6D28D9"
                strokeWidth="2.5"
                strokeLinecap="round"
                points={Array.from({ length: 37 }, (_, i) => {
                  const deg = i * 10;
                  const x = 10 + (deg / 360) * 90;
                  const y = 35 - Math.sin((deg * Math.PI) / 180) * 23;
                  return `${x.toFixed(1)},${y.toFixed(1)}`;
                }).join(' ')}
              />
              <polyline
                fill="none"
                stroke="#1D4ED8"
                strokeWidth="2"
                strokeDasharray="3 2"
                strokeLinecap="round"
                points={Array.from({ length: 37 }, (_, i) => {
                  const deg = i * 10;
                  const x = 10 + (deg / 360) * 90;
                  const y = 35 - Math.cos((deg * Math.PI) / 180) * 23;
                  return `${x.toFixed(1)},${y.toFixed(1)}`;
                }).join(' ')}
              />
            </svg>
          </div>
          <div className="flex flex-wrap gap-4 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('tabelgrafik')}
              className="text-xs sm:text-sm font-semibold text-blue-700 hover:underline cursor-pointer"
            >
              Buka Tabel &amp; Grafik Terhubung →
            </button>
          </div>
        </section>
      </div>

      {/* 5. Sudut Berelasi Full Width Card */}
      <section className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <h2 className="text-base font-bold text-slate-900">
            5. Sudut Berelasi (Simetri Pencerminan dari Sudut Acuan α)
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('berelasi')}
            className="text-xs sm:text-sm font-semibold text-blue-700 hover:underline cursor-pointer"
          >
            Eksplorasi Ulang Simetri →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="bg-slate-50 rounded-xl p-4 space-y-1.5">
            <div className="font-bold text-slate-900">180° − α (Kuadran II)</div>
            <div className="text-xs text-slate-600">Cermin terhadap sumbu Y: (−x, y)</div>
            <div className="math-eq text-xs sm:text-sm text-slate-800 pt-1.5 space-y-0.5">
              <div>cos(180° − α) = −cos α</div>
              <div>sin(180° − α) = +sin α</div>
            </div>
          </div>

          <div className="bg-slate-50 rounded-xl p-4 space-y-1.5">
            <div className="font-bold text-slate-900">180° + α (Kuadran III)</div>
            <div className="text-xs text-slate-600">Cermin melalui titik asal: (−x, −y)</div>
            <div className="math-eq text-xs sm:text-sm text-slate-800 pt-1.5 space-y-0.5">
              <div>cos(180° + α) = −cos α</div>
              <div>sin(180° + α) = −sin α</div>
            </div>
          </div>

          <div className="bg-slate-50 rounded-xl p-4 space-y-1.5">
            <div className="font-bold text-slate-900">360° − α (Kuadran IV)</div>
            <div className="text-xs text-slate-600">Cermin terhadap sumbu X: (x, −y)</div>
            <div className="math-eq text-xs sm:text-sm text-slate-800 pt-1.5 space-y-0.5">
              <div>cos(360° − α) = +cos α</div>
              <div>sin(360° − α) = −sin α</div>
            </div>
          </div>
        </div>
      </section>

      {/* Refleksi Diri Siswa */}
      <section className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Refleksi Pencapaian Tujuan Pembelajaran (TP 1 &amp; TP 2)
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              Tandai pernyataan yang sudah kamu kuasai setelah mengikuti pembelajaran hari ini.
            </p>
          </div>
          <span className="text-xs sm:text-sm font-semibold text-blue-700 tabular-nums">
            {checkedItems.size} dari {REFLECTION_ITEMS.length} tercapai
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {REFLECTION_ITEMS.map((text, idx) => {
            const checked = checkedItems.has(idx);
            return (
              <button
                key={idx}
                type="button"
                onClick={() => toggleItem(idx)}
                className={`text-left p-4 rounded-xl border flex items-start gap-3 transition-colors cursor-pointer ${
                  checked
                    ? 'bg-blue-50/70 border-blue-400 text-slate-900'
                    : 'bg-slate-50/60 border-slate-200 text-slate-700 hover:bg-white hover:border-slate-300'
                }`}
              >
                {checked ? (
                  <CheckSquare className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" />
                ) : (
                  <Square className="w-5 h-5 text-slate-500 shrink-0 mt-0.5" />
                )}
                <span className="text-sm leading-snug">{text}</span>
              </button>
            );
          })}
        </div>
      </section>

      <PageFooterNav currentPage="rangkuman" onNavigate={onNavigate} />
    </div>
  );
}
