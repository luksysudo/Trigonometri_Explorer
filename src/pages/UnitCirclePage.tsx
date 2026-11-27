import { useState } from 'react';
import { UnitCircleSVG } from '../components/UnitCircleSVG';
import { AngleControls } from '../components/AngleControls';
import {
  GuidedDiscoveryCard,
  type DiscoveryPromptItem,
} from '../components/GuidedDiscoveryCard';
import { PageFooterNav } from '../components/PageFooterNav';
import { getTrigValues } from '../utils/trigMath';
import type { PageId } from '../types/navigation';

const UNIT_CIRCLE_PROMPTS: DiscoveryPromptItem[] = [
  {
    id: 'uc-q1-tradeoff',
    title: 'Gerak 0° → 90°',
    observePrompt:
      'Geser sudut perlahan dari 0° ke 90° (atau amati 30° dan 60°). Perhatikan panjang proyeksi mendatar biru (x = cos θ) dan tegak ungu (y = sin θ).',
    sampleAngle: 60,
    sampleAngleLabel: 'Amati 60°',
    question: 'Mengapa cos θ (x) mengecil sementara sin θ (y) membesar saat θ bergerak dari 0° ke 90°?',
    options: [
      'Karena P bergerak sepanjang busur r = 1 mendekati sumbu y sehingga jarak mendatar x berkurang dan tinggi y bertambah',
      'Karena jari-jari lingkaran berubah menjadi lebih pendek ketika sudut mendekati 90°',
      'Karena di Kuadran I nilai x dan y harus selalu dijumlahkan menjadi 1',
    ],
    correctOption:
      'Karena P bergerak sepanjang busur r = 1 mendekati sumbu y sehingga jarak mendatar x berkurang dan tinggi y bertambah',
    scaffoldingHint:
      'Perhatikan garis radius hitam: panjangnya tetap r = 1. Lihat titik ujung proyeksi biru di sumbu x saat titik P naik ke puncak (0, 1).',
    reasonFeedback:
      'Tepat! Titik P tetap berjarak 1 dari pusat (x² + y² = 1). Saat bergerak menuju sumbu y positif (0, 1), posisi mendatar x = cos θ menyusut ke 0 sedangkan tinggi y = sin θ naik ke 1.',
  },
  {
    id: 'uc-q2-30-60',
    title: 'sin 30° vs cos 60°',
    observePrompt:
      'Pilih sudut 30° lalu bandingkan dengan 60°. Amati nilai tinggi y (ungu) pada 30° dan lebar x (biru) pada 60°.',
    sampleAngle: 30,
    sampleAngleLabel: 'Amati 30°',
    question: 'Mengapa nilai sin 30° dan cos 60° sama-sama bernilai 1/2?',
    options: [
      'Karena pada 30° tinggi y = 1/2, sedangkan pada 60° segitiga siku-sikunya simetris sehingga lebar x = 1/2',
      'Karena 60° adalah dua kali lipat dari 30° sehingga nilai kosinus selalu sama dengan sinus',
      'Karena setiap sudut di Kuadran I selalu memiliki nilai sin dan cos sebesar 1/2',
    ],
    correctOption:
      'Karena pada 30° tinggi y = 1/2, sedangkan pada 60° segitiga siku-sikunya simetris sehingga lebar x = 1/2',
    scaffoldingHint:
      'Bandingkan koordinat titik P(30°) = (√3/2, 1/2) dan P(60°) = (1/2, √3/2).',
    reasonFeedback:
      'Tepat! Karena 30° + 60° = 90°, kedua segitiga proyeksinya kongruen dengan koordinat x dan y saling bertukar. Jadi koordinat y pada 30° sama persis dengan koordinat x pada 60°, yaitu 1/2.',
  },
  {
    id: 'uc-q3-signs',
    title: 'Sudut > 90° (Kuadran II)',
    observePrompt:
      'Pindahkan titik P ke sudut 150° di Kuadran II, lalu amati arah garis biru (x = cos θ) dan garis ungu (y = sin θ) terhadap pusat (0, 0).',
    sampleAngle: 150,
    sampleAngleLabel: 'Amati 150°',
    question: 'Mengapa pada sudut 150° nilai cos 150° negatif (-√3/2) sedangkan sin 150° tetap positif (1/2)?',
    options: [
      'Karena titik P berada di kiri sumbu y (x negatif) tetapi masih berada di atas sumbu x (y positif)',
      'Karena koordinat y selalu negatif untuk sudut yang lebih besar dari 90°',
      'Karena di Kuadran II nilai cos θ dan sin θ sama-sama negatif',
    ],
    correctOption:
      'Karena titik P berada di kiri sumbu y (x negatif) tetapi masih berada di atas sumbu x (y positif)',
    scaffoldingHint:
      'Bandingkan letak titik P(150°) terhadap garis sumbu y vertikal (kanan vs kiri) dan garis sumbu x mendatar (atas vs bawah).',
    reasonFeedback:
      'Benar! Pada bidang Kartesius, titik di kiri sumbu y memiliki x < 0 dan titik di atas sumbu x memiliki y > 0. Karena P = (cos θ, sin θ), maka cos 150° = -√3/2 dan sin 150° = 1/2.',
  },
];

interface UnitCirclePageProps {
  angle: number;
  onAngleChange: (deg: number) => void;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onReset: () => void;
  onNavigate: (page: PageId) => void;
}

export function UnitCirclePage({
  angle,
  onAngleChange,
  isPlaying,
  onTogglePlay,
  onReset,
  onNavigate,
}: UnitCirclePageProps) {
  const [hideValuesForGuess, setHideValuesForGuess] = useState(false);
  const vals = getTrigValues(angle);

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-xs font-semibold text-blue-700">
          Tahap 02 · Lingkaran Satuan, Sinus &amp; Kosinus (~15 menit)
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
          Koordinat Titik <span className="math-var">P</span>(<span className="math-var">x</span>, <span className="math-var">y</span>) sebagai Kosinus dan Sinus
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
          Pada lingkaran berjari-jari 1 dengan pusat (0, 0), setiap sudut{' '}
          <span className="math-var font-semibold">θ</span> menentukan posisi titik{' '}
          <span className="math-var font-semibold">P</span> = (
          <span className="font-semibold text-blue-700">cos <span className="math-var">θ</span></span>,{' '}
          <span className="font-semibold text-violet-700">sin <span className="math-var">θ</span></span>).
          Amati panjang dan arah proyeksi mendatar (<span className="math-var font-semibold text-blue-700">x</span>) serta tegak (<span className="math-var font-semibold text-violet-700">y</span>).
        </p>
      </div>

      {/* Main Two-Zone Sandbox Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Zone: Sticky Visual Stage */}
        <div className="lg:col-span-6 xl:col-span-7 lg:sticky lg:top-20 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm font-medium">
              <span className="inline-flex items-center gap-2 text-blue-700">
                <span className="w-3.5 h-1 bg-blue-700 rounded-full inline-block" />
                Proyeksi <span className="math-var">x</span> = cos <span className="math-var">θ</span>
              </span>
              <span className="inline-flex items-center gap-2 text-violet-700">
                <span className="w-3.5 h-1 bg-violet-700 rounded-full inline-block" />
                Proyeksi <span className="math-var">y</span> = sin <span className="math-var">θ</span>
              </span>
            </div>
            <label className="inline-flex items-center gap-2 text-xs font-semibold text-blue-800 cursor-pointer">
              <input
                type="checkbox"
                checked={hideValuesForGuess}
                onChange={(e) => setHideValuesForGuess(e.target.checked)}
                className="rounded border-slate-300 text-blue-700 focus:ring-blue-600"
              />
              <span>Sembunyikan nilai (tebak dulu)</span>
            </label>
          </div>

          <UnitCircleSVG
            angle={angle}
            onAngleChange={onAngleChange}
            interactive
            showProjections
            hideValuesOnCircle={hideValuesForGuess}
          />
        </div>

        {/* Right Zone: Control & Discovery Deck */}
        <div className="lg:col-span-6 xl:col-span-5 space-y-5">
          {/* Dynamic Coordinate & Sin/Cos Readout */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
            <div className="flex items-baseline justify-between">
              <h2 className="text-sm font-semibold text-slate-900">
                Koordinat Titik <span className="math-var">P</span> = (cos <span className="math-var">θ</span>, sin <span className="math-var">θ</span>)
              </h2>
              <span className="text-xs font-semibold text-slate-600">
                {vals.position}
              </span>
            </div>

            <div className="bg-slate-50 rounded-xl p-4 text-center math-eq text-base sm:text-lg font-semibold text-slate-900">
              {hideValuesForGuess ? (
                <span>
                  <span className="math-var">P</span>({vals.deg}°) = (?, ?)
                </span>
              ) : (
                <span>
                  <span className="math-var">P</span>({vals.deg}°) = (
                  <span className="text-blue-700">{vals.cosExact}</span>,{' '}
                  <span className="text-violet-700">{vals.sinExact}</span>)
                </span>
              )}
            </div>

            <div className="grid grid-cols-2 divide-x divide-slate-200 border-t border-slate-100 pt-3">
              <div className="pr-4 space-y-1">
                <div className="flex items-center justify-between text-xs text-slate-600">
                  <span>
                    cos {vals.deg}° = <span className="math-var">x</span>
                  </span>
                  <span className="font-semibold text-blue-700">
                    {hideValuesForGuess ? 'Tebak' : vals.cosSign}
                  </span>
                </div>
                <div className="text-xl sm:text-2xl font-mono font-bold text-blue-700 tabular-nums">
                  {hideValuesForGuess ? '?' : vals.cosExact}
                </div>
                <div className="text-xs font-mono text-slate-600 tabular-nums">
                  {hideValuesForGuess ? 'Amati garis biru (x)' : `Desimal: ${vals.cosDecimal}`}
                </div>
              </div>

              <div className="pl-4 space-y-1">
                <div className="flex items-center justify-between text-xs text-slate-600">
                  <span>
                    sin {vals.deg}° = <span className="math-var">y</span>
                  </span>
                  <span className="font-semibold text-violet-700">
                    {hideValuesForGuess ? 'Tebak' : vals.sinSign}
                  </span>
                </div>
                <div className="text-xl sm:text-2xl font-mono font-bold text-violet-700 tabular-nums">
                  {hideValuesForGuess ? '?' : vals.sinExact}
                </div>
                <div className="text-xs font-mono text-slate-600 tabular-nums">
                  {hideValuesForGuess ? 'Amati garis ungu (y)' : `Desimal: ${vals.sinDecimal}`}
                </div>
              </div>
            </div>
          </div>

          <AngleControls
            angle={angle}
            onAngleChange={onAngleChange}
            isPlaying={isPlaying}
            onTogglePlay={onTogglePlay}
            onReset={onReset}
          />

          <GuidedDiscoveryCard
            heading="Aktivitas Mengamati & Menjelaskan"
            prompts={UNIT_CIRCLE_PROMPTS}
            onInspectAngle={onAngleChange}
            activeAngle={vals.deg}
          />
        </div>
      </div>

      <PageFooterNav currentPage="lingkaran" onNavigate={onNavigate} />
    </div>
  );
}
