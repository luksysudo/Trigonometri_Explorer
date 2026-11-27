import { useEffect, useState } from 'react';
import { UnitCircleSVG } from '../components/UnitCircleSVG';
import {
  GuidedDiscoveryCard,
  type DiscoveryPromptItem,
} from '../components/GuidedDiscoveryCard';
import { PageFooterNav } from '../components/PageFooterNav';
import {
  getRelatedAngleInfo,
  getTrigValues,
  type RelationType,
} from '../utils/trigMath';
import type { PageId } from '../types/navigation';

function buildRelationPrompts(
  relationType: RelationType,
  alpha: number,
  relatedDeg: number
): DiscoveryPromptItem[] {
  const base = getTrigValues(alpha);
  const rel = getTrigValues(relatedDeg);

  if (relationType === '180-alpha') {
    return [
      {
        id: 'rel-180-minus-sym',
        title: 'Simetri Koordinat',
        observePrompt: `Amati titik asal P(${alpha}°) di Kuadran I dan bayangannya P'(${relatedDeg}°) di Kuadran II. Bandingkan garis biru (x) dan garis ungu (y) keduanya.`,
        question:
          'Akibat pencerminan terhadap sumbu Y pada sudut 180° − α, koordinat manakah yang tetap dan manakah yang berubah tanda?',
        options: [
          'Tinggi y tetap sama (+sin α), sedangkan posisi mendatar x berubah tanda (−cos α)',
          'Posisi mendatar x tetap sama (+cos α), sedangkan tinggi y berubah tanda (−sin α)',
          'Keduanya x dan y berubah menjadi negatif',
        ],
        correctOption:
          'Tinggi y tetap sama (+sin α), sedangkan posisi mendatar x berubah tanda (−cos α)',
        scaffoldingHint:
          'Lihat letak P dan P\' terhadap sumbu mendatar x: apakah tingginya sama? Lalu lihat posisinya terhadap sumbu tegak y: kanan vs kiri.',
        reasonFeedback:
          'Tepat! Pencerminan terhadap sumbu Y membalik kiri-kanan (x → −x) tetapi mempertahankan ketinggian (y → y). Karena itu sin(180° − α) = +sin α dan cos(180° − α) = −cos α.',
      },
      {
        id: 'rel-180-minus-val',
        title: 'Terapkan pada Sudut',
        observePrompt: `Gunakan sudut acuan α = ${alpha}° pada tabel perbandingan di atas untuk menentukan nilai kosinus dan sinus sudut ${relatedDeg}°.`,
        question: `Berapakah nilai cos ${relatedDeg}° dan sin ${relatedDeg}° serta alasan matematisnya?`,
        options: [
          `cos ${relatedDeg}° = ${rel.cosExact} dan sin ${relatedDeg}° = ${rel.sinExact} karena P' berada di kiri sumbu Y (−x) dan di atas sumbu X (+y)`,
          `cos ${relatedDeg}° = ${base.cosExact} dan sin ${relatedDeg}° = ${base.sinExact} karena keduanya memakai sudut acuan ${alpha}°`,
          `cos ${relatedDeg}° = ${rel.cosExact} dan sin ${relatedDeg}° = -${base.sinExact} karena sudut lebih dari 90°`,
        ],
        correctOption: `cos ${relatedDeg}° = ${rel.cosExact} dan sin ${relatedDeg}° = ${rel.sinExact} karena P' berada di kiri sumbu Y (−x) dan di atas sumbu X (+y)`,
        scaffoldingHint: `Bandingkan tanda x (cos) dan y (sin) titik P'(${relatedDeg}°) di Kuadran II terhadap P(${alpha}°).`,
        reasonFeedback: `Benar! Karena ${relatedDeg}° = 180° − ${alpha}° berada di Kuadran II, posisi mendatar x berbalik negatif (−${base.cosExact}) sedangkan tinggi y tetap positif (${base.sinExact}).`,
      },
    ];
  }
  if (relationType === '180+alpha') {
    return [
      {
        id: 'rel-180-plus-sym',
        title: 'Simetri Koordinat',
        observePrompt: `Amati titik asal P(${alpha}°) di Kuadran I dan bayangannya P'(${relatedDeg}°) di Kuadran III yang melewati titik pusat (0, 0).`,
        question:
          'Akibat pencerminan melalui titik asal (0, 0) pada 180° + α, bagaimana perubahan nilai kosinus dan sinusnya?',
        options: [
          'Baik x maupun y sama-sama berbalik negatif (−x, −y), sehingga cos(180° + α) = −cos α dan sin(180° + α) = −sin α',
          'Hanya koordinat x yang berubah tanda sementara y tetap positif',
          'Hanya koordinat y yang berubah tanda sementara x tetap positif',
        ],
        correctOption:
          'Baik x maupun y sama-sama berbalik negatif (−x, −y), sehingga cos(180° + α) = −cos α dan sin(180° + α) = −sin α',
        scaffoldingHint:
          'Bandingkan letak titik P di Kuadran I dan P\' di Kuadran III terhadap sumbu X maupun sumbu Y.',
        reasonFeedback:
          'Tepat sekali! Pencerminan titik asal memindahkan titik ke kuadran berlawanan (kiri dan bawah), sehingga x → −x dan y → −y.',
      },
      {
        id: 'rel-180-plus-val',
        title: 'Terapkan pada Sudut',
        observePrompt: `Amati sudut ${relatedDeg}° = 180° + ${alpha}° pada lingkaran satuan dan tabel perbandingan.`,
        question: `Mengapa cos ${relatedDeg}° = ${rel.cosExact} dan sin ${relatedDeg}° = ${rel.sinExact}?`,
        options: [
          `Karena P'(${relatedDeg}°) berada di Kuadran III (kiri sumbu Y dan bawah sumbu X) dengan simetri sudut acuan ${alpha}°`,
          `Karena pada sudut lebih dari 180° nilai x dan y dijumlahkan menjadi negatif`,
          `Karena sudut acuan ${alpha}° berubah menjadi 90° − ${alpha}°`,
        ],
        correctOption: `Karena P'(${relatedDeg}°) berada di Kuadran III (kiri sumbu Y dan bawah sumbu X) dengan simetri sudut acuan ${alpha}°`,
        scaffoldingHint: `Perhatikan koordinat P(${alpha}°) = (${base.cosExact}, ${base.sinExact}) yang dicerminkan melewati (0, 0).`,
        reasonFeedback: `Benar! Jarak terhadap sumbu masih mengikuti sudut acuan ${alpha}°, tetapi di Kuadran III kedua koordinat negatif sehingga cos ${relatedDeg}° = ${rel.cosExact} dan sin ${relatedDeg}° = ${rel.sinExact}.`,
      },
    ];
  }
  return [
    {
      id: 'rel-360-minus-sym',
      title: 'Simetri Koordinat',
      observePrompt: `Amati titik asal P(${alpha}°) di Kuadran I dan bayangannya P'(${relatedDeg}°) di Kuadran IV di bawah sumbu X.`,
      question:
        'Akibat pencerminan terhadap sumbu X pada sudut 360° − α, mengapa nilai cos(360° − α) tetap sama dengan +cos α?',
      options: [
        'Karena titik P dan P\' berada pada jarak mendatar kanan yang sama dari sumbu Y (x tetap), hanya tinggi y yang terbalik ke bawah (−y)',
        'Karena pencerminan terhadap sumbu X membalik nilai x menjadi −x',
        'Karena sin dan cos keduanya positif di Kuadran IV',
      ],
      correctOption:
        'Karena titik P dan P\' berada pada jarak mendatar kanan yang sama dari sumbu Y (x tetap), hanya tinggi y yang terbalik ke bawah (−y)',
      scaffoldingHint:
        'Lihat proyeksi garis biru (x) pada sumbu mendatar untuk P dan P\': apakah keduanya menumpuk di sisi kanan yang sama?',
      reasonFeedback:
        'Benar! Pencerminan terhadap sumbu X membalik atas-bawah (y → −y) tetapi mempertahankan posisi mendatar x, sehingga cos(360° − α) = +cos α dan sin(360° − α) = −sin α.',
    },
    {
      id: 'rel-360-minus-val',
      title: 'Terapkan pada Sudut',
      observePrompt: `Amati sudut ${relatedDeg}° = 360° − ${alpha}° pada lingkaran satuan dan tabel perbandingan.`,
      question: `Berapakah nilai cos ${relatedDeg}° dan sin ${relatedDeg}° berdasarkan posisinya di Kuadran IV?`,
      options: [
        `cos ${relatedDeg}° = ${rel.cosExact} (positif) dan sin ${relatedDeg}° = ${rel.sinExact} (negatif)`,
        `cos ${relatedDeg}° = -${base.cosExact} (negatif) dan sin ${relatedDeg}° = ${base.sinExact} (positif)`,
        `cos ${relatedDeg}° = ${base.cosExact} (positif) dan sin ${relatedDeg}° = ${base.sinExact} (positif)`,
      ],
      correctOption: `cos ${relatedDeg}° = ${rel.cosExact} (positif) dan sin ${relatedDeg}° = ${rel.sinExact} (negatif)`,
      scaffoldingHint: `Titik P'(${relatedDeg}°) berada di kanan sumbu Y dan di bawah sumbu X.`,
      reasonFeedback: `Tepat! Di Kuadran IV, x tetap positif (cos ${relatedDeg}° = +cos ${alpha}° = ${rel.cosExact}) sedangkan y menjadi negatif (sin ${relatedDeg}° = −sin ${alpha}° = ${rel.sinExact}).`,
    },
  ];
}

interface RelatedAnglesPageProps {
  onNavigate: (page: PageId) => void;
  resetSignal?: number;
}

export function RelatedAnglesPage({
  onNavigate,
  resetSignal = 0,
}: RelatedAnglesPageProps) {
  const [alpha, setAlpha] = useState(30);
  const [relationType, setRelationType] = useState<RelationType>('180-alpha');
  const [showFormulaSummary, setShowFormulaSummary] = useState(false);

  useEffect(() => {
    if (resetSignal > 0) {
      setAlpha(30);
      setRelationType('180-alpha');
      setShowFormulaSummary(false);
    }
  }, [resetSignal]);

  const info = getRelatedAngleInfo(alpha, relationType);

  const relationOptions: { id: RelationType; title: string; subtitle: string }[] = [
    { id: '180-alpha', title: '180° − α', subtitle: 'Kuadran II' },
    { id: '180+alpha', title: '180° + α', subtitle: 'Kuadran III' },
    { id: '360-alpha', title: '360° − α', subtitle: 'Kuadran IV' },
  ];

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-xs font-semibold text-blue-700">
          Tahap 06 · Sudut Berelasi (&gt; 90° hingga 360°, ~15 menit)
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
          Menentukan Nilai Kosinus dan Sinus Sudut Berelasi Melalui Simetri
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
          Pilih sudut acuan <span className="math-var font-semibold">α</span> di Kuadran I, lalu
          amati bagaimana pencerminan titik pada lingkaran satuan menentukan nilai{' '}
          <span className="font-semibold text-blue-700">cos</span> dan{' '}
          <span className="font-semibold text-violet-700">sin</span> untuk sudut lebih dari 90° (
          <span className="math-eq font-medium">180° − α</span>,{' '}
          <span className="math-eq font-medium">180° + α</span>, dan{' '}
          <span className="math-eq font-medium">360° − α</span>).
        </p>
      </div>

      {/* Relation Family Tabs */}
      <div className="grid grid-cols-3 gap-2 sm:gap-2.5 max-w-lg">
        {relationOptions.map((opt) => {
          const isSelected = relationType === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => setRelationType(opt.id)}
              className={`px-2.5 py-2 sm:px-4 sm:py-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                isSelected
                  ? 'bg-blue-700 text-white border-blue-700'
                  : 'bg-white text-slate-900 border-slate-200 hover:border-blue-400'
              }`}
            >
              <div className="text-xs sm:text-sm font-mono font-bold">{opt.title}</div>
              <div className={`text-[11px] sm:text-xs ${isSelected ? 'text-blue-100' : 'text-slate-600'}`}>
                {opt.subtitle}
              </div>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Sticky Unit Circle with Reflection */}
        <div className="lg:col-span-6 lg:sticky lg:top-20 bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div className="flex items-center gap-4 text-xs sm:text-sm font-medium">
              <span className="text-blue-700 font-semibold">
                Titik Asal <span className="math-var">P</span>({info.alpha}°)
              </span>
              <span className="text-violet-700 font-semibold">
                Titik Relasi <span className="math-var">P&apos;</span>({info.relatedDeg}°)
              </span>
            </div>
            <span className="text-xs font-medium text-slate-600">{info.reflectionAxis}</span>
          </div>

          <UnitCircleSVG
            angle={info.alpha}
            interactive={false}
            showProjections
            secondaryPoint={{
              deg: info.relatedDeg,
              label: `P'(${info.relatedDeg}°)`,
            }}
          />
        </div>

        {/* Right: Alpha Control + Coordinate Comparison + Discovery Prompts */}
        <div className="lg:col-span-6 space-y-5">
          {/* Alpha Control */}
          <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label htmlFor="alpha-slider" className="text-sm font-semibold text-slate-900">
                Sudut Acuan <span className="math-var">α</span>:{' '}
                <span className="font-mono font-bold text-blue-700 tabular-nums">{info.alpha}°</span>
              </label>
              <span className="text-xs sm:text-sm font-mono font-bold text-violet-700 tabular-nums">
                {info.label} = {info.relatedDeg}°
              </span>
            </div>

            <input
              id="alpha-slider"
              type="range"
              min={5}
              max={85}
              value={alpha}
              onChange={(e) => setAlpha(Number(e.target.value))}
              className="w-full trig-slider cursor-pointer"
            />

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-slate-600 mr-1">Sudut istimewa α:</span>
              {[30, 45, 60].map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setAlpha(val)}
                  className={`px-3 py-1.5 text-xs font-mono rounded-lg transition-colors cursor-pointer ${
                    alpha === val
                      ? 'bg-blue-700 text-white font-semibold'
                      : 'bg-slate-100 text-slate-800 hover:bg-blue-50'
                  }`}
                >
                  {val}°
                </button>
              ))}
            </div>
          </div>

          {/* Side-by-Side Coordinate & Trig Comparison */}
          <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
              <h2 className="text-sm font-bold text-slate-900">
                Perbandingan Koordinat &amp; Nilai
              </h2>
              <span className="text-xs font-mono text-violet-700 font-semibold">
                {info.coordTransformText}
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs sm:text-sm text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-xs text-slate-600">
                    <th className="py-2 pr-2 sm:pr-3 font-semibold">Komponen</th>
                    <th className="py-2 px-2 sm:px-3 font-semibold text-blue-700">
                      α = {info.alpha}°
                    </th>
                    <th className="py-2 pl-2 sm:pl-3 font-semibold text-violet-700">
                      {info.label} = {info.relatedDeg}°
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-mono tabular-nums">
                  <tr>
                    <td className="py-2.5 pr-2 sm:pr-3 font-sans text-slate-700">Koordinat P</td>
                    <td className="py-2.5 px-2 sm:px-3 text-blue-700">
                      ({info.baseValues.cosExact}, {info.baseValues.sinExact})
                    </td>
                    <td className="py-2.5 pl-2 sm:pl-3 text-violet-700">
                      ({info.relatedValues.cosExact}, {info.relatedValues.sinExact})
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-2 sm:pr-3 font-sans text-slate-700">cos θ = x</td>
                    <td className="py-2.5 px-2 sm:px-3 text-blue-700">{info.baseValues.cosExact}</td>
                    <td className="py-2.5 pl-2 sm:pl-3 text-violet-700">{info.relatedValues.cosExact}</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-2 sm:pr-3 font-sans text-slate-700">sin θ = y</td>
                    <td className="py-2.5 px-2 sm:px-3 text-blue-700">{info.baseValues.sinExact}</td>
                    <td className="py-2.5 pl-2 sm:pl-3 text-violet-700">{info.relatedValues.sinExact}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <GuidedDiscoveryCard
            heading="Prediksi Simetri & Alasan Matematis"
            subtitle="Perkirakan perubahan tanda koordinat akibat pencerminan terlebih dahulu sebelum menyimpulkan nilai dan rumusnya."
            prompts={buildRelationPrompts(relationType, info.alpha, info.relatedDeg)}
          />

          {/* Generalization Reveal */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-bold text-slate-900">
                  Generalisasi Rumus ({info.reflectionAxis})
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  Buka untuk mencocokkan kesimpulan simetrimu dengan bentuk aljabarnya.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowFormulaSummary((prev) => !prev)}
                className="px-4 py-2 text-xs font-semibold text-blue-800 bg-blue-50 border border-blue-200 hover:bg-blue-100 rounded-lg cursor-pointer transition-colors"
              >
                {showFormulaSummary ? 'Sembunyikan Generalisasi Rumus' : 'Simpulkan Pola Relasi'}
              </button>
            </div>

            {showFormulaSummary && (
              <div className="bg-slate-50 rounded-xl p-4 space-y-1.5 math-eq text-sm text-slate-900">
                <div>{info.cosRelationFormula}</div>
                <div>{info.sinRelationFormula}</div>
              </div>
            )}
          </div>
        </div>
      </div>

      <PageFooterNav currentPage="berelasi" onNavigate={onNavigate} />
    </div>
  );
}
