import { ArrowRight, Compass, Grid3X3, LineChart, CheckCircle2 } from 'lucide-react';
import { PAGES, type PageId } from '../types/navigation';
import { UnitCircleSVG } from '../components/UnitCircleSVG';
import { getTrigValues } from '../utils/trigMath';

interface HomePageProps {
  angle: number;
  onAngleChange: (deg: number) => void;
  onStartExplore: () => void;
  onNavigate: (page: PageId) => void;
}

export function HomePage({
  angle,
  onAngleChange,
  onStartExplore,
  onNavigate,
}: HomePageProps) {
  const vals = getTrigValues(angle);

  const explorationModules: {
    id: PageId;
    num: string;
    duration: string;
    title: string;
    summary: string;
    icon: typeof Compass;
  }[] = [
    {
      id: 'lingkaran',
      num: '02',
      duration: '~15 menit',
      title: 'Lingkaran Satuan, Sinus & Kosinus',
      summary:
        'Amati bagaimana sudut θ menentukan posisi titik P(cos θ, sin θ), proyeksi x dan y, serta nilai sudut istimewa.',
      icon: Compass,
    },
    {
      id: 'kuadran',
      num: '03',
      duration: '~10 menit',
      title: 'Tanda Sinus & Kosinus di Kuadran',
      summary:
        'Temukan pola tanda positif dan negatif sinus serta kosinus (termasuk sudut > 90°) dari posisi titik pada lingkaran.',
      icon: Grid3X3,
    },
    {
      id: 'batas',
      num: '04',
      duration: '~10 menit',
      title: 'Sudut Batas pada Sumbu (0°–360°)',
      summary:
        'Selidiki sudut 0°, 90°, 180°, 270°, dan 360° yang terletak tepat di sumbu koordinat, bukan di dalam kuadran.',
      icon: Compass,
    },
    {
      id: 'tabelgrafik',
      num: '05',
      duration: '~20 menit',
      title: 'Tabel & Grafik Sinus–Kosinus',
      summary:
        'Hubungkan langsung lingkaran satuan, baris tabel nilai, dan kurva grafik y = sin θ serta y = cos θ secara sinkron.',
      icon: LineChart,
    },
    {
      id: 'berelasi',
      num: '06',
      duration: '~15 menit',
      title: 'Sudut Berelasi (> 90° hingga 360°)',
      summary:
        'Tentukan nilai sinus dan kosinus pada 180° − α, 180° + α, dan 360° − α melalui simetri pencerminan titik.',
      icon: Compass,
    },
    {
      id: 'prediksi',
      num: '07',
      duration: '~10 menit',
      title: 'Latihan Prediksi & Alasan',
      summary:
        'Uji dugaan nilai, tanda, dan alasan matematismu sebelum membuka pembuktian visual lingkaran satuan dan grafik.',
      icon: CheckCircle2,
    },
  ];

  const totalModules = PAGES.length;

  return (
    <div className="space-y-8 sm:space-y-12">
      {/* Hero Split Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center pt-1 sm:pt-2">
        <div className="lg:col-span-6 space-y-5 sm:space-y-6">
          <p className="text-xs sm:text-sm font-semibold text-blue-700">
            Matematika SMA Kelas XI · 1 Pertemuan (90 Menit)
          </p>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.12] [text-wrap:balance]">
            Trigonometri Explorer
          </h1>

          <p className="text-lg sm:text-xl font-medium text-slate-700 leading-snug">
            Menghubungkan lingkaran satuan, tabel nilai, dan grafik sinus–kosinus
          </p>

          <p className="text-base text-slate-600 leading-relaxed max-w-xl">
            Media eksplorasi ini membantumu memahami mengapa nilai sinus dan kosinus pada sudut
            0°–360° (termasuk sudut di atas 90° dan sudut batas seperti 270°) memiliki nilai serta
            tanda tertentu. Geser sudutnya, amati koordinat titik{' '}
            <span className="math-var font-semibold">P</span>, lalu hubungkan dengan tabel dan
            grafiknya.
          </p>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-3.5 pt-1">
            <button
              type="button"
              onClick={onStartExplore}
              className="px-6 py-3 text-sm sm:text-base font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-xl inline-flex items-center justify-center gap-2.5 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <span>Mulai Eksplorasi</span>
              <ArrowRight className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('tabelgrafik')}
              className="px-5 py-3 text-sm sm:text-base font-medium text-slate-800 bg-white hover:bg-slate-50 border border-slate-300 rounded-xl inline-flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              Buka Tabel &amp; Grafik
            </button>
          </div>

          <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center gap-x-4 sm:gap-x-5 gap-y-1.5 text-xs sm:text-sm text-slate-600">
            <span className="whitespace-nowrap">{totalModules} Tahap Terarah</span>
            <span className="hidden sm:inline" aria-hidden="true">·</span>
            <span className="whitespace-nowrap">Alokasi 90 Menit</span>
            <span className="hidden sm:inline" aria-hidden="true">·</span>
            <span className="whitespace-nowrap">Rentang 0° – 360°</span>
          </div>
        </div>

        {/* Live Interactive Preview Stage */}
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 space-y-4">
          <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3">
            <div className="min-w-0">
              <h2 className="text-sm font-semibold text-slate-900">
                Pratinjau Lingkaran Satuan Interaktif
              </h2>
              <p className="text-xs text-slate-600 mt-0.5">
                Seret titik P untuk melihat perubahan cos θ (x) dan sin θ (y)
              </p>
            </div>
            <span className="font-mono text-sm font-bold text-blue-700 tabular-nums whitespace-nowrap shrink-0">
              <span className="math-var font-normal">θ</span> = {vals.deg}°
            </span>
          </div>

          <UnitCircleSVG
            angle={angle}
            onAngleChange={onAngleChange}
            interactive
            size={350}
            compact
          />

          <div className="grid grid-cols-3 divide-x divide-slate-200 border-t border-slate-100 pt-3 text-center">
            <div className="px-2">
              <div className="text-xs text-slate-600">
                cos <span className="math-var">θ</span> (<span className="math-var">x</span>)
              </div>
              <div className="text-base font-mono font-bold text-blue-700 tabular-nums mt-0.5">
                {vals.cosExact}
              </div>
            </div>
            <div className="px-2">
              <div className="text-xs text-slate-600">
                sin <span className="math-var">θ</span> (<span className="math-var">y</span>)
              </div>
              <div className="text-base font-mono font-bold text-violet-700 tabular-nums mt-0.5">
                {vals.sinExact}
              </div>
            </div>
            <div className="px-2">
              <div className="text-xs text-slate-600">Posisi</div>
              <div className="text-xs sm:text-sm font-semibold text-slate-900 mt-1">
                {vals.position}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Focused Learning Objectives Strip (TP 1 & TP 2) */}
      <section aria-labelledby="tujuan-pembelajaran-heading" className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2">
          <div className="text-xs font-semibold text-blue-700">
            Tujuan Pembelajaran 1 (TP 1)
          </div>
          <p className="text-sm text-slate-700 leading-relaxed">
            Menghubungkan posisi sudut pada lingkaran satuan dengan nilai sinus dan kosinus serta
            grafiknya untuk menjelaskan tanda dan nilai pada sudut istimewa 0°–360°, termasuk sudut
            pada sumbu koordinat.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2">
          <div className="text-xs font-semibold text-blue-700">
            Tujuan Pembelajaran 2 (TP 2)
          </div>
          <p className="text-sm text-slate-700 leading-relaxed">
            Menentukan nilai sinus dan kosinus pada sudut istimewa dan sudut berelasi dalam rentang
            0°–360° serta menjelaskan alasan matematis berdasarkan posisi sudut atau koordinatnya.
          </p>
        </div>
      </section>

      {/* Exploration Roadmap Grid */}
      <section aria-labelledby="alur-eksplorasi-heading" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-slate-200 pb-4">
          <div>
            <h2 id="alur-eksplorasi-heading" className="text-2xl font-bold text-slate-900">
              Alur Eksplorasi 1 Pertemuan (90 Menit)
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Ikuti tahapan secara berurutan agar keterhubungan lingkaran satuan, tabel, dan grafik
              terbangun utuh.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('rangkuman')}
            className="text-sm font-semibold text-blue-700 hover:text-blue-900 hover:underline self-start sm:self-auto cursor-pointer"
          >
            Lihat Rangkuman Konsep →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {explorationModules.map((mod) => {
            const Icon = mod.icon;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => onNavigate(mod.id)}
                className="text-left bg-white border border-slate-200 hover:border-blue-500 rounded-2xl p-5 flex flex-col justify-between gap-4 transition-colors cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs text-slate-500 font-mono font-medium">
                    <span>
                      {mod.num} · <span className="font-sans">{mod.duration}</span>
                    </span>
                    <Icon className="w-4 h-4 text-slate-500 group-hover:text-blue-700 transition-colors" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                    {mod.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {mod.summary}
                  </p>
                </div>
                <span className="text-xs font-semibold text-blue-700 group-hover:translate-x-0.5 transition-transform inline-flex items-center gap-1">
                  Buka modul <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
