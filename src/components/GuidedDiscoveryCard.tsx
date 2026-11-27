import { useEffect, useState } from 'react';
import { CheckCircle2, Compass, HelpCircle } from 'lucide-react';

export interface DiscoveryPromptItem {
  id: string;
  title: string;
  observePrompt: string;
  sampleAngle?: number;
  sampleAngleLabel?: string;
  question: string;
  options: string[];
  correctOption: string;
  scaffoldingHint: string;
  reasonFeedback: string;
}

interface GuidedDiscoveryCardProps {
  heading: string;
  subtitle?: string;
  prompts: DiscoveryPromptItem[];
  onInspectAngle?: (deg: number) => void;
  activeAngle?: number;
  accent?: 'blue' | 'violet';
}

export function GuidedDiscoveryCard({
  heading,
  subtitle = 'Amati visualisasi terlebih dahulu, pilih prediksimu, lalu periksa alasan matematisnya.',
  prompts,
  onInspectAngle,
  activeAngle,
}: GuidedDiscoveryCardProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedByPrompt, setSelectedByPrompt] = useState<Record<string, string>>({});
  const [statusByPrompt, setStatusByPrompt] = useState<
    Record<string, 'idle' | 'correct' | 'hint'>
  >({});

  const safeIndex = Math.min(activeIndex, Math.max(0, prompts.length - 1));
  const item = prompts[safeIndex];

  useEffect(() => {
    setActiveIndex(0);
  }, [prompts.length]);

  if (!item) return null;

  const selectedOption = selectedByPrompt[item.id] ?? '';
  const status = statusByPrompt[item.id] ?? 'idle';
  const completedCount = prompts.filter((p) => statusByPrompt[p.id] === 'correct').length;

  const handleSelectOption = (option: string) => {
    setSelectedByPrompt((prev) => ({ ...prev, [item.id]: option }));
    if (status === 'hint') {
      setStatusByPrompt((prev) => ({ ...prev, [item.id]: 'idle' }));
    }
  };

  const handleCheck = () => {
    if (!selectedOption) return;
    setStatusByPrompt((prev) => ({
      ...prev,
      [item.id]: selectedOption === item.correctOption ? 'correct' : 'hint',
    }));
  };

  return (
    <section
      aria-label={heading}
      className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="space-y-1">
          <h3 className="text-base font-bold text-slate-900">{heading}</h3>
          <p className="text-xs sm:text-sm text-slate-600">{subtitle}</p>
        </div>
        <span className="text-xs font-semibold text-slate-700 tabular-nums shrink-0">
          {completedCount}/{prompts.length} Terbukti
        </span>
      </div>

      {/* Step tabs when multiple prompts */}
      {prompts.length > 1 && (
        <div className="flex flex-wrap gap-2">
          {prompts.map((p, idx) => {
            const isCurrent = idx === safeIndex;
            const isDone = statusByPrompt[p.id] === 'correct';
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer inline-flex items-center gap-1.5 text-left sm:whitespace-nowrap ${
                  isCurrent
                    ? 'bg-blue-700 text-white border-blue-700'
                    : isDone
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:border-emerald-400'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-blue-300 hover:bg-white'
                }`}
              >
                <span>
                  {idx + 1}. {p.title}
                </span>
                {isDone && (
                  <CheckCircle2
                    className={`w-3.5 h-3.5 ${isCurrent ? 'text-blue-200' : 'text-emerald-600'}`}
                  />
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* Observation Step (clean soft surface, no nested bordered box) */}
      <div className="bg-slate-50 rounded-xl p-4 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold text-blue-700">
            Langkah 1 · Amati
          </span>
          {onInspectAngle && item.sampleAngle !== undefined && (
            <button
              type="button"
              onClick={() => onInspectAngle(item.sampleAngle!)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap ${
                activeAngle === item.sampleAngle
                  ? 'bg-blue-700 text-white border-blue-700'
                  : 'bg-white text-blue-800 border-blue-200 hover:bg-blue-50'
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              <span>{item.sampleAngleLabel ?? `Amati sudut ${item.sampleAngle}°`}</span>
            </button>
          )}
        </div>
        <p className="text-sm text-slate-700 leading-relaxed">{item.observePrompt}</p>
      </div>

      {/* Prediction & Reason Step */}
      <div className="space-y-3">
        <div className="text-xs font-semibold text-slate-700">
          Langkah 2 · Prediksi &amp; Alasan Matematis
        </div>
        <p className="text-sm sm:text-base font-semibold text-slate-900 leading-snug">
          {item.question}
        </p>

        <div className="space-y-2">
          {item.options.map((opt) => {
            const isChosen = selectedOption === opt;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => handleSelectOption(opt)}
                aria-pressed={isChosen}
                className={`w-full text-left px-4 py-3 rounded-xl border text-sm leading-relaxed transition-colors cursor-pointer ${
                  isChosen
                    ? 'bg-blue-50 border-blue-600 text-blue-950 font-semibold'
                    : 'bg-white border-slate-200 text-slate-800 hover:border-blue-300 hover:bg-slate-50/70'
                }`}
              >
                {opt}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="button"
            disabled={!selectedOption}
            onClick={handleCheck}
            className="px-4 py-2 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 disabled:bg-slate-300 disabled:text-slate-600 disabled:cursor-not-allowed rounded-lg transition-colors cursor-pointer"
          >
            Periksa Penjelasan
          </button>

          {status === 'correct' && safeIndex < prompts.length - 1 && (
            <button
              type="button"
              onClick={() => setActiveIndex(safeIndex + 1)}
              className="px-3.5 py-2 text-sm font-semibold text-blue-800 bg-blue-50 border border-blue-200 hover:bg-blue-100 rounded-lg cursor-pointer transition-colors"
            >
              Penyelidikan Berikutnya →
            </button>
          )}
        </div>
      </div>

      {/* Mathematical Reason Feedback */}
      {status === 'hint' && (
        <div
          role="status"
          className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-950 flex items-start gap-2.5"
        >
          <HelpCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <div className="font-bold text-amber-950">Petunjuk Pengamatan</div>
            <p className="leading-relaxed">{item.scaffoldingHint}</p>
          </div>
        </div>
      )}

      {status === 'correct' && (
        <div
          role="status"
          className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-sm text-emerald-950 flex items-start gap-2.5"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <div className="font-bold text-emerald-950">Alasan Matematis Tepat</div>
            <p className="leading-relaxed">{item.reasonFeedback}</p>
          </div>
        </div>
      )}
    </section>
  );
}
