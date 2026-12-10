import React, { useMemo, useState } from 'react';
import { ARCHITECTURE_DIMENSIONS } from '../data/researchData';

function getPoint(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

export const HumanModelArchitecture: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('time');

  const activeDim = useMemo(
    () =>
      ARCHITECTURE_DIMENSIONS.find((d) => d.id === selectedId) ||
      ARCHITECTURE_DIMENSIONS[1],
    [selectedId],
  );

  const nodes = useMemo(() => {
    return ARCHITECTURE_DIMENSIONS.map((dim) => {
      const nodePos = getPoint(320, 320, 218, dim.angle);
      const labelPos = getPoint(320, 320, 266, dim.angle);
      const timeReturnPos = getPoint(320, 320, 128, dim.angle);
      return {
        ...dim,
        nodePos,
        labelPos,
        timeReturnPos,
      };
    });
  }, []);

  const timeNode = nodes.find((n) => n.id === 'time')!;

  return (
    <section
      id="time-model"
      className="border-b border-white/[0.08] bg-[#06070A] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tabular text-xs tracking-[0.16em] text-cyan-300">
              02 · ARCHITECTURE
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white md:text-5xl">
              TIME MODEL
            </h2>
            <p className="mt-2 font-display text-lg text-slate-400 md:text-xl">
              A Human Model Through Time
            </p>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-400">
            Select any node in the temporal graph to inspect how every cognitive, behavioral, and environmental signal reconnects back into TIME.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Interactive Radial Architecture Visualization */}
          <div className="flex justify-center border border-white/[0.08] bg-[#080B12] p-4 sm:p-8 lg:col-span-7">
            <svg
              viewBox="0 0 640 640"
              className="h-auto w-full max-w-[540px] select-none"
              role="img"
              aria-label="TIME MODEL interactive neural architecture linking Human to 12 temporal dimensions"
            >
              {/* Outer Time Continuum Ring */}
              <circle
                cx="320"
                cy="320"
                r="218"
                fill="none"
                stroke="rgba(34,211,238,0.22)"
                strokeWidth="1.25"
              />
              <circle
                cx="320"
                cy="320"
                r="128"
                fill="none"
                stroke="rgba(212,175,55,0.22)"
                strokeWidth="1"
                strokeDasharray="4 6"
              />

              {/* Curved return arcs from each dimension back into TIME */}
              {nodes.map((n) => {
                const isSelected = n.id === selectedId;
                const ctrlX = (n.nodePos.x + timeNode.nodePos.x) / 2 + (320 - n.nodePos.x) * 0.18;
                const ctrlY = (n.nodePos.y + timeNode.nodePos.y) / 2 + (320 - n.nodePos.y) * 0.18;
                return (
                  <g key={`links-${n.id}`}>
                    {/* Radial link from HUMAN center to dimension */}
                    <line
                      x1="320"
                      y1="320"
                      x2={n.nodePos.x}
                      y2={n.nodePos.y}
                      stroke={
                        isSelected
                          ? '#22D3EE'
                          : 'rgba(148,163,184,0.18)'
                      }
                      strokeWidth={isSelected ? '1.8' : '0.8'}
                    />
                    {/* Return trajectory reconnecting to TIME */}
                    {n.id !== 'time' && (
                      <path
                        d={`M ${n.nodePos.x.toFixed(1)} ${n.nodePos.y.toFixed(1)} Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${timeNode.nodePos.x.toFixed(1)} ${timeNode.nodePos.y.toFixed(1)}`}
                        fill="none"
                        stroke={
                          isSelected
                            ? '#D4AF37'
                            : 'rgba(212,175,55,0.1)'
                        }
                        strokeWidth={isSelected ? '1.6' : '0.6'}
                        strokeDasharray={isSelected ? undefined : '2 4'}
                      />
                    )}
                  </g>
                );
              })}

              {/* Interactive Dimension Nodes */}
              {nodes.map((n) => {
                const isSelected = n.id === selectedId;
                const isTime = n.id === 'time';
                return (
                  <g
                    key={n.id}
                    className="cursor-pointer"
                    onClick={() => setSelectedId(n.id)}
                    onMouseEnter={() => setSelectedId(n.id)}
                  >
                    <circle
                      cx={n.nodePos.x}
                      cy={n.nodePos.y}
                      r={isSelected ? 16 : isTime ? 13 : 10}
                      fill={
                        isSelected
                          ? isTime
                            ? 'rgba(212,175,55,0.28)'
                            : 'rgba(34,211,238,0.25)'
                          : '#0B0F1A'
                      }
                      stroke={
                        isTime
                          ? '#D4AF37'
                          : isSelected
                            ? '#22D3EE'
                            : 'rgba(148,163,184,0.4)'
                      }
                      strokeWidth={isSelected ? '2' : '1.2'}
                    />
                    <circle
                      cx={n.nodePos.x}
                      cy={n.nodePos.y}
                      r={isSelected ? 4.5 : 3}
                      fill={isTime ? '#D4AF37' : isSelected ? '#22D3EE' : '#CBD5E1'}
                    />
                    <text
                      x={n.labelPos.x}
                      y={n.labelPos.y}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fill={
                        isTime
                          ? '#FDE047'
                          : isSelected
                            ? '#FFFFFF'
                            : '#94A3B8'
                      }
                      fontSize={isSelected || isTime ? '12' : '11'}
                      fontWeight={isSelected || isTime ? '600' : '400'}
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      {n.label}
                    </text>
                  </g>
                );
              })}

              {/* Central HUMAN Core */}
              <g>
                <circle
                  cx="320"
                  cy="320"
                  r="48"
                  fill="#070B14"
                  stroke="#22D3EE"
                  strokeWidth="1.6"
                />
                <circle
                  cx="320"
                  cy="320"
                  r="38"
                  fill="none"
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth="1"
                />
                <text
                  x="320"
                  y="316"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="13"
                  fontWeight="700"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                  letterSpacing="0.1em"
                >
                  HUMAN
                </text>
                <text
                  x="320"
                  y="333"
                  textAnchor="middle"
                  fill="#22D3EE"
                  fontSize="8.5"
                  fontFamily="IBM Plex Mono, monospace"
                  letterSpacing="0.12em"
                >
                  EVOLVING STATE
                </text>
              </g>
            </svg>
          </div>

          {/* Right Inspection Panel + Selector Grid */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="border border-white/[0.1] bg-[#0B0E16] p-7">
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                <div>
                  <span className="font-mono-tabular text-[11px] tracking-[0.14em] text-cyan-300">
                    SELECTED DIMENSION
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-bold text-white">
                    {activeDim.label}
                  </h3>
                </div>
                <span className="font-mono-tabular text-xs text-[#D4AF37]">
                  HUMAN ↔ TIME
                </span>
              </div>

              <p className="mt-5 text-base leading-relaxed text-slate-200">
                {activeDim.summary}
              </p>

              <div className="mt-6 space-y-4 border-t border-white/[0.08] pt-5">
                <div>
                  <span className="font-mono-tabular text-[11px] tracking-[0.12em] text-slate-400">
                    TEMPORAL FUNCTION
                  </span>
                  <p className="mt-1 text-sm leading-relaxed text-slate-300">
                    {activeDim.temporalRole}
                  </p>
                </div>
                <div>
                  <span className="font-mono-tabular text-[11px] tracking-[0.12em] text-slate-400">
                    REPRESENTED SIGNAL
                  </span>
                  <p className="mt-1 font-mono-tabular text-xs text-cyan-200">
                    {activeDim.exampleSignal}
                  </p>
                </div>
              </div>
            </div>

            {/* Quick-select buttons for all 12 dimensions */}
            <div>
              <p className="mb-3 font-mono-tabular text-[11px] tracking-[0.14em] text-slate-400">
                ALL 12 CONNECTED DIMENSIONS
              </p>
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                {ARCHITECTURE_DIMENSIONS.map((dim) => {
                  const active = dim.id === selectedId;
                  return (
                    <button
                      key={dim.id}
                      type="button"
                      onClick={() => setSelectedId(dim.id)}
                      className={`cursor-pointer truncate border px-3 py-2 text-left text-xs font-medium transition-colors duration-150 ${
                        active
                          ? 'border-cyan-400/70 bg-cyan-500/15 text-white'
                          : 'border-white/[0.08] bg-[#0B0E16] text-slate-400 hover:border-white/20 hover:text-slate-200'
                      }`}
                    >
                      {dim.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-white/[0.08] pt-4">
              <p className="text-sm text-slate-300">
                Everything eventually reconnects to{' '}
                <span className="font-display font-semibold text-[#D4AF37]">TIME</span>
                —the continuous dimension binding memory, present context, and future action.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
