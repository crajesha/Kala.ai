import React, { useMemo, useState } from 'react';
import { TEMPORAL_24H_STATES } from '../data/researchData';
import { useLocalTime } from '../hooks/useLocalTime';

function polarPoint(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function arcSector(
  cx: number,
  cy: number,
  rInner: number,
  rOuter: number,
  startDeg: number,
  endDeg: number,
) {
  const oStart = polarPoint(cx, cy, rOuter, startDeg);
  const oEnd = polarPoint(cx, cy, rOuter, endDeg);
  const iEnd = polarPoint(cx, cy, rInner, endDeg);
  const iStart = polarPoint(cx, cy, rInner, startDeg);
  return [
    `M ${oStart.x.toFixed(2)} ${oStart.y.toFixed(2)}`,
    `A ${rOuter} ${rOuter} 0 0 1 ${oEnd.x.toFixed(2)} ${oEnd.y.toFixed(2)}`,
    `L ${iEnd.x.toFixed(2)} ${iEnd.y.toFixed(2)}`,
    `A ${rInner} ${rInner} 0 0 0 ${iStart.x.toFixed(2)} ${iStart.y.toFixed(2)}`,
    'Z',
  ].join(' ');
}

export const TemporalWheel: React.FC = () => {
  const localTime = useLocalTime();
  const [selectedHour, setSelectedHour] = useState<number>(localTime.hours);

  const activeData = TEMPORAL_24H_STATES[selectedHour];

  const wheelSectors = useMemo(() => {
    return TEMPORAL_24H_STATES.map((item) => {
      const startDeg = item.hour * 15 + 0.9;
      const endDeg = (item.hour + 1) * 15 - 0.9;
      const midDeg = item.hour * 15 + 7.5;
      const path = arcSector(300, 300, 156, 224, startDeg, endDeg);
      const tickOut = polarPoint(300, 300, 236, midDeg);
      const labelPos = polarPoint(300, 300, 256, midDeg);
      const rayStart = polarPoint(300, 300, 92, midDeg);
      const rayEnd = polarPoint(300, 300, 152, midDeg);
      return {
        ...item,
        path,
        midDeg,
        tickOut,
        labelPos,
        rayStart,
        rayEnd,
      };
    });
  }, []);

  const anchorStates = useMemo(
    () => TEMPORAL_24H_STATES.filter((s) => s.isAnchor),
    [],
  );

  return (
    <section
      id="temporal-wheel"
      className="border-b border-white/[0.08] bg-[#06070A] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1240px] px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tabular text-xs tracking-[0.16em] text-cyan-300">
              05 · CIRCADIAN & CONTEXTUAL CONTINUITY
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white md:text-5xl">
              THE 24-HOUR HUMAN
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-300">
              Different humans follow vastly different temporal patterns—shift workers, night researchers, parents, travelers, and engineers. Hover or select any hour to inspect an illustrative temporal state.
            </p>
          </div>

          <div className="flex shrink-0 flex-col items-start md:items-end">
            <span className="font-mono-tabular text-xs tracking-[0.12em] text-[#D4AF37]">
              ILLUSTRATIVE TEMPORAL STATES
            </span>
            <button
              type="button"
              onClick={() => setSelectedHour(localTime.hours)}
              className="mt-2 cursor-pointer border border-white/15 bg-[#0B0E16] px-3.5 py-2 font-mono-tabular text-xs text-slate-200 transition-colors hover:border-cyan-400/60 hover:text-cyan-200"
            >
              Jump to Current Local Hour ({String(localTime.hours).padStart(2, '0')}:00)
            </button>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* Interactive 24-Hour Wheel */}
          <div className="flex flex-col items-center border border-white/[0.08] bg-[#080B12] p-6 lg:col-span-6">
            <svg
              viewBox="0 0 600 600"
              className="h-auto w-full max-w-[500px] select-none"
              role="img"
              aria-label="Interactive 24-hour human temporal state wheel"
            >
              {/* Outer degree track */}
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
                r="146"
                fill="none"
                stroke="rgba(34,211,238,0.16)"
                strokeWidth="1"
              />

              {wheelSectors.map((sec) => {
                const isSelected = sec.hour === selectedHour;
                const isCurrentLive = sec.hour === localTime.hours;
                const isDay = sec.hour >= 6 && sec.hour < 18;

                return (
                  <g
                    key={sec.hour}
                    className="cursor-pointer"
                    onMouseEnter={() => setSelectedHour(sec.hour)}
                    onClick={() => setSelectedHour(sec.hour)}
                  >
                    <line
                      x1={sec.rayStart.x}
                      y1={sec.rayStart.y}
                      x2={sec.rayEnd.x}
                      y2={sec.rayEnd.y}
                      stroke={
                        isSelected
                          ? '#22D3EE'
                          : isCurrentLive
                            ? '#D4AF37'
                            : 'rgba(148,163,184,0.14)'
                      }
                      strokeWidth={isSelected ? '1.6' : '0.7'}
                    />
                    <path
                      d={sec.path}
                      fill={
                        isSelected
                          ? 'rgba(34, 211, 238, 0.42)'
                          : isCurrentLive
                            ? 'rgba(212, 175, 55, 0.28)'
                            : isDay
                              ? 'rgba(30, 58, 138, 0.25)'
                              : 'rgba(15, 23, 42, 0.7)'
                      }
                      stroke={
                        isSelected
                          ? '#67E8F9'
                          : isCurrentLive
                            ? '#D4AF37'
                            : sec.isAnchor
                              ? 'rgba(148,163,184,0.42)'
                              : 'rgba(148,163,184,0.18)'
                      }
                      strokeWidth={isSelected ? '1.8' : '0.9'}
                    />
                    <text
                      x={sec.labelPos.x}
                      y={sec.labelPos.y}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fill={
                        isSelected
                          ? '#FFFFFF'
                          : isCurrentLive
                            ? '#FDE047'
                            : sec.isAnchor
                              ? '#CBD5E1'
                              : '#64748B'
                      }
                      fontSize={isSelected || sec.isAnchor ? '11' : '9.5'}
                      fontWeight={isSelected || sec.isAnchor ? '600' : '400'}
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      {String(sec.hour).padStart(2, '0')}
                    </text>
                  </g>
                );
              })}

              {/* Center Readout */}
              <circle
                cx="300"
                cy="300"
                r="88"
                fill="#06080F"
                stroke="rgba(34,211,238,0.4)"
                strokeWidth="1.2"
              />
              <text
                x="300"
                y="278"
                textAnchor="middle"
                fill="#94A3B8"
                fontSize="9.5"
                fontFamily="IBM Plex Mono, monospace"
                letterSpacing="0.14em"
              >
                TEMPORAL SLICE
              </text>
              <text
                x="300"
                y="306"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="24"
                fontWeight="700"
                fontFamily="IBM Plex Mono, monospace"
              >
                {String(activeData.hour).padStart(2, '0')}:00
              </text>
              <text
                x="300"
                y="328"
                textAnchor="middle"
                fill="#22D3EE"
                fontSize="10.5"
                fontWeight="500"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                {activeData.shortTitle}
              </text>
            </svg>

            {/* Quick Anchor States Strip */}
            <div className="mt-4 flex w-full flex-wrap justify-center gap-1.5 border-t border-white/[0.08] pt-4">
              {anchorStates.map((anchor) => {
                const active = anchor.hour === selectedHour;
                return (
                  <button
                    key={anchor.hour}
                    type="button"
                    onClick={() => setSelectedHour(anchor.hour)}
                    className={`cursor-pointer border px-2.5 py-1 font-mono-tabular text-[11px] transition-colors ${
                      active
                        ? 'border-cyan-400/70 bg-cyan-500/15 text-cyan-200'
                        : 'border-white/[0.08] bg-[#0B0E16] text-slate-400 hover:text-white'
                    }`}
                  >
                    {anchor.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: 7-Field Hover / Inspection Panel */}
          <div className="flex flex-col justify-between border border-white/[0.1] bg-[#0B0E16] p-7 lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-4">
                <div>
                  <span className="font-mono-tabular text-[11px] tracking-[0.14em] text-cyan-300">
                    ILLUSTRATIVE TEMPORAL STATE
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-bold text-white">
                    {activeData.label}
                  </h3>
                </div>
                {activeData.hour === localTime.hours && (
                  <span className="font-mono-tabular text-xs text-[#D4AF37]">
                    ACTIVE LOCAL HOUR
                  </span>
                )}
              </div>

              <dl className="mt-6 divide-y divide-white/[0.07]">
                {[
                  { key: 'TIME', val: activeData.time },
                  { key: 'CONTEXT', val: activeData.context },
                  { key: 'ACTIVITY', val: activeData.activity },
                  { key: 'MEMORY', val: activeData.memory },
                  { key: 'GOAL', val: activeData.goal },
                  { key: 'STATE', val: activeData.state },
                  { key: 'PREDICTION', val: activeData.prediction },
                ].map((row) => (
                  <div
                    key={row.key}
                    className="grid grid-cols-1 gap-1.5 py-3.5 sm:grid-cols-12 sm:gap-4"
                  >
                    <dt className="font-mono-tabular text-xs font-medium tracking-[0.12em] text-slate-400 sm:col-span-3">
                      {row.key}
                    </dt>
                    <dd className="text-sm leading-relaxed text-slate-100 sm:col-span-9">
                      {row.val}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-6 border-t border-white/[0.08] pt-4">
              <p className="text-xs leading-relaxed text-slate-400">
                Note: The states shown above are illustrative only. Every individual exhibits distinct circadian timing, work schedules, cultural rhythms, and personal goals—requiring a model that learns individual continuity rather than assuming a template.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
