import { useState } from 'react';
import { CheckCircle2, HelpCircle, Eye, ArrowRight } from 'lucide-react';
import { UnitCircleSVG } from '../components/UnitCircleSVG';
import { PageFooterNav } from '../components/PageFooterNav';
import {
  PREDICTION_TASKS,
  getRelatedAngleInfo,
  getTrigValues,
} from '../utils/trigMath';
import type { PageId } from '../types/navigation';

interface PredictionPageProps {
  onNavigate: (page: PageId) => void;
}

export function PredictionPage({ onNavigate }: PredictionPageProps) {
  const [taskIndex, setTaskIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string>('');
  const [submissionState, setSubmissionState] = useState<
    'idle' | 'correct' | 'incorrect'
  >('idle');
  const [completedIds, setCompletedIds] = useState<Set<string>>(new Set());

  const task = PREDICTION_TASKS[taskIndex];
  const vals = getTrigValues(task.angleDeg);
  const relatedInfo = task.relationInfo
    ? getRelatedAngleInfo(task.relationInfo.alpha, task.relationInfo.type)
    : null;

  const selectTask = (index: number) => {
    setTaskIndex(index);
    setSelectedOption('');
    setSubmissionState('idle');
  };

  const handleSubmitPrediction = () => {
    if (!selectedOption) return;
    if (selectedOption === task.correctOption) {
      setSubmissionState('correct');
      setCompletedIds((prev) => new Set(prev).add(task.id));
    } else {
      setSubmissionState('incorrect');
    }
  };

  const handleNextTask = () => {
    if (taskIndex < PREDICTION_TASKS.length - 1) {
      selectTask(taskIndex + 1);
    }
  };

  const isVisualRevealed = submissionState !== 'idle';

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-xs font-semibold text-blue-700">
          Tahap 07 · Latihan Prediksi &amp; Alasan Matematis (~10 menit)
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
          Prediksi Nilai &amp; Alasan Sebelum Membuka Visualisasi
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
          Gunakan pemahamanmu tentang koordinat titik{' '}
          <span className="math-eq font-semibold">
            <span className="math-var">P</span>(cos <span className="math-var">θ</span>, sin <span className="math-var">θ</span>)
          </span>
          , sudut batas, grafik, dan simetri sudut berelasi untuk memprediksi hasil sebelum
          pembuktian visual dibuka.
        </p>
      </div>

      {/* Task Stepper Navigation */}
      <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-stretch sm:items-center gap-2">
        {PREDICTION_TASKS.map((item, idx) => {
          const isCurrent = idx === taskIndex;
          const isDone = completedIds.has(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => selectTask(idx)}
              className={`px-3 sm:px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer flex items-center justify-between gap-1.5 text-left sm:whitespace-nowrap ${
                isCurrent
                  ? 'bg-blue-700 text-white border-blue-700'
                  : isDone
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:border-emerald-400'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-blue-400'
              }`}
            >
              <span>{idx + 1}. {item.categoryLabel}</span>
              {isDone && (
                <CheckCircle2
                  className={`w-3.5 h-3.5 shrink-0 ${isCurrent ? 'text-blue-200' : 'text-emerald-600'}`}
                />
              )}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Prediction Prompt & Feedback */}
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 border-b border-slate-100 pb-3">
            <span className="font-semibold text-blue-700">
              {task.objective} · {task.categoryLabel}
            </span>
            <span className="tabular-nums font-medium">
              Tantangan {taskIndex + 1} dari {PREDICTION_TASKS.length} ({completedIds.size} selesai)
            </span>
          </div>

          <h2 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
            {task.prompt}
          </h2>

          {/* Answer Options */}
          <div className="space-y-2.5" role="radiogroup" aria-label="Pilihan prediksi">
            {task.options.map((opt) => {
              const isChosen = selectedOption === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    setSelectedOption(opt);
                    if (submissionState === 'incorrect') {
                      setSubmissionState('idle');
                    }
                  }}
                  aria-pressed={isChosen}
                  className={`w-full text-left px-4 py-3 rounded-xl border text-sm font-medium leading-relaxed transition-colors cursor-pointer ${
                    isChosen
                      ? 'bg-blue-50 border-blue-600 text-blue-950 font-semibold'
                      : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50 hover:border-slate-300'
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
              onClick={handleSubmitPrediction}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 disabled:bg-slate-300 disabled:text-slate-600 disabled:cursor-not-allowed rounded-lg transition-colors cursor-pointer"
            >
              Periksa Prediksi
            </button>

            {submissionState === 'correct' && taskIndex < PREDICTION_TASKS.length - 1 && (
              <button
                type="button"
                onClick={handleNextTask}
                className="px-4 py-2.5 text-sm font-semibold text-blue-800 bg-blue-50 border border-blue-200 hover:bg-blue-100 rounded-lg inline-flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <span>Soal Berikutnya</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Feedback Box */}
          {submissionState === 'correct' && (
            <div
              role="status"
              data-testid="prediction-feedback-correct"
              className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 space-y-1.5 text-emerald-950"
            >
              <div className="flex items-center gap-2 font-bold text-sm text-emerald-900">
                <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                <span>Prediksimu Tepat</span>
              </div>
              <p className="text-sm leading-relaxed">{task.correctFeedback}</p>
            </div>
          )}

          {submissionState === 'incorrect' && (
            <div
              role="status"
              data-testid="prediction-feedback-hint"
              className="bg-amber-50 border border-amber-200 rounded-xl p-4 space-y-1.5 text-amber-950"
            >
              <div className="flex items-center gap-2 font-bold text-sm text-amber-950">
                <HelpCircle className="w-5 h-5 text-amber-700 shrink-0" />
                <span>Mari Periksa Bersama</span>
              </div>
              <p className="text-sm leading-relaxed">{task.scaffoldingHint}</p>
              <p className="text-xs text-amber-900 pt-1">
                Amati visualisasi di sebelah kanan, lalu pilih kembali prediksimu.
              </p>
            </div>
          )}
        </div>

        {/* Right: Gated Visualization Stage */}
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-4 sm:p-6">
          {!isVisualRevealed ? (
            <div
              data-testid="prediction-locked-visual"
              className="min-h-[280px] sm:min-h-[380px] flex flex-col items-center justify-center text-center px-5 sm:px-6 py-8 sm:py-10 bg-slate-50 border border-dashed border-slate-300 rounded-xl space-y-3"
            >
              <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center">
                <Eye className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900">
                Visualisasi Menunggu Prediksimu
              </h3>
              <p className="text-sm text-slate-600 max-w-sm leading-relaxed">
                Bayangkan posisi sudut <span className="font-mono font-semibold text-slate-800">{task.angleDeg}°</span>{' '}
                pada lingkaran satuan terlebih dahulu. Pilih salah satu jawaban di sebelah kiri dan
                tekan <span className="font-semibold text-slate-800">Periksa Prediksi</span>.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <span className="text-sm font-semibold text-slate-900">
                  Bukti Visual — Sudut {task.angleDeg}°
                </span>
                <span className="text-xs font-semibold text-blue-700">
                  {vals.position}
                </span>
              </div>

              {relatedInfo ? (
                <UnitCircleSVG
                  angle={relatedInfo.alpha}
                  interactive={false}
                  showProjections
                  secondaryPoint={{
                    deg: relatedInfo.relatedDeg,
                    label: `P'(${relatedInfo.relatedDeg}°)`,
                  }}
                />
              ) : task.showGraph ? (
                <div className="space-y-4">
                  <svg
                    viewBox="0 0 540 205"
                    role="img"
                    aria-label={`Grafik sinus dan kosinus serta lingkaran satuan pada ${task.angleDeg} derajat`}
                    className="w-full h-auto"
                  >
                    <circle cx={90} cy={100} r={65} fill="none" stroke="#94A3B8" strokeWidth="1.5" />
                    <line x1={18} y1={100} x2={162} y2={100} stroke="#64748B" strokeWidth="1" />
                    <line x1={90} y1={28} x2={90} y2={172} stroke="#64748B" strokeWidth="1" />
                    <line
                      x1={90}
                      y1={100}
                      x2={90 + vals.x * 65}
                      y2={100 - vals.y * 65}
                      stroke="#0F172A"
                      strokeWidth="2"
                    />
                    <circle
                      cx={90 + vals.x * 65}
                      cy={100 - vals.y * 65}
                      r={5.5}
                      fill="#1D4ED8"
                      stroke="#FFFFFF"
                      strokeWidth="1.5"
                    />

                    <line x1={200} y1={100} x2={510} y2={100} stroke="#64748B" strokeWidth="1" />
                    <line x1={200} y1={28} x2={200} y2={172} stroke="#64748B" strokeWidth="1" />

                    {/* Cosine curve (blue) */}
                    <polyline
                      fill="none"
                      stroke="#1D4ED8"
                      strokeWidth="2"
                      strokeDasharray="4 3"
                      points={Array.from({ length: 73 }, (_, i) => {
                        const d = i * 5;
                        const x = 200 + (d / 360) * 310;
                        const y = 100 - Math.cos((d * Math.PI) / 180) * 65;
                        return `${x.toFixed(1)},${y.toFixed(1)}`;
                      }).join(' ')}
                    />
                    {/* Sine curve (violet) */}
                    <polyline
                      fill="none"
                      stroke="#6D28D9"
                      strokeWidth="2.5"
                      points={Array.from({ length: 73 }, (_, i) => {
                        const d = i * 5;
                        const x = 200 + (d / 360) * 310;
                        const y = 100 - Math.sin((d * Math.PI) / 180) * 65;
                        return `${x.toFixed(1)},${y.toFixed(1)}`;
                      }).join(' ')}
                    />

                    <line
                      x1={90 + vals.x * 65}
                      y1={100 - vals.y * 65}
                      x2={200 + (vals.deg / 360) * 310}
                      y2={100 - vals.sin * 65}
                      stroke="#6D28D9"
                      strokeWidth="1.5"
                      strokeDasharray="4 3"
                    />

                    <circle
                      cx={200 + (vals.deg / 360) * 310}
                      cy={100 - vals.cos * 65}
                      r={5.5}
                      fill="#1D4ED8"
                      stroke="#FFFFFF"
                      strokeWidth="2"
                    />
                    <text
                      x={200 + (vals.deg / 360) * 310}
                      y={100 - vals.cos * 65 - 10}
                      textAnchor="middle"
                      className="text-[10px] font-mono font-bold fill-blue-800"
                    >
                      cos {vals.deg}° = {vals.cosExact}
                    </text>

                    <circle
                      cx={200 + (vals.deg / 360) * 310}
                      cy={100 - vals.sin * 65}
                      r={6}
                      fill="#6D28D9"
                      stroke="#FFFFFF"
                      strokeWidth="2"
                    />
                    <text
                      x={200 + (vals.deg / 360) * 310}
                      y={100 - vals.sin * 65 - 12}
                      textAnchor="middle"
                      className="text-[10px] font-mono font-bold fill-violet-800"
                    >
                      sin {vals.deg}° = {vals.sinExact}
                    </text>

                    <text x={200} y={190} textAnchor="middle" className="text-[10px] font-mono fill-slate-600">0°</text>
                    <text x={355} y={190} textAnchor="middle" className="text-[10px] font-mono fill-slate-600">180°</text>
                    <text x={510} y={190} textAnchor="middle" className="text-[10px] font-mono fill-slate-600">360°</text>
                  </svg>
                </div>
              ) : (
                <UnitCircleSVG
                  angle={task.angleDeg}
                  interactive={false}
                  showProjections
                  highlightBoundaryAxes={vals.isBoundary}
                />
              )}

              {submissionState === 'correct' && (
                <div className="grid grid-cols-3 divide-x divide-slate-200 pt-3 border-t border-slate-100 text-center">
                  <div className="px-2">
                    <div className="text-xs text-slate-600">cos {vals.deg}° (x)</div>
                    <div className="text-sm sm:text-base font-mono font-bold text-blue-700 mt-0.5">
                      {vals.cosExact}
                    </div>
                  </div>
                  <div className="px-2">
                    <div className="text-xs text-slate-600">sin {vals.deg}° (y)</div>
                    <div className="text-sm sm:text-base font-mono font-bold text-violet-700 mt-0.5">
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
              )}
            </div>
          )}
        </div>
      </div>

      <PageFooterNav currentPage="prediksi" onNavigate={onNavigate} />
    </div>
  );
}
