import { useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { UnitCircleSVG } from '../components/UnitCircleSVG';
import {
  GuidedDiscoveryCard,
  type DiscoveryPromptItem,
} from '../components/GuidedDiscoveryCard';
import { PageFooterNav } from '../components/PageFooterNav';
import {
  BOUNDARY_ANGLES,
  SPECIAL_ANGLES,
  degToRad,
  getTrigValues,
} from '../utils/trigMath';
import type { PageId } from '../types/navigation';

const THREE_REP_PROMPTS: DiscoveryPromptItem[] = [
  {
    id: 'tg-three-reps',
    title: 'Lingkaran, Tabel & Grafik',
    observePrompt:
      'Klik baris 120° di tabel (atau arahkan penggeser ke 120°), lalu perhatikan posisi titik P pada lingkaran satuan, nilai di tabel, dan titik pada grafik sin serta cos.',
    sampleAngle: 120,
    sampleAngleLabel: 'Sorot 120°',
    question:
      'Bagaimana hubungan antara titik P pada lingkaran satuan, baris tabel, dan grafik pada sudut 120°?',
    options: [
      'Koordinat x = -1/2 adalah cos 120° di tabel dan tinggi kurva biru di grafik; koordinat y = √3/2 adalah sin 120° di tabel dan tinggi kurva ungu di grafik',
      'Baris tabel hanya berlaku untuk sudut di bawah 90°, sedangkan grafik menggunakan rumus yang berbeda',
      'Nilai pada grafik sin θ berasal dari koordinat x pada lingkaran satuan',
    ],
    correctOption:
      'Koordinat x = -1/2 adalah cos 120° di tabel dan tinggi kurva biru di grafik; koordinat y = √3/2 adalah sin 120° di tabel dan tinggi kurva ungu di grafik',
    scaffoldingHint:
      'Periksa angka baris 120° di tabel: x = -1/2 dan y = √3/2. Lalu lihat posisi titik biru (cos 120°) dan titik ungu (sin 120°) pada grafik di atas.',
    reasonFeedback:
      'Tepat! Lingkaran satuan, tabel nilai, dan grafik menyajikan informasi yang sama dalam tiga bentuk: posisi titik (x, y), pasangan angka di baris tabel, dan tinggi kurva terhadap sumbu mendatar.',
  },
  {
    id: 'tg-cos-trend',
    title: 'Pola Kosinus 0° → 90°',
    observePrompt:
      'Amati baris 0°, 30°, 45°, 60°, dan 90° pada tabel sambil melihat kurva biru (cos) yang turun dari 1 ke 0.',
    sampleAngle: 60,
    sampleAngleLabel: 'Sorot 60°',
    question:
      'Mengapa pada tabel dan grafik nilai cos θ turun dari 1 menuju 0 saat θ bergerak dari 0° ke 90°?',
    options: [
      'Karena titik P bergerak ke atas mendekati sumbu y sehingga jarak mendatar x pada lingkaran menyusut dari 1 ke 0',
      'Karena jari-jari lingkaran mengecil dari 1 menjadi 0 saat sudut mendekati 90°',
      'Karena grafik cos θ selalu bernilai negatif setelah melewati 45°',
    ],
    correctOption:
      'Karena titik P bergerak ke atas mendekati sumbu y sehingga jarak mendatar x pada lingkaran menyusut dari 1 ke 0',
    scaffoldingHint:
      'Bandingkan panjang garis mendatar biru (x) pada 0°, 60°, dan 90° di lingkaran satuan.',
    reasonFeedback:
      'Benar! Saat sudut naik dari 0° ke 90°, posisi mendatar x = cos θ bergerak ke kiri menuju sumbu y hingga mencapai 0 di 90°.',
  },
  {
    id: 'tg-peaks-270',
    title: 'Lembah 270° & Puncak 90°',
    observePrompt:
      'Klik baris 270° pada tabel. Perhatikan garis putus-putus ungu dari titik terbawah lingkaran P(0, -1) menuju grafik.',
    sampleAngle: 270,
    sampleAngleLabel: 'Sorot 270°',
    question:
      'Mengapa pada sudut 270° grafik y = sin θ mencapai lembah paling rendah (-1) sementara grafik y = cos θ memotong nol (0)?',
    options: [
      'Karena pada 270° titik P berada di titik terbawah lingkaran yaitu (0, -1), sehingga y = sin 270° = -1 dan x = cos 270° = 0',
      'Karena di Kuadran III nilai sinus selalu bernilai -1 untuk semua sudut',
      'Karena pada 270° sudut kembali ke titik awal (1, 0)',
    ],
    correctOption:
      'Karena pada 270° titik P berada di titik terbawah lingkaran yaitu (0, -1), sehingga y = sin 270° = -1 dan x = cos 270° = 0',
    scaffoldingHint:
      'Baca baris 270° pada tabel: berapa nilai x (cos) dan berapa nilai y (sin)?',
    reasonFeedback:
      'Tepat sekali! Setiap puncak (+1), perpotongan sumbu (0), dan lembah (-1) pada grafik langsung bersesuaian dengan empat titik batas sumbu pada lingkaran satuan.',
  },
  {
    id: 'tg-intersect',
    title: 'Titik Potong Sin & Cos',
    observePrompt:
      'Klik baris 45° dan 225° pada tabel untuk melihat dua titik ketika kurva ungu (sin) dan kurva biru (cos) berpotongan.',
    sampleAngle: 225,
    sampleAngleLabel: 'Sorot 225°',
    question:
      'Apa arti geometris ketika kurva sin θ dan cos θ saling berpotongan pada sudut 45° dan 225°?',
    options: [
      'Pada sudut tersebut koordinat x dan y titik P pada lingkaran bernilai sama persis (√2/2 di 45°, -√2/2 di 225°)',
      'Pada sudut tersebut kedua kurva bernilai 0 pada tabel',
      'Pada sudut tersebut titik P berada tepat di atas sumbu koordinat',
    ],
    correctOption:
      'Pada sudut tersebut koordinat x dan y titik P pada lingkaran bernilai sama persis (√2/2 di 45°, -√2/2 di 225°)',
    scaffoldingHint:
      'Bandingkan kolom cos θ dan sin θ pada baris 45° dan 225° di tabel.',
    reasonFeedback:
      'Tepat! Dua grafik berpotongan saat nilai vertikalnya sama, yaitu ketika x = y pada lingkaran satuan dan kolom cos θ = sin θ pada tabel.',
  },
];

interface TableGraphPageProps {
  angle: number;
  onAngleChange: (deg: number) => void;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onReset: () => void;
  onNavigate: (page: PageId) => void;
}

type TableFilter = 'semua' | 'batas' | 'q1' | 'q2' | 'q3' | 'q4';

export function TableGraphPage({
  angle,
  onAngleChange,
  isPlaying,
  onTogglePlay,
  onReset,
  onNavigate,
}: TableGraphPageProps) {
  const [showSin, setShowSin] = useState(true);
  const [showCos, setShowCos] = useState(true);
  const [filter, setFilter] = useState<TableFilter>('semua');

  const vals = getTrigValues(angle);

  // Unified SVG Geometry: Unit Circle on left, Wave Graph (0..360) on right
  const cy = 158;
  const R = 98;
  const cx = 145;

  const graphX0 = 325;
  const graphWidth = 520;
  const gx = (deg: number) => graphX0 + (deg / 360) * graphWidth;
  const gy = (val: number) => cy - val * R;

  const sinPoints: string[] = [];
  const cosPoints: string[] = [];
  for (let d = 0; d <= 360; d += 2) {
    const rad = degToRad(d);
    sinPoints.push(`${gx(d).toFixed(2)},${gy(Math.sin(rad)).toFixed(2)}`);
    cosPoints.push(`${gx(d).toFixed(2)},${gy(Math.cos(rad)).toFixed(2)}`);
  }

  const sinProgressPoints: string[] = [];
  const cosProgressPoints: string[] = [];
  for (let d = 0; d <= vals.deg; d += 2) {
    const rad = degToRad(d);
    sinProgressPoints.push(`${gx(d).toFixed(2)},${gy(Math.sin(rad)).toFixed(2)}`);
    cosProgressPoints.push(`${gx(d).toFixed(2)},${gy(Math.cos(rad)).toFixed(2)}`);
  }
  if (vals.deg % 2 !== 0) {
    const rad = degToRad(vals.deg);
    sinProgressPoints.push(`${gx(vals.deg).toFixed(2)},${gy(Math.sin(rad)).toFixed(2)}`);
    cosProgressPoints.push(`${gx(vals.deg).toFixed(2)},${gy(Math.cos(rad)).toFixed(2)}`);
  }

  const px = cx + vals.x * R;
  const py = cy - vals.y * R;
  const currentGx = gx(vals.deg);
  const sinGy = gy(vals.sin);
  const cosGy = gy(vals.cos);

  // Prevent sin & cos curve marker labels from overlapping when vertically close
  const markersClose = showSin && showCos && Math.abs(sinGy - cosGy) < 44;
  const sinLabelY = markersClose
    ? sinGy <= cosGy
      ? sinGy - 11
      : sinGy + 17
    : sinGy - 11;
  const cosLabelY = markersClose
    ? cosGy < sinGy
      ? cosGy - 11
      : cosGy + 17
    : cosGy + 17;

  // Mobile-only full-width Graph SVG Geometry (0..360 without clipping)
  const mCy = 95;
  const mR = 60;
  const mGraphX0 = 32;
  const mGraphWidth = 310;
  const mgx = (deg: number) => mGraphX0 + (deg / 360) * mGraphWidth;
  const mgy = (val: number) => mCy - val * mR;

  const mSinPoints: string[] = [];
  const mCosPoints: string[] = [];
  for (let d = 0; d <= 360; d += 3) {
    const rad = degToRad(d);
    mSinPoints.push(`${mgx(d).toFixed(2)},${mgy(Math.sin(rad)).toFixed(2)}`);
    mCosPoints.push(`${mgx(d).toFixed(2)},${mgy(Math.cos(rad)).toFixed(2)}`);
  }

  const mSinProgressPoints: string[] = [];
  const mCosProgressPoints: string[] = [];
  for (let d = 0; d <= vals.deg; d += 3) {
    const rad = degToRad(d);
    mSinProgressPoints.push(`${mgx(d).toFixed(2)},${mgy(Math.sin(rad)).toFixed(2)}`);
    mCosProgressPoints.push(`${mgx(d).toFixed(2)},${mgy(Math.cos(rad)).toFixed(2)}`);
  }
  if (vals.deg % 3 !== 0) {
    const rad = degToRad(vals.deg);
    mSinProgressPoints.push(`${mgx(vals.deg).toFixed(2)},${mgy(Math.sin(rad)).toFixed(2)}`);
    mCosProgressPoints.push(`${mgx(vals.deg).toFixed(2)},${mgy(Math.cos(rad)).toFixed(2)}`);
  }

  const mCurrentGx = mgx(vals.deg);
  const mSinGy = mgy(vals.sin);
  const mCosGy = mgy(vals.cos);
  const mMarkersClose = showSin && showCos && Math.abs(mSinGy - mCosGy) < 28;
  const mSinLabelY = mMarkersClose
    ? mSinGy <= mCosGy
      ? Math.max(34, mSinGy - 9)
      : Math.min(mCy + mR + 8, mSinGy + 14)
    : Math.max(34, mSinGy - 9);
  const mCosLabelY = mMarkersClose
    ? mCosGy < mSinGy
      ? Math.max(34, mCosGy - 9)
      : Math.min(mCy + mR + 8, mCosGy + 14)
    : Math.min(mCy + mR + 8, mCosGy + 14);

  const filteredAngles = SPECIAL_ANGLES.filter((deg) => {
    if (filter === 'semua') return true;
    if (filter === 'batas') return BOUNDARY_ANGLES.includes(deg);
    if (filter === 'q1') return deg > 0 && deg < 90;
    if (filter === 'q2') return deg > 90 && deg < 180;
    if (filter === 'q3') return deg > 180 && deg < 270;
    return deg > 270 && deg < 360;
  });

  const isAngleInFilteredRows = filteredAngles.includes(vals.deg);

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-xs font-semibold text-blue-700">
          Tahap 05 · Lingkaran Satuan, Tabel &amp; Grafik Terhubung (~20 menit)
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
          Menghubungkan Lingkaran Satuan, Tabel Nilai, dan Grafik Sinus–Kosinus
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
          Geser sudut atau klik salah satu baris pada tabel di bawah. Amati bagaimana posisi titik{' '}
          <span className="math-var font-semibold">P</span>(<span className="math-var">x</span>, <span className="math-var">y</span>),
          baris tabel, dan kurva{' '}
          <span className="font-semibold text-violet-700">
            sin <span className="math-var">θ</span>
          </span>{' '}
          serta{' '}
          <span className="font-semibold text-blue-700">
            cos <span className="math-var">θ</span>
          </span>{' '}
          bergerak serentak.
        </p>
      </div>

      {/* Main Synchronized Stage: Unit Circle + Sine & Cosine Graph */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 space-y-4 sm:space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4 border-b border-slate-100 pb-3.5">
          <div className="flex flex-wrap items-center gap-4 sm:gap-5">
            <label className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-violet-800 cursor-pointer">
              <input
                type="checkbox"
                checked={showSin}
                onChange={(e) => setShowSin(e.target.checked)}
                className="rounded border-slate-300 text-violet-700 focus:ring-blue-600"
              />
              <span>
                Grafik <span className="math-var">y</span> = sin <span className="math-var">θ</span>
              </span>
            </label>
            <label className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-blue-800 cursor-pointer">
              <input
                type="checkbox"
                checked={showCos}
                onChange={(e) => setShowCos(e.target.checked)}
                className="rounded border-slate-300 text-blue-700 focus:ring-blue-600"
              />
              <span>
                Grafik <span className="math-var">y</span> = cos <span className="math-var">θ</span>
              </span>
            </label>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm font-mono tabular-nums">
            <span className="text-slate-700">
              <span className="math-var">θ</span> = <strong className="text-slate-900">{vals.deg}°</strong>
            </span>
            <span className="text-blue-700">
              cos <span className="math-var">θ</span> (<span className="math-var">x</span>) = <strong>{vals.cosExact}</strong>
            </span>
            <span className="text-violet-700">
              sin <span className="math-var">θ</span> (<span className="math-var">y</span>) = <strong>{vals.sinExact}</strong>
            </span>
          </div>
        </div>

        {/* Mobile Stacked View: Interactive Unit Circle + Full 0°–360° Sine/Cosine Graph */}
        <div className="sm:hidden space-y-3" data-testid="mobile-synced-stage">
          <div className="bg-[#FAFCFF] border border-slate-200 rounded-xl p-3 space-y-2">
            <div className="text-xs font-semibold text-slate-700 text-center">
              Lingkaran Satuan (r = 1)
            </div>
            <UnitCircleSVG
              angle={vals.deg}
              onAngleChange={onAngleChange}
              interactive
              showProjections
              size={300}
              compact
            />
          </div>

          <div className="text-center text-[11px] font-medium text-slate-600">
            Hubungan langsung: <span className="text-blue-700 font-semibold">cos θ = x</span> &amp;{' '}
            <span className="text-violet-700 font-semibold">sin θ = y</span> pada grafik 0°–360°
          </div>

          <svg
            viewBox="0 0 360 190"
            role="img"
            aria-label={`Grafik sinus dan kosinus 0 hingga 360 derajat pada sudut ${vals.deg} derajat`}
            data-testid="mobile-graph-svg"
            className="w-full h-auto select-none"
          >
            <rect x="4" y="4" width="352" height="182" rx="12" fill="#FFFFFF" stroke="#E2E8F0" />
            <text x="180" y="20" textAnchor="middle" className="text-[11px] font-semibold fill-slate-700">
              Grafik Fungsi Sinus &amp; Kosinus (0° – 360°)
            </text>

            {[1, 0.5, 0, -0.5, -1].map((val) => {
              const lineY = mgy(val);
              const isZero = val === 0;
              return (
                <g key={val}>
                  <line
                    x1={mGraphX0}
                    y1={lineY}
                    x2={mGraphX0 + mGraphWidth}
                    y2={lineY}
                    stroke={isZero ? '#64748B' : '#E8EFF7'}
                    strokeWidth={isZero ? '1.2' : '1'}
                  />
                  {(val === 1 || val === 0 || val === -1) && (
                    <text
                      x={mGraphX0 - 6}
                      y={lineY + 3.5}
                      textAnchor="end"
                      className="text-[10px] font-mono fill-slate-600"
                    >
                      {val}
                    </text>
                  )}
                </g>
              );
            })}

            {BOUNDARY_ANGLES.map((d) => {
              const xPos = mgx(d);
              return (
                <g key={d}>
                  <line
                    x1={xPos}
                    y1={mCy - mR - 6}
                    x2={xPos}
                    y2={mCy + mR + 6}
                    stroke={d === 0 ? '#64748B' : '#E2E8F0'}
                    strokeWidth={d === 0 ? '1.2' : '1'}
                    strokeDasharray={d === 0 ? undefined : '3 3'}
                  />
                  <text
                    x={xPos}
                    y={mCy + mR + 19}
                    textAnchor="middle"
                    className="text-[10px] font-mono fill-slate-700"
                  >
                    {d}°
                  </text>
                </g>
              );
            })}

            {showSin && (
              <polyline
                fill="none"
                stroke="#DDD6FE"
                strokeWidth="1.75"
                points={mSinPoints.join(' ')}
              />
            )}
            {showCos && (
              <polyline
                fill="none"
                stroke="#BFDBFE"
                strokeWidth="1.75"
                points={mCosPoints.join(' ')}
              />
            )}

            {showSin && mSinProgressPoints.length > 1 && (
              <polyline
                fill="none"
                stroke="#6D28D9"
                strokeWidth="2.5"
                strokeLinecap="round"
                points={mSinProgressPoints.join(' ')}
              />
            )}
            {showCos && mCosProgressPoints.length > 1 && (
              <polyline
                fill="none"
                stroke="#1D4ED8"
                strokeWidth="2.5"
                strokeLinecap="round"
                points={mCosProgressPoints.join(' ')}
              />
            )}

            <line
              x1={mCurrentGx}
              y1={mCy - mR - 4}
              x2={mCurrentGx}
              y2={mCy + mR + 4}
              stroke="#64748B"
              strokeWidth="1.2"
              strokeDasharray="3 3"
            />

            {showSin && (
              <g>
                <circle
                  cx={mCurrentGx}
                  cy={mSinGy}
                  r={5}
                  fill="#6D28D9"
                  stroke="#FFFFFF"
                  strokeWidth="1.75"
                />
                <text
                  x={vals.deg > 280 ? mCurrentGx - 8 : mCurrentGx + 8}
                  y={mSinLabelY}
                  textAnchor={vals.deg > 280 ? 'end' : 'start'}
                  className="text-[10px] font-mono font-bold fill-violet-800"
                >
                  sin {vals.deg}°
                </text>
              </g>
            )}

            {showCos && (
              <g>
                <circle
                  cx={mCurrentGx}
                  cy={mCosGy}
                  r={5}
                  fill="#1D4ED8"
                  stroke="#FFFFFF"
                  strokeWidth="1.75"
                />
                <text
                  x={vals.deg > 280 ? mCurrentGx - 8 : mCurrentGx + 8}
                  y={mCosLabelY}
                  textAnchor={vals.deg > 280 ? 'end' : 'start'}
                  className="text-[10px] font-mono font-bold fill-blue-800"
                >
                  cos {vals.deg}°
                </text>
              </g>
            )}
          </svg>
        </div>

        {/* Tablet & Laptop Synchronized Unit Circle + Sine/Cosine Graph SVG */}
        <div className="hidden sm:block overflow-x-auto">
          <svg
            viewBox="0 0 880 315"
            role="img"
            aria-label={`Visualisasi sinkron lingkaran satuan dan grafik sinus kosinus pada sudut ${vals.deg} derajat`}
            data-testid="synced-graph-svg"
            className="w-full h-auto select-none"
          >
            {/* Background boxes */}
            <rect x="12" y="14" width="276" height="286" rx="14" fill="#FAFCFF" stroke="#E2E8F0" />
            <rect x="300" y="14" width="568" height="286" rx="14" fill="#FFFFFF" stroke="#E2E8F0" />

            <text x="150" y="38" textAnchor="middle" className="text-xs font-semibold fill-slate-700">
              Lingkaran Satuan (r = 1)
            </text>
            <text x="584" y="38" textAnchor="middle" className="text-xs font-semibold fill-slate-700">
              Grafik Fungsi Sinus &amp; Kosinus (0° – 360°)
            </text>

            {/* Horizontal reference guidelines across graph (y = 1, 0.5, 0, -0.5, -1) */}
            {[1, 0.5, 0, -0.5, -1].map((val) => {
              const lineY = gy(val);
              const isZero = val === 0;
              return (
                <g key={val}>
                  <line
                    x1={graphX0}
                    y1={lineY}
                    x2={graphX0 + graphWidth}
                    y2={lineY}
                    stroke={isZero ? '#64748B' : '#E8EFF7'}
                    strokeWidth={isZero ? '1.4' : '1'}
                  />
                  {(val === 1 || val === 0 || val === -1) && (
                    <text
                      x={graphX0 - 8}
                      y={lineY + 4}
                      textAnchor="end"
                      className="text-[11px] font-mono fill-slate-600"
                    >
                      {val}
                    </text>
                  )}
                </g>
              );
            })}

            {/* Vertical angle grid ticks on Graph (0, 90, 180, 270, 360) */}
            {BOUNDARY_ANGLES.map((d) => {
              const xPos = gx(d);
              return (
                <g key={d}>
                  <line
                    x1={xPos}
                    y1={cy - R - 10}
                    x2={xPos}
                    y2={cy + R + 10}
                    stroke={d === 0 ? '#64748B' : '#E2E8F0'}
                    strokeWidth={d === 0 ? '1.4' : '1'}
                    strokeDasharray={d === 0 ? undefined : '3 3'}
                  />
                  <text
                    x={xPos}
                    y={cy + R + 28}
                    textAnchor="middle"
                    className="text-[11px] font-mono fill-slate-700"
                  >
                    {d}°
                  </text>
                </g>
              );
            })}

            {/* Unit Circle Axes & Circle */}
            <line x1={cx - R - 18} y1={cy} x2={cx + R + 18} y2={cy} stroke="#64748B" strokeWidth="1.25" />
            <line x1={cx} y1={cy - R - 18} x2={cx} y2={cy + R + 18} stroke="#64748B" strokeWidth="1.25" />
            <circle cx={cx} cy={cy} r={R} fill="none" stroke="#94A3B8" strokeWidth="1.75" />

            {/* Unit Circle Angle Arc */}
            {vals.deg === 360 ? (
              <circle
                cx={cx}
                cy={cy}
                r={28}
                fill="rgba(29, 78, 216, 0.08)"
                stroke="#1D4ED8"
                strokeWidth="1.5"
              />
            ) : vals.deg > 0 ? (
              <path
                d={`M ${cx} ${cy} L ${cx + 28} ${cy} A 28 28 0 ${vals.deg > 180 ? 1 : 0} 0 ${
                  cx + Math.cos(vals.rad) * 28
                } ${cy - Math.sin(vals.rad) * 28} Z`}
                fill="rgba(29, 78, 216, 0.08)"
                stroke="#1D4ED8"
                strokeWidth="1.5"
              />
            ) : null}

            {/* Unit Circle Projections */}
            <line x1={cx} y1={cy} x2={px} y2={cy} stroke="#1D4ED8" strokeWidth="3" strokeLinecap="round" />
            <line x1={px} y1={cy} x2={px} y2={py} stroke="#6D28D9" strokeWidth="3" strokeLinecap="round" />
            <line x1={cx} y1={cy} x2={px} y2={py} stroke="#0F172A" strokeWidth="2" />
            <circle cx={px} cy={py} r={6.5} fill="#0F172A" stroke="#FFFFFF" strokeWidth="2" />
            {Math.abs(px - cx) > 24 && (
              <text
                x={(cx + px) / 2}
                y={vals.y >= 0 ? cy + 14 : cy - 6}
                textAnchor="middle"
                className="text-[10px] font-mono font-bold fill-blue-800"
              >
                x=cos
              </text>
            )}
            {Math.abs(py - cy) > 24 && (
              <text
                x={vals.x >= 0 ? px + 7 : px - 7}
                y={(cy + py) / 2 + 3}
                textAnchor={vals.x >= 0 ? 'start' : 'end'}
                className="text-[10px] font-mono font-bold fill-violet-800"
              >
                y=sin
              </text>
            )}

            {/* Full faint curves for context */}
            {showSin && (
              <polyline
                fill="none"
                stroke="#DDD6FE"
                strokeWidth="2"
                points={sinPoints.join(' ')}
              />
            )}
            {showCos && (
              <polyline
                fill="none"
                stroke="#BFDBFE"
                strokeWidth="2"
                points={cosPoints.join(' ')}
              />
            )}

            {/* Active traced curves up to current angle */}
            {showSin && sinProgressPoints.length > 1 && (
              <polyline
                fill="none"
                stroke="#6D28D9"
                strokeWidth="3"
                strokeLinecap="round"
                points={sinProgressPoints.join(' ')}
              />
            )}
            {showCos && cosProgressPoints.length > 1 && (
              <polyline
                fill="none"
                stroke="#1D4ED8"
                strokeWidth="3"
                strokeLinecap="round"
                points={cosProgressPoints.join(' ')}
              />
            )}

            {/* Vertical cursor line at current angle on Graph */}
            <line
              x1={currentGx}
              y1={cy - R - 8}
              x2={currentGx}
              y2={cy + R + 8}
              stroke="#64748B"
              strokeWidth="1.25"
              strokeDasharray="4 3"
            />

            {/* LIVE HORIZONTAL CONNECTOR LINE for sin(theta) = y */}
            {showSin && (
              <g>
                <line
                  x1={px}
                  y1={py}
                  x2={currentGx}
                  y2={sinGy}
                  stroke="#6D28D9"
                  strokeWidth="1.75"
                  strokeDasharray="5 4"
                />
                <circle
                  cx={currentGx}
                  cy={sinGy}
                  r={6.5}
                  fill="#6D28D9"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                />
                <text
                  x={vals.deg > 300 ? currentGx - 10 : currentGx + 10}
                  y={sinLabelY}
                  textAnchor={vals.deg > 300 ? 'end' : 'start'}
                  className="text-[11px] font-mono font-bold fill-violet-800"
                >
                  sin {vals.deg}°
                </text>
              </g>
            )}

            {/* Live Marker for cos(theta) = x */}
            {showCos && (
              <g>
                <circle
                  cx={currentGx}
                  cy={cosGy}
                  r={6}
                  fill="#1D4ED8"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                />
                <text
                  x={vals.deg > 300 ? currentGx - 10 : currentGx + 10}
                  y={cosLabelY}
                  textAnchor={vals.deg > 300 ? 'end' : 'start'}
                  className="text-[11px] font-mono font-bold fill-blue-800"
                >
                  cos {vals.deg}°
                </text>
              </g>
            )}
          </svg>
        </div>

        {/* Synchronized Controls */}
        <div className="pt-3 border-t border-slate-100 space-y-4">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-sm font-medium text-slate-800">
              <label htmlFor="graph-angle-slider">
                Geser Sudut <span className="math-var">θ</span>:{' '}
                <span className="font-mono font-bold text-blue-700 tabular-nums">{vals.deg}°</span>
              </label>
              <span className="text-xs font-medium text-slate-600">{vals.position}</span>
            </div>
            <input
              id="graph-angle-slider"
              type="range"
              min={0}
              max={360}
              value={vals.deg}
              onChange={(e) => onAngleChange(Number(e.target.value))}
              className="w-full trig-slider cursor-pointer"
            />
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 sm:gap-4">
            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={onTogglePlay}
                className="px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg inline-flex items-center gap-2 cursor-pointer transition-colors"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                <span>{isPlaying ? 'Jeda' : 'Putar Gelombang'}</span>
              </button>
              <button
                type="button"
                onClick={onReset}
                className="px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-medium text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg inline-flex items-center gap-2 cursor-pointer transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reset</span>
              </button>
            </div>

            <div className="grid grid-cols-5 sm:flex sm:flex-wrap gap-1.5">
              {SPECIAL_ANGLES.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => onAngleChange(d)}
                  className={`px-2 sm:px-2.5 py-1.5 sm:py-1 text-xs font-mono tabular-nums rounded-lg cursor-pointer transition-colors ${
                    vals.deg === d
                      ? 'bg-blue-700 text-white font-semibold'
                      : 'bg-slate-50 text-slate-800 border border-slate-200 hover:bg-blue-50 hover:border-blue-400'
                  }`}
                >
                  {d}°
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Synchronized Table + Discovery Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Interactive Synchronized Table */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Tabel Nilai Kosinus &amp; Sinus
              </h2>
              <p className="text-xs text-slate-600 mt-0.5">
                Klik sudut pada tabel untuk menyorot posisi pada lingkaran &amp; grafik di atas.
              </p>
            </div>
            <div className="flex flex-wrap gap-1 p-1 bg-slate-100 rounded-lg">
              {(
                [
                  { id: 'semua', label: 'Semua' },
                  { id: 'batas', label: 'Sudut Batas' },
                  { id: 'q1', label: 'Kuadran I' },
                  { id: 'q2', label: 'Kuadran II' },
                  { id: 'q3', label: 'Kuadran III' },
                  { id: 'q4', label: 'Kuadran IV' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    filter === tab.id
                      ? 'bg-white text-slate-900 shadow-xs font-semibold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {!isAngleInFilteredRows && (
            <div
              data-testid="custom-angle-table-row"
              className="bg-blue-50/70 border border-blue-200 rounded-xl p-3.5 text-xs sm:text-sm"
            >
              <div className="font-semibold text-blue-950 mb-2">
                Sudut Aktif Saat Ini: {vals.deg}° ({vals.position})
              </div>
              <div className="grid grid-cols-4 gap-2 font-mono tabular-nums text-slate-900">
                <div>
                  <span className="block text-[11px] font-sans text-slate-600">x</span>
                  <span className="text-blue-700 font-semibold">{vals.cosExact}</span>
                </div>
                <div>
                  <span className="block text-[11px] font-sans text-slate-600">y</span>
                  <span className="text-violet-700 font-semibold">{vals.sinExact}</span>
                </div>
                <div>
                  <span className="block text-[11px] font-sans text-slate-600">cos θ</span>
                  <span className="text-blue-700 font-semibold">{vals.cosExact}</span>
                </div>
                <div>
                  <span className="block text-[11px] font-sans text-slate-600">sin θ</span>
                  <span className="text-violet-700 font-semibold">{vals.sinExact}</span>
                </div>
              </div>
            </div>
          )}

          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-xs text-slate-600">
                  <th className="py-2.5 pr-1.5 sm:pr-3 font-semibold">Sudut θ</th>
                  <th className="hidden sm:table-cell py-2.5 px-2.5 font-semibold">Koordinat x</th>
                  <th className="hidden sm:table-cell py-2.5 px-2.5 font-semibold">Koordinat y</th>
                  <th className="py-2.5 px-1.5 sm:px-2.5 font-semibold text-blue-700">
                    cos θ<span className="sm:hidden"> (x)</span>
                  </th>
                  <th className="py-2.5 px-1.5 sm:px-2.5 font-semibold text-violet-700">
                    sin θ<span className="sm:hidden"> (y)</span>
                  </th>
                  <th className="py-2.5 pl-1.5 sm:pl-2.5 font-semibold">Posisi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredAngles.map((deg) => {
                  const row = getTrigValues(deg);
                  const isActive = vals.deg === deg;
                  return (
                    <tr
                      key={deg}
                      data-active={isActive ? 'true' : 'false'}
                      onClick={() => onAngleChange(deg)}
                      className={`cursor-pointer transition-colors ${
                        isActive ? 'bg-blue-50/90 font-semibold' : 'hover:bg-slate-50'
                      }`}
                    >
                      <td className="py-2 pr-1.5 sm:pr-3 font-mono tabular-nums">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onAngleChange(deg);
                          }}
                          aria-label={`Pilih sudut ${deg} derajat`}
                          className={`px-2 sm:px-2.5 py-1 rounded-md text-xs font-mono cursor-pointer transition-colors ${
                            isActive
                              ? 'bg-blue-700 text-white font-bold'
                              : 'bg-slate-100 text-slate-800 hover:bg-blue-100 hover:text-blue-800'
                          }`}
                        >
                          {deg}°
                        </button>
                      </td>
                      <td className="hidden sm:table-cell py-2 px-2.5 font-mono tabular-nums text-slate-800">
                        {row.cosExact}
                      </td>
                      <td className="hidden sm:table-cell py-2 px-2.5 font-mono tabular-nums text-slate-800">
                        {row.sinExact}
                      </td>
                      <td className="py-2 px-1.5 sm:px-2.5 font-mono tabular-nums text-blue-700">
                        {row.cosExact}
                      </td>
                      <td className="py-2 px-1.5 sm:px-2.5 font-mono tabular-nums text-violet-700">
                        {row.sinExact}
                      </td>
                      <td className="py-2 pl-1.5 sm:pl-2.5 text-xs text-slate-600 whitespace-normal sm:whitespace-nowrap">
                        {row.position}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right: Guided 3-Representation Investigation */}
        <div className="lg:col-span-5 lg:sticky lg:top-20">
          <GuidedDiscoveryCard
            heading="Penyelidikan Lingkaran, Tabel & Grafik"
            prompts={THREE_REP_PROMPTS}
            onInspectAngle={onAngleChange}
            activeAngle={vals.deg}
          />
        </div>
      </div>

      <PageFooterNav currentPage="tabelgrafik" onNavigate={onNavigate} />
    </div>
  );
}
