import React, { useRef, useState } from 'react';
import { formatCoordDecimal, getTrigValues } from '../utils/trigMath';

interface SecondaryPoint {
  deg: number;
  label: string;
  reflectionAxis?: 'x' | 'y' | 'origin';
}

interface UnitCircleSVGProps {
  angle: number;
  onAngleChange?: (deg: number) => void;
  interactive?: boolean;
  showProjections?: boolean;
  showTangentIndicator?: boolean;
  highlightBoundaryAxes?: boolean;
  secondaryPoint?: SecondaryPoint;
  size?: number;
  compact?: boolean;
  hideValuesOnCircle?: boolean;
}

export function UnitCircleSVG({
  angle,
  onAngleChange,
  interactive = true,
  showProjections = true,
  showTangentIndicator = false,
  highlightBoundaryAxes = false,
  secondaryPoint,
  size = 420,
  compact = false,
  hideValuesOnCircle = false,
}: UnitCircleSVGProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const cx = 210;
  const cy = 210;
  const r = 142;

  const vals = getTrigValues(angle);
  const px = cx + vals.x * r;
  const py = cy - vals.y * r;

  const secondaryVals = secondaryPoint ? getTrigValues(secondaryPoint.deg) : null;
  const sx = secondaryVals ? cx + secondaryVals.x * r : 0;
  const sy = secondaryVals ? cy - secondaryVals.y * r : 0;

  const updateAngleFromPointer = (clientX: number, clientY: number) => {
    if (!interactive || !onAngleChange || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const scaleX = 420 / rect.width;
    const scaleY = 420 / rect.height;
    const svgX = (clientX - rect.left) * scaleX;
    const svgY = (clientY - rect.top) * scaleY;

    const dx = svgX - cx;
    const dy = cy - svgY;
    let deg = Math.round((Math.atan2(dy, dx) * 180) / Math.PI);
    if (deg < 0) deg += 360;
    if (deg === 0) deg = 0;
    onAngleChange(deg);
  };

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!interactive || !onAngleChange) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updateAngleFromPointer(e.clientX, e.clientY);
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!isDragging || !interactive || !onAngleChange) return;
    updateAngleFromPointer(e.clientX, e.clientY);
  };

  const handlePointerUp = (e: React.PointerEvent<SVGSVGElement>) => {
    if (isDragging) {
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // ignore if pointer capture already released
      }
      setIsDragging(false);
    }
  };

  const arcRadius = 38;
  const effectiveDeg = vals.deg;
  const arcEndX = cx + Math.cos((effectiveDeg * Math.PI) / 180) * arcRadius;
  const arcEndY = cy - Math.sin((effectiveDeg * Math.PI) / 180) * arcRadius;
  const largeArc = effectiveDeg > 180 ? 1 : 0;

  const showTanLine = showTangentIndicator && vals.tan !== null && Math.abs(vals.tan) <= 2.4;
  const tanYOnLine = vals.tan !== null ? cy - vals.tan * r : cy;

  const boxWidth = 122;
  const boxHeight = 24;
  const rawBoxX = vals.x >= 0 ? px + 14 : px - 14 - boxWidth;
  const rawBoxY = vals.y >= 0 ? py - 32 : py + 12;
  const boxX = Math.max(24, Math.min(396 - boxWidth, rawBoxX));
  const boxY = Math.max(24, Math.min(396 - boxHeight, rawBoxY));

  return (
    <div className="relative w-full flex flex-col items-center">
      <svg
        ref={svgRef}
        viewBox="0 0 420 420"
        width={size}
        height={size}
        role="img"
        aria-label={`Lingkaran satuan pada sudut ${vals.deg} derajat dengan koordinat P(${vals.cosDecimal}, ${vals.sinDecimal})`}
        data-testid="unit-circle-svg"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={`w-full max-w-[420px] h-auto select-none touch-none ${
          interactive ? 'cursor-grab active:cursor-grabbing' : ''
        }`}
      >
        <defs>
          <clipPath id="innerCircleFrame">
            <rect x="20" y="20" width="380" height="380" rx="14" />
          </clipPath>
        </defs>

        {/* Clean Cartesian Coordinate Surface */}
        <rect
          x="16"
          y="16"
          width="388"
          height="388"
          rx="14"
          fill="#FAFCFF"
          stroke="#E2E8F0"
          strokeWidth="1"
        />

        {/* Coordinate Grid Lines (-1, -0.5, 0.5, 1) */}
        {[-1, -0.5, 0.5, 1].map((tick) => {
          const gx = cx + tick * r;
          const gy = cy - tick * r;
          return (
            <g key={tick}>
              <line x1={gx} y1={28} x2={gx} y2={392} stroke="#E8EFF7" strokeWidth="1" />
              <line x1={28} y1={gy} x2={392} y2={gy} stroke="#E8EFF7" strokeWidth="1" />
            </g>
          );
        })}

        {/* Quadrant labels inside the coordinate plane */}
        {!compact && (
          <g className="text-[11px] font-medium fill-slate-500">
            <text x={364} y={44} textAnchor="end">Kuadran I</text>
            <text x={56} y={44} textAnchor="start">Kuadran II</text>
            <text x={56} y={382} textAnchor="start">Kuadran III</text>
            <text x={364} y={382} textAnchor="end">Kuadran IV</text>
          </g>
        )}

        {/* Main X and Y Axes */}
        <line
          x1={28}
          y1={cy}
          x2={392}
          y2={cy}
          stroke={highlightBoundaryAxes ? '#6D28D9' : '#64748B'}
          strokeWidth={highlightBoundaryAxes ? '2' : '1.4'}
        />
        <line
          x1={cx}
          y1={28}
          x2={cx}
          y2={392}
          stroke={highlightBoundaryAxes ? '#1D4ED8' : '#64748B'}
          strokeWidth={highlightBoundaryAxes ? '2' : '1.4'}
        />

        {/* Axis labels & boundary ticks */}
        <text x={395} y={cy + 4} className="text-xs font-serif italic font-semibold fill-slate-700">x</text>
        <text x={cx + 7} y={32} className="text-xs font-serif italic font-semibold fill-slate-700">y</text>

        <text x={cx + r + 8} y={cy + 15} className="text-[11px] font-mono font-medium fill-slate-600">1</text>
        <text x={cx - r - 18} y={cy + 15} className="text-[11px] font-mono font-medium fill-slate-600">-1</text>
        <text x={cx + 8} y={cy - r - 6} className="text-[11px] font-mono font-medium fill-slate-600">1</text>
        <text x={cx + 8} y={cy + r + 15} className="text-[11px] font-mono font-medium fill-slate-600">-1</text>
        <text x={cx - 13} y={cy + 15} className="text-[11px] font-mono font-medium fill-slate-500">0</text>

        {/* Unit Circle */}
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke="#94A3B8"
          strokeWidth="1.75"
        />

        {/* Boundary Dots on (1,0), (0,1), (-1,0), (0,-1) */}
        {highlightBoundaryAxes && (
          <g>
            {[
              { x: cx + r, y: cy },
              { x: cx, y: cy - r },
              { x: cx - r, y: cy },
              { x: cx, y: cy + r },
            ].map((pt, idx) => (
              <circle
                key={idx}
                cx={pt.x}
                cy={pt.y}
                r={5}
                fill="#F5F3FF"
                stroke="#6D28D9"
                strokeWidth="2"
              />
            ))}
          </g>
        )}

        {/* Tangent Line at x = 1 if active */}
        {showTangentIndicator && (
          <g clipPath="url(#innerCircleFrame)">
            <line
              x1={cx + r}
              y1={32}
              x2={cx + r}
              y2={388}
              stroke="#B45309"
              strokeWidth="1.25"
              strokeDasharray="4 4"
              opacity={0.75}
            />
            <text
              x={cx + r + 12}
              y={135}
              textAnchor="middle"
              transform={`rotate(-90 ${cx + r + 12} 135)`}
              className="text-[10px] font-medium fill-amber-800"
            >
              garis x = 1
            </text>
            {showTanLine && (
              <>
                <line
                  x1={cx}
                  y1={cy}
                  x2={cx + r}
                  y2={tanYOnLine}
                  stroke="#D97706"
                  strokeWidth="1.5"
                  strokeDasharray="3 3"
                />
                <line
                  x1={cx + r}
                  y1={cy}
                  x2={cx + r}
                  y2={tanYOnLine}
                  stroke="#D97706"
                  strokeWidth="3"
                />
                {tanYOnLine >= 28 && tanYOnLine <= 392 && (
                  <circle cx={cx + r} cy={tanYOnLine} r={4.5} fill="#D97706" />
                )}
              </>
            )}
          </g>
        )}

        {/* Angle Arc */}
        {effectiveDeg === 360 ? (
          <circle
            cx={cx}
            cy={cy}
            r={arcRadius}
            fill="rgba(29, 78, 216, 0.08)"
            stroke="#1D4ED8"
            strokeWidth="1.75"
          />
        ) : effectiveDeg > 0 ? (
          <path
            d={`M ${cx} ${cy} L ${cx + arcRadius} ${cy} A ${arcRadius} ${arcRadius} 0 ${largeArc} 0 ${arcEndX} ${arcEndY} Z`}
            fill="rgba(29, 78, 216, 0.08)"
            stroke="#1D4ED8"
            strokeWidth="1.75"
          />
        ) : null}

        {/* Secondary Point & Reflection Line (for Related Angles Page 8) */}
        {secondaryPoint && secondaryVals && (
          <g>
            <line
              x1={px}
              y1={py}
              x2={sx}
              y2={sy}
              stroke="#64748B"
              strokeWidth="1.4"
              strokeDasharray="5 4"
            />
            <line
              x1={cx}
              y1={cy}
              x2={sx}
              y2={cy}
              stroke="#6D28D9"
              strokeWidth="2.5"
              opacity={0.45}
            />
            <line
              x1={sx}
              y1={cy}
              x2={sx}
              y2={sy}
              stroke="#6D28D9"
              strokeWidth="2.5"
              strokeDasharray="4 3"
              opacity={0.8}
            />
            <line
              x1={cx}
              y1={cy}
              x2={sx}
              y2={sy}
              stroke="#6D28D9"
              strokeWidth="2.5"
            />
            <circle
              cx={sx}
              cy={sy}
              r={8}
              fill="#6D28D9"
              stroke="#FFFFFF"
              strokeWidth="2.5"
            />
            <text
              x={Math.max(32, Math.min(388, sx + (secondaryVals.x >= 0 ? -12 : 12)))}
              y={Math.max(36, Math.min(388, sy + (secondaryVals.y >= 0 ? -14 : 22)))}
              textAnchor={secondaryVals.x >= 0 ? 'end' : 'start'}
              className="text-xs font-bold fill-violet-800"
            >
              {secondaryPoint.label}
            </text>
          </g>
        )}

        {/* Horizontal & Vertical Projections for Primary Point P */}
        {showProjections && (
          <g>
            <line
              x1={px}
              y1={py}
              x2={cx}
              y2={py}
              stroke="#6D28D9"
              strokeWidth="1.25"
              strokeDasharray="4 4"
              opacity={0.65}
            />
            <line
              x1={cx}
              y1={cy}
              x2={px}
              y2={cy}
              stroke="#1D4ED8"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <line
              x1={px}
              y1={cy}
              x2={px}
              y2={py}
              stroke="#6D28D9"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            {!vals.isBoundary && Math.abs(vals.x) > 0.12 && Math.abs(vals.y) > 0.12 && (
              <path
                d={`M ${px - Math.sign(vals.x) * 8} ${cy} L ${px - Math.sign(vals.x) * 8} ${cy - Math.sign(vals.y) * 8} L ${px} ${cy - Math.sign(vals.y) * 8}`}
                fill="none"
                stroke="#475569"
                strokeWidth="1.25"
              />
            )}
          </g>
        )}

        {/* Radius Line from (0,0) to P */}
        <line
          x1={cx}
          y1={cy}
          x2={px}
          y2={py}
          stroke="#0F172A"
          strokeWidth="2.25"
          strokeLinecap="round"
        />

        {/* Origin dot */}
        <circle cx={cx} cy={cy} r={3.5} fill="#0F172A" />

        {/* Angle Label near origin */}
        <text
          x={
            effectiveDeg === 0 || effectiveDeg === 360
              ? cx + arcRadius + 18
              : cx + Math.cos((effectiveDeg * Math.PI) / 360) * (arcRadius + 16)
          }
          y={
            effectiveDeg === 0 || effectiveDeg === 360
              ? cy - 12
              : cy - Math.sin((effectiveDeg * Math.PI) / 360) * (arcRadius + 16) + 4
          }
          textAnchor="middle"
          className="text-xs font-semibold font-mono fill-blue-800"
        >
          {vals.deg}°
        </text>

        {/* Point P on Circle */}
        <circle
          cx={px}
          cy={py}
          r={interactive ? 8.5 : 7}
          fill="#1D4ED8"
          stroke="#FFFFFF"
          strokeWidth="2.5"
        />

        {/* Coordinate label at P */}
        {!hideValuesOnCircle && (
          <g>
            <rect
              x={boxX}
              y={boxY}
              width={boxWidth}
              height={boxHeight}
              rx="6"
              fill="rgba(255,255,255,0.96)"
              stroke="#CBD5E1"
              strokeWidth="1"
            />
            <text
              x={boxX + boxWidth / 2}
              y={boxY + 16}
              textAnchor="middle"
              className="text-[11px] font-mono font-semibold fill-slate-900 tabular-nums"
            >
              P({formatCoordDecimal(vals.x)}, {formatCoordDecimal(vals.y)})
            </text>
          </g>
        )}
      </svg>

      {interactive && (
        <p className="mt-2 text-xs text-slate-600 text-center">
          Seret titik <span className="font-semibold text-blue-700">P</span> pada lingkaran atau gunakan penggeser sudut
        </p>
      )}
    </div>
  );
}
