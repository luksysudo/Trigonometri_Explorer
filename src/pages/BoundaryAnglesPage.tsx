import { UnitCircleSVG } from '../components/UnitCircleSVG';
import {
  GuidedDiscoveryCard,
  type DiscoveryPromptItem,
} from '../components/GuidedDiscoveryCard';
import { PageFooterNav } from '../components/PageFooterNav';
import { BOUNDARY_ANGLES, getTrigValues } from '../utils/trigMath';
import type { PageId } from '../types/navigation';

interface BoundaryAnglesPageProps {
  angle: number;
  onAngleChange: (deg: number) => void;
  onNavigate: (page: PageId) => void;
}

const BOUNDARY_DISCOVERY_PROMPTS: DiscoveryPromptItem[] = [
  {
    id: 'b-270-axis',
    title: 'Mengapa 270° Bukan Kuadran III?',
    observePrompt:
      'Pilih sudut 270° dan perhatikan letak titik P(0, -1) terhadap garis sumbu y negatif pada lingkaran satuan.',
    sampleAngle: 270,
    sampleAngleLabel: 'Amati 270°',
    question: 'Mengapa sudut 270° tidak termasuk dalam Kuadran III ataupun Kuadran IV?',
    options: [
      'Karena titik P(0, -1) terletak tepat di atas garis sumbu y negatif yang menjadi batas kedua kuadran',
      'Karena sudut 270° memiliki nilai cos = -1 sehingga melampaui batas kuadran',
      'Karena pada sudut 270° nilai sin bernilai 0',
    ],
    correctOption:
      'Karena titik P(0, -1) terletak tepat di atas garis sumbu y negatif yang menjadi batas kedua kuadran',
    scaffoldingHint:
      'Kuadran III berisi sudut di antara sumbu x negatif dan sumbu y negatif (180° < θ < 270°). Di mana posisi tepat 270°?',
    reasonFeedback:
      'Tepat! Kuadran III mencakup daerah 180° < θ < 270° dan Kuadran IV mencakup 270° < θ < 360°, sedangkan 270° tepat berada di atas sumbu y negatif di koordinat (0, -1).',
  },
  {
    id: 'b-270-values',
    title: 'Nilai cos 270° & sin 270°',
    observePrompt:
      'Bandingkan koordinat P(0, 1) pada sudut 90° dan P(0, -1) pada sudut 270° di tabel perbandingan.',
    sampleAngle: 90,
    sampleAngleLabel: 'Amati 90°',
    question: 'Berdasarkan koordinat titik P(0, -1), mengapa nilai cos 270° = 0 dan sin 270° = -1?',
    options: [
      'Karena titik berada tepat pada sumbu y (jarak mendatar x = 0) dan satu satuan di bawah pusat (tinggi y = -1)',
      'Karena pada sumbu vertikal nilai x = -1 dan y = 0',
      'Karena semua sudut batas memiliki nilai cos dan sin sama dengan nol',
    ],
    correctOption:
      'Karena titik berada tepat pada sumbu y (jarak mendatar x = 0) dan satu satuan di bawah pusat (tinggi y = -1)',
    scaffoldingHint:
      'Ingat pasangan P = (cos θ, sin θ). Pada koordinat (0, -1), manakah nilai x dan manakah nilai y?',
    reasonFeedback:
      'Benar! Titik (0, -1) tidak bergeser ke kiri maupun ke kanan (x = cos 270° = 0), melainkan berada paling bawah lingkaran (y = sin 270° = -1)—yang juga menjadi lembah terendah grafik y = sin θ.',
  },
  {
    id: 'b-0-360',
    title: 'Perbedaan 0° dan 360°',
    observePrompt:
      'Klik bergantian tombol 0° dan 360°, lalu amati busur sudut di pusat lingkaran dan koordinat titik P.',
    sampleAngle: 360,
    sampleAngleLabel: 'Amati 360°',
    question: 'Apa persamaan dan perbedaan antara sudut 0° dan 360° pada lingkaran satuan?',
    options: [
      'Posisi titik sama di (1, 0) pada sumbu x positif, tetapi 0° belum berputar sedangkan 360° sudah satu putaran penuh',
      'Titik 0° berada di (1, 0) sedangkan 360° berada di (-1, 0)',
      'Nilai cos 360° menjadi -1 karena telah berputar penuh',
    ],
    correctOption:
      'Posisi titik sama di (1, 0) pada sumbu x positif, tetapi 0° belum berputar sedangkan 360° sudah satu putaran penuh',
    scaffoldingHint:
      'Amati koordinat P serta lengkungan busur sudut di sekitar titik asal (0, 0) saat memilih 0° dibanding 360°.',
    reasonFeedback:
      'Tepat! Baik 0° maupun 360° berakhir di koordinat (1, 0) sehingga nilai cos dan sin keduanya sama (cos = 1, sin = 0), namun secara rotasi 360° menempuh satu putaran penuh.',
  },
];

export function BoundaryAnglesPage({
  angle,
  onAngleChange,
  onNavigate,
}: BoundaryAnglesPageProps) {
  const activeAngle = BOUNDARY_ANGLES.includes(angle) ? angle : 270;
  const vals = getTrigValues(activeAngle);

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-xs font-semibold text-blue-700">
          Tahap 04 · Sudut Batas pada Sumbu (~10 menit)
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
          Sudut Batas pada Sumbu Koordinat (0°, 90°, 180°, 270°, 360°)
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
          Sudut batas terletak tepat di sumbu <span className="math-var font-semibold">x</span> atau
          sumbu <span className="math-var font-semibold">y</span>, bukan di dalam kuadran mana pun.
          Pilih salah satu sudut batas (misalnya <span className="font-mono font-semibold text-slate-900">270°</span>) untuk mengamati koordinat serta nilai kosinus dan sinusnya.
        </p>
      </div>

      {/* Boundary Angle Quick Selector */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 sm:gap-2.5 max-w-3xl">
        {BOUNDARY_ANGLES.map((deg) => {
          const isSelected = activeAngle === deg;
          const info = getTrigValues(deg);
          return (
            <button
              key={deg}
              type="button"
              onClick={() => onAngleChange(deg)}
              className={`px-3 sm:px-4 py-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                isSelected
                  ? 'bg-blue-700 text-white border-blue-700'
                  : 'bg-white text-slate-900 border-slate-200 hover:border-blue-400'
              }`}
            >
              <div className="text-sm font-mono font-bold tabular-nums">{deg}°</div>
              <div
                className={`text-xs font-mono tabular-nums ${
                  isSelected ? 'text-blue-100' : 'text-slate-600'
                }`}
              >
                ({info.cosExact}, {info.sinExact})
              </div>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Sticky Unit Circle with Boundary Axis Highlight */}
        <div className="lg:col-span-6 lg:sticky lg:top-20 bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <span className="text-sm font-semibold text-slate-900">
              Posisi pada Sumbu Koordinat
            </span>
            <span className="text-xs font-semibold text-blue-700">
              {vals.position} (Bukan di Kuadran)
            </span>
          </div>

          <UnitCircleSVG
            angle={activeAngle}
            onAngleChange={onAngleChange}
            interactive={false}
            showProjections
            highlightBoundaryAxes
          />
        </div>

        {/* Right: Exact Coordinate Table + Discovery Card */}
        <div className="lg:col-span-6 space-y-5">
          {/* Active Boundary Card */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <h2 className="text-base font-bold text-slate-900">
                Sudut Batas {vals.deg}° — {vals.position}
              </h2>
              <span className="math-eq text-sm font-semibold text-blue-700">
                <span className="math-var">P</span> = ({vals.cosExact}, {vals.sinExact})
              </span>
            </div>

            <div className="grid grid-cols-2 divide-x divide-slate-200 pt-1">
              <div className="pr-4 space-y-1">
                <div className="text-xs text-slate-600">
                  cos {vals.deg}° = <span className="math-var">x</span>
                </div>
                <div className="text-2xl font-mono font-bold text-blue-700 tabular-nums">
                  {vals.cosExact}
                </div>
                <div className="text-xs text-slate-600">
                  {vals.cos === 1
                    ? 'Posisi paling kanan (puncak cos)'
                    : vals.cos === -1
                    ? 'Posisi paling kiri (lembah cos)'
                    : 'Tepat di sumbu y (x = 0)'}
                </div>
              </div>
              <div className="pl-4 space-y-1">
                <div className="text-xs text-slate-600">
                  sin {vals.deg}° = <span className="math-var">y</span>
                </div>
                <div className="text-2xl font-mono font-bold text-violet-700 tabular-nums">
                  {vals.sinExact}
                </div>
                <div className="text-xs text-slate-600">
                  {vals.sin === 1
                    ? 'Posisi paling atas (puncak sin)'
                    : vals.sin === -1
                    ? 'Posisi paling bawah (lembah sin)'
                    : 'Tepat di sumbu x (y = 0)'}
                </div>
              </div>
            </div>
          </div>

          {/* All 5 Boundary Angles Reference */}
          <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-3">
            <h3 className="text-sm font-bold text-slate-900">
              Perbandingan Kelima Sudut Batas
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-xs sm:text-sm text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-600">
                    <th className="py-2.5 pr-1.5 sm:pr-3 font-semibold">Sudut</th>
                    <th className="hidden sm:table-cell py-2.5 px-3 font-semibold">Titik P(x, y)</th>
                    <th className="py-2.5 px-1.5 sm:px-3 font-semibold text-blue-700">cos θ = x</th>
                    <th className="py-2.5 px-1.5 sm:px-3 font-semibold text-violet-700">sin θ = y</th>
                    <th className="py-2.5 pl-1.5 sm:pl-3 font-semibold">Letak pada Sumbu</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-mono tabular-nums">
                  {BOUNDARY_ANGLES.map((deg) => {
                    const row = getTrigValues(deg);
                    const isRowActive = deg === activeAngle;
                    return (
                      <tr
                        key={deg}
                        onClick={() => onAngleChange(deg)}
                        className={`cursor-pointer transition-colors ${
                          isRowActive ? 'bg-blue-50/90 font-semibold' : 'hover:bg-slate-50'
                        }`}
                      >
                        <td className="py-2.5 pr-1.5 sm:pr-3 text-slate-900">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onAngleChange(deg);
                            }}
                            aria-label={`Pilih sudut batas ${deg} derajat`}
                            className={`px-2 sm:px-2.5 py-1 rounded-md text-xs font-mono cursor-pointer transition-colors ${
                              isRowActive
                                ? 'bg-blue-700 text-white font-bold'
                                : 'bg-slate-100 text-slate-800 hover:bg-blue-100 hover:text-blue-800'
                            }`}
                          >
                            {deg}°
                          </button>
                        </td>
                        <td className="hidden sm:table-cell py-2.5 px-3 text-slate-800">({row.cosExact}, {row.sinExact})</td>
                        <td className="py-2.5 px-1.5 sm:px-3 text-blue-700">{row.cosExact}</td>
                        <td className="py-2.5 px-1.5 sm:px-3 text-violet-700">{row.sinExact}</td>
                        <td className="py-2.5 pl-1.5 sm:pl-3 font-sans text-xs text-slate-600 whitespace-normal sm:whitespace-nowrap">{row.position}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <GuidedDiscoveryCard
            heading="Penyelidikan Sudut Batas (Prediksi & Alasan)"
            prompts={BOUNDARY_DISCOVERY_PROMPTS}
            onInspectAngle={onAngleChange}
            activeAngle={activeAngle}
          />
        </div>
      </div>

      <PageFooterNav currentPage="batas" onNavigate={onNavigate} />
    </div>
  );
}
