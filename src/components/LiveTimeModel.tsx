import React, { useMemo, useState } from 'react';
import { useLocalTime } from '../hooks/useLocalTime';
import { TEMPORAL_24H_STATES } from '../data/researchData';

const CYCLE_NODES = [
  'Brain',
  'Time',
  'Memory',
  'Behavior',
  'Goals',
  'Prediction',
  'Action',
  'Feedback',
  'Learning',
];

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function describeArcSegment(
  cx: number,
  cy: number,
  innerR: number,
  outerR: number,
  startAngle: number,
  endAngle: number,
) {
  const outerStart = polarToCartesian(cx, cy, outerR, startAngle);
  const outerEnd = polarToCartesian(cx, cy, outerR, endAngle);
  const innerEnd = polarToCartesian(cx, cy, innerR, endAngle);
  const innerStart = polarToCartesian(cx, cy, innerR, startAngle);

  return [
    `M ${outerStart.x.toFixed(2)} ${outerStart.y.toFixed(2)}`,
    `A ${outerR} ${outerR} 0 0 1 ${outerEnd.x.toFixed(2)} ${outerEnd.y.toFixed(2)}`,
    `L ${innerEnd.x.toFixed(2)} ${innerEnd.y.toFixed(2)}`,
    `A ${innerR} ${innerR} 0 0 0 ${innerStart.x.toFixed(2)} ${innerStart.y.toFixed(2)}`,
    'Z',
  ].join(' ');
}

export const LiveTimeModel: React.FC = () => {
  const localTime = useLocalTime();
  const [inspectedHour, setInspectedHour] = useState<number | null>(null);

  const activeHour = inspectedHour !== null ? inspectedHour : localTime.hours;
  const activeState = TEMPORAL_24H_STATES[activeHour];

  // Continuous exact pointer angle from live local time
  const liveVectorPos = useMemo(
    () => polarToCartesian(300, 300, 232, localTime.angleDegrees),
    [localTime.angleDegrees],
  );
  const liveInnerPos = useMemo(
    () => polarToCartesian(300, 300, 74, localTime.angleDegrees),
    [localTime.angleDegrees],
  );

  // 24 segments around center (300, 300)
  const segments = useMemo(() => {
    return Array.from({ length: 24 }, (_, hour) => {
      const startDeg = hour * 15 + 0.8;
      const endDeg = (hour + 1) * 15 - 0.8;
      const midDeg = hour * 15 + 7.5;
      const labelPos = polarToCartesian(300, 300, 254, midDeg);
      const innerAnchor = polarToCartesian(300, 300, 152, midDeg);
      const brainAnchor = polarToCartesian(300, 300, 56, midDeg);
      const path = describeArcSegment(300, 300, 178, 224, startDeg, endDeg);

      return {
        hour,
        midDeg,
        path,
        labelPos,
        innerAnchor,
        brainAnchor,
        label: String(hour).padStart(2, '0'),
      };
    });
  }, []);

  // 9 neural-cycle nodes distributed around r = 132
  const cyclePoints = useMemo(() => {
    return CYCLE_NODES.map((name, idx) => {
      const angle = (idx / CYCLE_NODES.length) * 360;
      const pos = polarToCartesian(300, 300, 134, angle);
      return { name, angle, pos };
    });
  }, []);

  return (
    <div className="relative mx-auto flex w-full max-w-[680px] flex-col items-center">
      {/* Live telemetry readout header above the 24-hour instrument */}
      <div className="mb-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border border-white/[0.09] bg-[#0B0E15]/95 px-5 py-3">
        <div className="flex flex-col">
          <span className="text-[11px] font-medium tracking-[0.14em] text-slate-400">
            CURRENT TIME
          </span>
          <span className="font-mono-tabular text-xl font-semibold text-white">
            {localTime.formattedTime}
          </span>
        </div>

        <div className="hidden h-7 w-px bg-white/10 sm:block" />

        <div className="flex flex-col">
          <span className="text-[11px] font-medium tracking-[0.14em] text-cyan-300">
            24-HOUR HUMAN STATE
          </span>
          <span className="font-mono-tabular text-sm text-slate-200">
            {String(activeHour).padStart(2, '0')}:00 · {localTime.dayPhase} · {activeState.shortTitle}
          </span>
        </div>

        {inspectedHour !== null && (
          <button
            type="button"
            onClick={() => setInspectedHour(null)}
            className="ml-1 cursor-pointer border border-cyan-400/40 bg-cyan-500/10 px-2.5 py-1 text-xs font-medium text-cyan-200 transition-colors hover:bg-cyan-500/20"
          >
            Sync Live ({localTime.formattedShort})
          </button>
        )}
      </div>

      {/* Main 24-Hour Circular Temporal Architecture SVG */}
      <div className="relative w-full max-w-[580px]">
        <svg
          viewBox="0 0 600 600"
          className="h-auto w-full select-none"
          role="img"
          aria-label="Kala.ai 24-hour real-time TIME MODEL circular neural system"
        >
          <defs>
            <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.28" />
              <stop offset="55%" stopColor="#1E3A8A" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#06070A" stopOpacity="0" />
            </radialGradient>

            <linearGradient id="activeSegmentGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#0284C7" stopOpacity="0.65" />
            </linearGradient>

            <linearGradient id="goldVectorGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.95" />
            </linearGradient>
          </defs>

          {/* Deep central ambient radiance */}
          <circle cx="300" cy="300" r="245" fill="url(#coreGlow)" />

          {/* Outer precision calibration rings (slow continuous orbital rotation) */}
          <g className="animate-orbit-slow" style={{ transformOrigin: '300px 300px' }}>
            <circle
              cx="300"
              cy="300"
              r="282"
              fill="none"
              stroke="rgba(148,163,184,0.16)"
              strokeWidth="1"
              strokeDasharray="3 9"
            />
            <circle
              cx="300"
              cy="300"
              r="268"
              fill="none"
              stroke="rgba(34,211,238,0.18)"
              strokeWidth="0.75"
              strokeDasharray="48 16 4 16"
            />
          </g>

          <g className="animate-orbit-reverse" style={{ transformOrigin: '300px 300px' }}>
            <circle
              cx="300"
              cy="300"
              r="164"
              fill="none"
              stroke="rgba(212,175,55,0.2)"
              strokeWidth="0.8"
              strokeDasharray="2 10"
            />
          </g>

          {/* Static structural reference rings */}
          <circle
            cx="300"
            cy="300"
            r="234"
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="1"
          />
          <circle
            cx="300"
            cy="300"
            r="134"
            fill="none"
            stroke="rgba(34,211,238,0.22)"
            strokeWidth="1"
          />

          {/* Neural pathways radiating from small central Human Model Core out to 24h ring */}
          {segments.map((seg) => {
            const isLive = seg.hour === localTime.hours;
            const isSelected = seg.hour === activeHour;
            return (
              <line
                key={`ray-${seg.hour}`}
                x1={seg.brainAnchor.x}
                y1={seg.brainAnchor.y}
                x2={seg.innerAnchor.x}
                y2={seg.innerAnchor.y}
                stroke={
                  isSelected
                    ? '#22D3EE'
                    : isLive
                      ? '#D4AF37'
                      : 'rgba(148,163,184,0.14)'
                }
                strokeWidth={isSelected || isLive ? '1.35' : '0.6'}
                strokeDasharray={isSelected || isLive ? undefined : '2 4'}
              />
            );
          })}

          {/* 24 Hourly Temporal Segments */}
          {segments.map((seg) => {
            const isLiveHour = seg.hour === localTime.hours;
            const isInspected = seg.hour === activeHour;
            const isDaytime = seg.hour >= 6 && seg.hour < 18;

            let fill = isDaytime
              ? 'rgba(30, 58, 138, 0.28)'
              : 'rgba(15, 23, 42, 0.72)';
            let stroke = 'rgba(148, 163, 184, 0.22)';

            if (isLiveHour && isInspected) {
              fill = 'url(#activeSegmentGrad)';
              stroke = '#67E8F9';
            } else if (isInspected) {
              fill = 'rgba(34, 211, 238, 0.45)';
              stroke = '#22D3EE';
            } else if (isLiveHour) {
              fill = 'rgba(212, 175, 55, 0.35)';
              stroke = '#D4AF37';
            }

            return (
              <g
                key={`seg-${seg.hour}`}
                className="cursor-pointer transition-opacity duration-150"
                onClick={() =>
                  setInspectedHour(seg.hour === localTime.hours && inspectedHour === null ? null : seg.hour)
                }
                onMouseEnter={() => setInspectedHour(seg.hour)}
                onMouseLeave={() => setInspectedHour(null)}
              >
                <path
                  d={seg.path}
                  fill={fill}
                  stroke={stroke}
                  strokeWidth={isInspected || isLiveHour ? '1.6' : '0.8'}
                />
                {isLiveHour && (
                  <path
                    d={seg.path}
                    fill="none"
                    stroke="#67E8F9"
                    strokeWidth="2"
                    className="animate-temporal-breathe"
                    style={{ transformOrigin: '300px 300px' }}
                  />
                )}
                <text
                  x={seg.labelPos.x}
                  y={seg.labelPos.y}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill={
                    isInspected
                      ? '#F4F6FA'
                      : isLiveHour
                        ? '#FDE047'
                        : 'rgba(148, 163, 184, 0.75)'
                  }
                  fontSize={isInspected || isLiveHour ? '11.5' : '9.5'}
                  fontWeight={isInspected || isLiveHour ? '600' : '400'}
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {seg.label}
                </text>
              </g>
            );
          })}

          {/* 9 Neural Cycle Nodes (Brain -> Time -> Memory -> Behavior -> Goals -> Prediction -> Action -> Feedback -> Learning) */}
          {cyclePoints.map((node, i) => {
            const next = cyclePoints[(i + 1) % cyclePoints.length];
            return (
              <g key={node.name}>
                <line
                  x1={node.pos.x}
                  y1={node.pos.y}
                  x2={next.pos.x}
                  y2={next.pos.y}
                  stroke="rgba(34,211,238,0.28)"
                  strokeWidth="1"
                />
                <circle
                  cx={node.pos.x}
                  cy={node.pos.y}
                  r="3.2"
                  fill="#06070A"
                  stroke="#22D3EE"
                  strokeWidth="1.5"
                />
                <text
                  x={node.pos.x}
                  y={node.pos.y - 9}
                  textAnchor="middle"
                  fill="#CBD5E1"
                  fontSize="8.5"
                  fontFamily="IBM Plex Mono, monospace"
                  letterSpacing="0.06em"
                >
                  {node.name.toUpperCase()}
                </text>
              </g>
            );
          })}

          {/* Animated data packets orbiting the continuous neural loop */}
          <path
            id="temporalDataPath"
            d="M 300,166 A 134,134 0 1,1 299.9,166 Z"
            fill="none"
          />
          <circle r="3.2" fill="#22D3EE">
            <animateMotion dur="14s" repeatCount="indefinite">
              <mpath href="#temporalDataPath" />
            </animateMotion>
          </circle>
          <circle r="2.6" fill="#D4AF37">
            <animateMotion dur="14s" begin="-7s" repeatCount="indefinite">
              <mpath href="#temporalDataPath" />
            </animateMotion>
          </circle>

          {/* Real-Time Local Clock Vector */}
          <line
            x1={liveInnerPos.x}
            y1={liveInnerPos.y}
            x2={liveVectorPos.x}
            y2={liveVectorPos.y}
            stroke="url(#goldVectorGrad)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle
            cx={liveVectorPos.x}
            cy={liveVectorPos.y}
            r="4.5"
            fill="#D4AF37"
            stroke="#06070A"
            strokeWidth="1.5"
          />

          {/* Compact Central Human-Brain / Neural-Network Core */}
          <g transform="translate(300, 300)">
            <circle
              r="52"
              fill="#070A11"
              stroke="rgba(34,211,238,0.45)"
              strokeWidth="1.25"
            />
            <circle
              r="42"
              fill="none"
              stroke="rgba(212,175,55,0.3)"
              strokeWidth="0.8"
              strokeDasharray="3 3"
            />
            {/* Compact neural hemisphere lattice representing the small human model core */}
            <path
              d="M -16 -6 C -18 -18, -4 -22, -1 -12 L -1 14 C -4 20, -17 16, -16 4 Z"
              fill="rgba(34,211,238,0.12)"
              stroke="#67E8F9"
              strokeWidth="1.2"
            />
            <path
              d="M 16 -6 C 18 -18, 4 -22, 1 -12 L 1 14 C 4 20, 17 16, 16 4 Z"
              fill="rgba(34,211,238,0.12)"
              stroke="#67E8F9"
              strokeWidth="1.2"
            />
            {/* Synaptic cross-nodes inside the small brain core */}
            <circle cx="-8" cy="-7" r="1.8" fill="#F4F6FA" />
            <circle cx="8" cy="-7" r="1.8" fill="#F4F6FA" />
            <circle cx="-10" cy="4" r="1.8" fill="#22D3EE" />
            <circle cx="10" cy="4" r="1.8" fill="#22D3EE" />
            <circle cx="0" cy="0" r="2.3" fill="#D4AF37" />
            <line x1="-8" y1="-7" x2="8" y2="-7" stroke="rgba(244,246,250,0.45)" strokeWidth="0.8" />
            <line x1="-8" y1="-7" x2="-10" y2="4" stroke="rgba(34,211,238,0.55)" strokeWidth="0.8" />
            <line x1="8" y1="-7" x2="10" y2="4" stroke="rgba(34,211,238,0.55)" strokeWidth="0.8" />
            <line x1="-10" y1="4" x2="10" y2="4" stroke="rgba(212,175,55,0.55)" strokeWidth="0.8" />
            <text
              y="33"
              textAnchor="middle"
              fill="#94A3B8"
              fontSize="7.5"
              fontFamily="IBM Plex Mono, monospace"
              letterSpacing="0.12em"
            >
              HUMAN CORE
            </text>
          </g>
        </svg>
      </div>

      {/* Live state inspection caption below wheel */}
      <div className="mt-4 w-full max-w-[540px] border-t border-white/10 pt-4 text-center">
        <p className="font-mono-tabular text-xs tracking-wide text-cyan-300/90">
          One Human · 24 Hours · Continuous Learning
        </p>
        <p className="mt-1.5 text-sm text-slate-300">
          Time is not just a measurement. Time is an input to intelligence.
        </p>
      </div>
    </div>
  );
};
