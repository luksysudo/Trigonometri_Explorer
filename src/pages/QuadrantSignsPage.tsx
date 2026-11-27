import { useState } from 'react';
import { CheckCircle2, HelpCircle } from 'lucide-react';
import { UnitCircleSVG } from '../components/UnitCircleSVG';
import {
  GuidedDiscoveryCard,
  type DiscoveryPromptItem,
} from '../components/GuidedDiscoveryCard';
import { PageFooterNav } from '../components/PageFooterNav';
import { getTrigValues } from '../utils/trigMath';
import type { PageId } from '../types/navigation';

const QUADRANT_REASON_PROMPTS: DiscoveryPromptItem[] = [
  {
    id: 'qr-q3-sincos',
    title: 'Sudut > 90° di Kuadran III',
    observePrompt:
      'Geser titik P ke Kuadran III (misal 225°) dan perhatikan posisi titik P terhadap sumbu x dan sumbu y.',
    sampleAngle: 225,
    sampleAngleLabel: 'Amati 225°',
    question:
      'Mengapa di Kuadran III baik nilai cos θ maupun sin θ sama-sama bernilai negatif?',
    options: [
      'Karena titik P berada di sebelah kiri sumbu y (x negatif) dan sekaligus di bawah sumbu x (y negatif)',
      'Karena semua sudut yang lebih besar dari 180° selalu bernilai negatif untuk cos dan positif untuk sin',
      'Karena jari-jari lingkaran di Kuadran III mengarah berlawanan sehingga r bernilai negatif',
    ],
    correctOption:
      'Karena titik P berada di sebelah kiri sumbu y (x negatif) dan sekaligus di bawah sumbu x (y negatif)',
    scaffoldingHint:
      'Periksa garis biru (x = cos θ) dan garis ungu (y = sin θ) pada Kuadran III: berada di kanan/kiri dan atas/bawah pusat (0, 0)?',
    reasonFeedback:
      'Tepat sekali! Jari-jari r selalu bernilai 1, tetapi posisi titik P di Kuadran III membuat koordinat x < 0 (cos negatif) dan koordinat y < 0 (sin negatif).',
  },
  {
    id: 'qr-q2-q4',
    title: 'Bandingkan II & IV',
    observePrompt:
      'Bandingkan titik P di Kuadran II (135°) dan Kuadran IV (315°). Amati tanda koordinat x (cos) dan y (sin) keduanya.',
    sampleAngle: 315,
    sampleAngleLabel: 'Amati 315°',
    question:
      'Apa kesimpulan paling tepat untuk menentukan tanda sinus dan kosinus tanpa menghafal?',
    options: [
      'Tentukan letak titik P terhadap sumbu x dan y: cos θ mengikuti tanda x (kanan +, kiri −) dan sin θ mengikuti tanda y (atas +, bawah −)',
      'Hafalkan saja bahwa sudut di atas 90° selalu menghasilkan sinus negatif',
      'Nilai cos θ dan sin θ selalu memiliki tanda yang sama di setiap kuadran',
    ],
    correctOption:
      'Tentukan letak titik P terhadap sumbu x dan y: cos θ mengikuti tanda x (kanan +, kiri −) dan sin θ mengikuti tanda y (atas +, bawah −)',
    scaffoldingHint:
      'Ingat posisi titik P = (cos θ, sin θ): sumbu y membedakan x positif/negatif, sedangkan sumbu x membedakan y positif/negatif.',
    reasonFeedback:
      'Benar! Di Kuadran II hanya sin yang positif karena di atas sumbu x, sedangkan di Kuadran IV hanya cos yang positif karena di kanan sumbu y.',
  },
];

interface QuadrantSignsPageProps {
  angle: number;
  onAngleChange: (deg: number) => void;
  onNavigate: (page: PageId) => void;
}

type SignChoice = 'Positif' | 'Negatif' | '';

interface QuadrantGuess {
  sin: SignChoice;
  cos: SignChoice;
}

const QUADRANT_SAMPLES: {
  q: 1 | 2 | 3 | 4;
  label: string;
  sampleDeg: number;
  expected: { sin: 'Positif' | 'Negatif'; cos: 'Positif' | 'Negatif' };
}[] = [
  { q: 1, label: 'Kuadran I (0° – 90°)', sampleDeg: 45, expected: { sin: 'Positif', cos: 'Positif' } },
  { q: 2, label: 'Kuadran II (90° – 180°)', sampleDeg: 135, expected: { sin: 'Positif', cos: 'Negatif' } },
  { q: 3, label: 'Kuadran III (180° – 270°)', sampleDeg: 225, expected: { sin: 'Negatif', cos: 'Negatif' } },
  { q: 4, label: 'Kuadran IV (270° – 360°)', sampleDeg: 315, expected: { sin: 'Negatif', cos: 'Positif' } },
];

export function QuadrantSignsPage({
  angle,
  onAngleChange,
  onNavigate,
}: QuadrantSignsPageProps) {
  const vals = getTrigValues(angle);
  const activeQ = vals.quadrantNumber ?? 1;

  const [guesses, setGuesses] = useState<Record<number, QuadrantGuess>>({
    1: { sin: '', cos: '' },
    2: { sin: '', cos: '' },
    3: { sin: '', cos: '' },
    4: { sin: '', cos: '' },
  });

  const [verifiedQuadrants, setVerifiedQuadrants] = useState<Record<number, boolean>>({
    1: false,
    2: false,
    3: false,
    4: false,
  });

  const [feedbackMsg, setFeedbackMsg] = useState<{
    type: 'success' | 'hint';
    text: string;
  } | null>(null);

  const [showFullSummary, setShowFullSummary] = useState(false);

  const currentGuess = guesses[activeQ];
  const expected = QUADRANT_SAMPLES.find((item) => item.q === activeQ)!.expected;

  const selectQuadrantSample = (sampleDeg: number) => {
    setFeedbackMsg(null);
    onAngleChange(sampleDeg);
  };

  const updateGuess = (fn: 'sin' | 'cos', value: 'Positif' | 'Negatif') => {
    setFeedbackMsg(null);
    setGuesses((prev) => ({
      ...prev,
      [activeQ]: {
        ...prev[activeQ],
        [fn]: value,
      },
    }));
  };

  const checkConjecture = () => {
    if (!currentGuess.sin || !currentGuess.cos) {
      setFeedbackMsg({
        type: 'hint',
        text: 'Pilih tanda Positif atau Negatif untuk cos θ dan sin θ terlebih dahulu sebelum memeriksa dugaan.',
      });
      return;
    }

    const sinOk = currentGuess.sin === expected.sin;
    const cosOk = currentGuess.cos === expected.cos;

    if (sinOk && cosOk) {
      const updated = { ...verifiedQuadrants, [activeQ]: true };
      setVerifiedQuadrants(updated);
      setFeedbackMsg({
        type: 'success',
        text: `Tepat sekali! Di Kuadran ${activeQ}, posisi titik P membuat koordinat x ${expected.cos.toLowerCase()} (cos ${expected.cos.toLowerCase()}) dan koordinat y ${expected.sin.toLowerCase()} (sin ${expected.sin.toLowerCase()}).`,
      });
      if (Object.values(updated).every(Boolean)) {
        setShowFullSummary(true);
      }
    } else {
      const hints: string[] = [];
      if (!cosOk) {
        hints.push(
          'Periksa posisi titik P terhadap sumbu y: apakah koordinat x (cos θ) berada di sebelah kanan (positif) atau kiri (negatif)?'
        );
      }
      if (!sinOk) {
        hints.push(
          'Periksa posisi titik P terhadap sumbu x: apakah koordinat y (sin θ) berada di atas (positif) atau bawah (negatif)?'
        );
      }
      setFeedbackMsg({
        type: 'hint',
        text: hints[0],
      });
    }
  };

  const discoveredCount = Object.values(verifiedQuadrants).filter(Boolean).length;

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-xs font-semibold text-blue-700">
          Tahap 03 · Tanda Sinus &amp; Kosinus di Kuadran (~10 menit)
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
          Menemukan Pola Tanda Kosinus dan Sinus di Tiap Kuadran
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
          Pindahkan titik <span className="math-var font-semibold">P</span> ke setiap kuadran (termasuk sudut lebih dari 90°), amati tanda koordinat{' '}
          <span className="math-var font-semibold">x</span> dan{' '}
          <span className="math-var font-semibold">y</span>, lalu tentukan tanda kosinus dan sinusnya.
        </p>
      </div>

      {/* Quadrant Switcher */}
      <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2">
        {QUADRANT_SAMPLES.map((item) => {
          const isActive = !vals.isBoundary && vals.quadrantNumber === item.q;
          const isVerified = verifiedQuadrants[item.q];
          return (
            <button
              key={item.q}
              type="button"
              onClick={() => selectQuadrantSample(item.sampleDeg)}
              className={`px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium rounded-xl border transition-colors cursor-pointer flex items-center justify-between sm:justify-start gap-2 ${
                isActive
                  ? 'bg-blue-700 text-white border-blue-700'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-blue-400'
              }`}
            >
              <span>{item.label}</span>
              {isVerified && (
                <CheckCircle2
                  className={`w-4 h-4 shrink-0 ${isActive ? 'text-blue-200' : 'text-emerald-600'}`}
                />
              )}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Sticky Interactive Unit Circle + Angle Slider */}
        <div className="lg:col-span-6 lg:sticky lg:top-20 bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <span className="text-sm font-semibold text-slate-900">
              Posisi Titik <span className="math-var">P</span> ({vals.deg}°)
            </span>
            <span className="text-xs font-semibold text-blue-700">
              {vals.position}
            </span>
          </div>

          <UnitCircleSVG
            angle={angle}
            onAngleChange={(deg) => {
              setFeedbackMsg(null);
              onAngleChange(deg);
            }}
            interactive
            showProjections
          />

          <div className="pt-2 space-y-2">
            <div className="flex justify-between text-xs font-medium text-slate-700">
              <label htmlFor="quadrant-angle-slider">Geser Sudut Eksplorasi</label>
              <span className="font-mono tabular-nums text-blue-700 font-semibold">{vals.deg}°</span>
            </div>
            <input
              id="quadrant-angle-slider"
              type="range"
              min={0}
              max={360}
              value={vals.deg}
              onChange={(e) => {
                setFeedbackMsg(null);
                onAngleChange(Number(e.target.value));
              }}
              className="w-full trig-slider cursor-pointer"
            />
          </div>

          <div className="grid grid-cols-2 divide-x divide-slate-200 pt-3 border-t border-slate-100">
            <div className="pr-4">
              <div className="text-xs text-slate-600">
                Koordinat <span className="math-var">x</span> (cos <span className="math-var">θ</span>)
              </div>
              <div className="text-sm sm:text-base font-mono font-bold text-blue-700 mt-0.5 tabular-nums">
                {vals.cosDecimal} ({vals.cosSign})
              </div>
            </div>
            <div className="pl-4">
              <div className="text-xs text-slate-600">
                Koordinat <span className="math-var">y</span> (sin <span className="math-var">θ</span>)
              </div>
              <div className="text-sm sm:text-base font-mono font-bold text-violet-700 mt-0.5 tabular-nums">
                {vals.sinDecimal} ({vals.sinSign})
              </div>
            </div>
          </div>
        </div>

        {/* Right: Guided Questions + Student Sign Conjecture */}
        <div className="lg:col-span-6 space-y-5">
          {/* Interactive Conjecture Activity */}
          <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <h2 className="text-base font-bold text-slate-900">
                Tentukan Dugaan Tanda — Kuadran {activeQ}
              </h2>
              <span className="text-xs font-semibold text-slate-600 tabular-nums">
                {discoveredCount}/4 Kuadran Terbukti
              </span>
            </div>

            {vals.isBoundary && (
              <div className="text-xs sm:text-sm text-amber-950 bg-amber-50 border border-amber-200 rounded-xl p-3.5 space-y-2">
                <p>
                  Saat ini sudut {vals.deg}° berada tepat di sumbu batas ({vals.position}), bukan di dalam kuadran. Geser sudut ke dalam salah satu kuadran atau selidiki sudut batas di tahap berikutnya.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('batas')}
                  className="text-xs font-semibold text-blue-800 hover:underline cursor-pointer"
                >
                  Selidiki {vals.deg}° di Tahap Sudut Batas →
                </button>
              </div>
            )}

            <div className="space-y-3">
              {(
                [
                  { key: 'cos', label: 'Tanda cos θ (dari koordinat x)' },
                  { key: 'sin', label: 'Tanda sin θ (dari koordinat y)' },
                ] as const
              ).map((row) => (
                <div
                  key={row.key}
                  className="flex flex-wrap items-center justify-between gap-2 py-2.5 border-b border-slate-100 last:border-b-0"
                >
                  <span className="text-sm font-medium text-slate-800">{row.label}</span>
                  <div className="flex items-center gap-2">
                    {(['Positif', 'Negatif'] as const).map((opt) => {
                      const selected = currentGuess[row.key] === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => updateGuess(row.key, opt)}
                          className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                            selected
                              ? opt === 'Positif'
                                ? 'bg-blue-700 text-white border-blue-700'
                                : 'bg-slate-800 text-white border-slate-800'
                              : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          {opt === 'Positif' ? 'Positif (+)' : 'Negatif (−)'}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={checkConjecture}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors cursor-pointer"
              >
                Periksa Dugaan
              </button>

              {!showFullSummary && (
                <button
                  type="button"
                  onClick={() => setShowFullSummary((prev) => !prev)}
                  className="px-4 py-2.5 text-xs font-semibold text-slate-700 hover:text-blue-700 underline cursor-pointer"
                >
                  Buka Ringkasan Pola
                </button>
              )}
            </div>

            {feedbackMsg && (
              <div
                role="status"
                className={`rounded-xl p-4 text-sm flex items-start gap-2.5 ${
                  feedbackMsg.type === 'success'
                    ? 'bg-emerald-50 border border-emerald-200 text-emerald-950'
                    : 'bg-amber-50 border border-amber-200 text-amber-950'
                }`}
              >
                {feedbackMsg.type === 'success' ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                ) : (
                  <HelpCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                )}
                <p className="leading-relaxed">{feedbackMsg.text}</p>
              </div>
            )}
          </div>

          <GuidedDiscoveryCard
            heading="Uji Alasan Matematis Tanda Kuadran"
            prompts={QUADRANT_REASON_PROMPTS}
            onInspectAngle={(deg) => {
              setFeedbackMsg(null);
              onAngleChange(deg);
            }}
            activeAngle={vals.deg}
          />
        </div>
      </div>

      {/* Ringkasan Pola */}
      {showFullSummary && (
        <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <h2 className="text-base sm:text-lg font-bold text-slate-900">
              Ringkasan Pola Tanda Kosinus dan Sinus
            </h2>
            <span className="text-xs font-semibold text-emerald-700">
              Hasil Penemuan Pola
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-slate-600">
                  <th className="py-2.5 pr-2 sm:pr-4 font-semibold">Kuadran</th>
                  <th className="py-2.5 px-2 sm:px-4 font-semibold">Koordinat (x, y)</th>
                  <th className="py-2.5 px-2 sm:px-4 font-semibold text-blue-700">cos θ = x</th>
                  <th className="py-2.5 pl-2 sm:pl-4 font-semibold text-violet-700">sin θ = y</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="py-2.5 pr-2 sm:pr-4 font-semibold text-slate-900">Kuadran I (0°–90°)</td>
                  <td className="py-2.5 px-2 sm:px-4 font-mono">(+, +)</td>
                  <td className="py-2.5 px-2 sm:px-4 text-blue-700 font-semibold">Positif (+)</td>
                  <td className="py-2.5 pl-2 sm:pl-4 text-blue-700 font-semibold">Positif (+)</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-2 sm:pr-4 font-semibold text-slate-900">Kuadran II (90°–180°)</td>
                  <td className="py-2.5 px-2 sm:px-4 font-mono">(−, +)</td>
                  <td className="py-2.5 px-2 sm:px-4 text-rose-700 font-semibold">Negatif (−)</td>
                  <td className="py-2.5 pl-2 sm:pl-4 text-blue-700 font-semibold">Positif (+)</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-2 sm:pr-4 font-semibold text-slate-900">Kuadran III (180°–270°)</td>
                  <td className="py-2.5 px-2 sm:px-4 font-mono">(−, −)</td>
                  <td className="py-2.5 px-2 sm:px-4 text-rose-700 font-semibold">Negatif (−)</td>
                  <td className="py-2.5 pl-2 sm:pl-4 text-rose-700 font-semibold">Negatif (−)</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-2 sm:pr-4 font-semibold text-slate-900">Kuadran IV (270°–360°)</td>
                  <td className="py-2.5 px-2 sm:px-4 font-mono">(+, −)</td>
                  <td className="py-2.5 px-2 sm:px-4 text-blue-700 font-semibold">Positif (+)</td>
                  <td className="py-2.5 pl-2 sm:pl-4 text-rose-700 font-semibold">Negatif (−)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      <PageFooterNav currentPage="kuadran" onNavigate={onNavigate} />
    </div>
  );
}
