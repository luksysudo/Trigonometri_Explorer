import React, { useEffect, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { SPECIAL_ANGLES, getTrigValues } from '../utils/trigMath';

interface AngleControlsProps {
  angle: number;
  onAngleChange: (deg: number) => void;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onReset: () => void;
  showSpecialAngles?: boolean;
  anglePresets?: number[];
  presetLabel?: string;
}

export function AngleControls({
  angle,
  onAngleChange,
  isPlaying,
  onTogglePlay,
  onReset,
  showSpecialAngles = true,
  anglePresets = SPECIAL_ANGLES,
  presetLabel = 'Sudut Istimewa',
}: AngleControlsProps) {
  const vals = getTrigValues(angle);
  const [inputDraft, setInputDraft] = useState<string>(String(vals.deg));

  useEffect(() => {
    setInputDraft(String(vals.deg));
  }, [vals.deg]);

  const handleNumberInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    if (raw === '') {
      setInputDraft('');
      return;
    }
    const parsed = Number(raw);
    if (!Number.isNaN(parsed)) {
      const clamped = Math.max(0, Math.min(360, Math.round(parsed)));
      setInputDraft(parsed > 360 || parsed < 0 ? String(clamped) : raw);
      onAngleChange(clamped);
    }
  };

  const handleNumberBlur = () => {
    if (inputDraft === '') {
      setInputDraft(String(vals.deg));
      return;
    }
    const parsed = Number(inputDraft);
    if (Number.isNaN(parsed)) {
      setInputDraft(String(vals.deg));
      return;
    }
    const clamped = Math.max(0, Math.min(360, Math.round(parsed)));
    setInputDraft(String(clamped));
    onAngleChange(clamped);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-5">
      {/* Angle Header & Manual Numeric Input */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <label
            htmlFor="angle-slider"
            className="block text-sm font-semibold text-slate-900"
          >
            Besar Sudut (<span className="math-var">θ</span>):{' '}
            <span className="font-mono tabular-nums text-blue-700">{vals.deg}°</span>
          </label>
          <p className="text-xs text-slate-600 mt-0.5">
            Posisi: <span className="font-semibold text-slate-800">{vals.position}</span>
          </p>
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="angle-number-input" className="text-xs font-medium text-slate-700">
            Input (°):
          </label>
          <input
            id="angle-number-input"
            type="number"
            min={0}
            max={360}
            value={inputDraft}
            onChange={handleNumberInput}
            onBlur={handleNumberBlur}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                handleNumberBlur();
              }
            }}
            aria-label="Masukkan sudut dalam derajat"
            className="w-20 px-2.5 py-1.5 text-sm font-mono tabular-nums text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
      </div>

      {/* Range Slider */}
      <div className="space-y-2">
        <input
          id="angle-slider"
          type="range"
          min={0}
          max={360}
          step={1}
          value={vals.deg}
          onChange={(e) => onAngleChange(Number(e.target.value))}
          aria-label="Penggeser sudut θ dari 0 sampai 360 derajat"
          className="w-full trig-slider cursor-pointer"
        />
        <div className="flex justify-between text-xs font-mono text-slate-600 tabular-nums">
          <span>0°</span>
          <span>90°</span>
          <span>180°</span>
          <span>270°</span>
          <span>360°</span>
        </div>
      </div>

      {/* Playback & Reset Buttons */}
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={onTogglePlay}
          className="px-4 py-2 text-sm font-semibold rounded-lg flex items-center gap-2 transition-colors cursor-pointer bg-blue-700 text-white hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 whitespace-nowrap shrink-0"
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          <span>{isPlaying ? 'Jeda Rotasi' : 'Putar Sudut'}</span>
        </button>

        <button
          type="button"
          onClick={onReset}
          className="px-4 py-2 text-sm font-medium rounded-lg flex items-center gap-2 transition-colors cursor-pointer bg-slate-100 text-slate-800 hover:bg-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 whitespace-nowrap shrink-0"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Reset</span>
        </button>
      </div>

      {/* Special Angle Quick Buttons */}
      {showSpecialAngles && (
        <div className="pt-3 border-t border-slate-100">
          <p className="text-xs font-semibold text-slate-700 mb-2.5">
            {presetLabel}
          </p>
          <div className="grid grid-cols-5 sm:grid-cols-9 lg:grid-cols-6 gap-1.5">
            {anglePresets.map((preset) => {
              const isSelected = vals.deg === preset;
              return (
                <button
                  key={preset}
                  type="button"
                  onClick={() => onAngleChange(preset)}
                  className={`py-2 sm:py-1.5 px-1 text-xs font-mono tabular-nums rounded-lg transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600 ${
                    isSelected
                      ? 'bg-blue-700 text-white font-semibold'
                      : 'bg-slate-50 text-slate-800 border border-slate-200 hover:border-blue-400 hover:bg-blue-50'
                  }`}
                >
                  {preset}°
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
