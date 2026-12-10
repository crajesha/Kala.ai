import React, { useState } from 'react';
import { ENDLESS_LOOP_STAGES } from '../data/researchData';

// Positions mapped along a clean symmetric lemniscate (infinity) curve in 960x420 viewBox
const STAGE_COORDS: Array<{ x: number; y: number; labelYOffset: number }> = [
  { x: 165, y: 122, labelYOffset: -24 }, // OBSERVE
  { x: 280, y: 84, labelYOffset: -24 },  // LEARN
  { x: 405, y: 140, labelYOffset: -24 }, // REMEMBER
  { x: 555, y: 280, labelYOffset: 30 },  // UNDERSTAND
  { x: 685, y: 336, labelYOffset: 30 },  // PREDICT
  { x: 805, y: 292, labelYOffset: 30 },  // ACT
  { x: 785, y: 122, labelYOffset: -24 }, // FEEDBACK
  { x: 560, y: 136, labelYOffset: -24 }, // RELEARN
  { x: 398, y: 284, labelYOffset: 30 },  // REPEAT
];

export const EndlessLoop: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStage = ENDLESS_LOOP_STAGES[activeIndex];

  // Smooth figure-8 infinity path through (480, 210)
  const infinityPath =
    'M 480 210 C 565 70, 830 70, 830 210 C 830 350, 565 350, 480 210 C 395 70, 130 70, 130 210 C 130 350, 395 350, 480 210 Z';

  return (
    <section
      id="endless-loop"
      className="relative flex min-h-[88vh] flex-col justify-center border-b border-white/[0.08] bg-[#040508] py-24 md:py-32"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6">
        <div className="text-center">
          <p className="font-mono-tabular text-xs tracking-[0.18em] text-cyan-300">
            03 · CONTINUAL DYNAMICS
          </p>
        </div>

        {/* Giant Precision Infinity Architecture */}
        <div className="relative mx-auto mt-8 w-full max-w-[960px]">
          <svg
            viewBox="0 0 960 420"
            className="h-auto w-full select-none"
            role="img"
            aria-label="My Endless Loop infinity diagram: Observe, Learn, Remember, Understand, Predict, Act, Feedback, Relearn, Repeat"
          >
            <defs>
              <linearGradient id="infinityStroke" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#1E3A8A" />
                <stop offset="50%" stopColor="#22D3EE" />
                <stop offset="100%" stopColor="#D4AF37" />
              </linearGradient>
            </defs>

            {/* Subtle structural crosshair */}
            <line
              x1="480"
              y1="30"
              x2="480"
              y2="390"
              stroke="rgba(255,255,255,0.05)"
              strokeWidth="1"
            />
            <line
              x1="70"
              y1="210"
              x2="890"
              y2="210"
              stroke="rgba(255,255,255,0.05)"
              strokeWidth="1"
            />

            {/* Outer halo track */}
            <path
              d={infinityPath}
              fill="none"
              stroke="rgba(34,211,238,0.12)"
              strokeWidth="18"
            />

            {/* Primary infinity path */}
            <path
              id="endlessLoopPath"
              d={infinityPath}
              fill="none"
              stroke="url(#infinityStroke)"
              strokeWidth="2.4"
            />

            {/* Animated energy packets flowing continuously around the infinity loop */}
            <circle r="4.5" fill="#22D3EE">
              <animateMotion dur="16s" repeatCount="indefinite">
                <mpath href="#endlessLoopPath" />
              </animateMotion>
            </circle>
            <circle r="3.5" fill="#D4AF37">
              <animateMotion dur="16s" begin="-8s" repeatCount="indefinite">
                <mpath href="#endlessLoopPath" />
              </animateMotion>
            </circle>

            {/* Center nexus label */}
            <circle
              cx="480"
              cy="210"
              r="18"
              fill="#040508"
              stroke="rgba(244,246,250,0.4)"
              strokeWidth="1.2"
            />
            <text
              x="480"
              y="214"
              textAnchor="middle"
              fill="#F4F6FA"
              fontSize="10"
              fontFamily="IBM Plex Mono, monospace"
              letterSpacing="0.08em"
            >
              TIME
            </text>

            {/* 9 Interactive Stages along the Infinity Curve */}
            {ENDLESS_LOOP_STAGES.map((stage, idx) => {
              const coord = STAGE_COORDS[idx];
              const isSelected = idx === activeIndex;
              return (
                <g
                  key={stage.id}
                  className="cursor-pointer"
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                >
                  <circle
                    cx={coord.x}
                    cy={coord.y}
                    r={isSelected ? 12 : 8}
                    fill={isSelected ? 'rgba(34,211,238,0.28)' : '#06070A'}
                    stroke={isSelected ? '#22D3EE' : 'rgba(244,246,250,0.55)'}
                    strokeWidth={isSelected ? '2' : '1.2'}
                  />
                  <circle
                    cx={coord.x}
                    cy={coord.y}
                    r="3"
                    fill={isSelected ? '#D4AF37' : '#F4F6FA'}
                  />
                  <text
                    x={coord.x}
                    y={coord.y + coord.labelYOffset}
                    textAnchor="middle"
                    fill={isSelected ? '#22D3EE' : '#E2E8F0'}
                    fontSize={isSelected ? '13' : '11.5'}
                    fontWeight="600"
                    fontFamily="IBM Plex Mono, monospace"
                    letterSpacing="0.1em"
                  >
                    {stage.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Interactive Stage Inspector Strip */}
        <div className="mx-auto mt-6 max-w-2xl border border-white/[0.08] bg-[#080B12] px-6 py-4 text-center">
          <p className="font-mono-tabular text-xs tracking-[0.14em] text-cyan-300">
            STAGE {String(activeIndex + 1).padStart(2, '0')} · {activeStage.label}
          </p>
          <p className="mt-1.5 text-sm text-slate-200">{activeStage.detail}</p>
        </div>

        {/* Sequence ribbon + Core Statement */}
        <div className="mt-10 text-center">
          <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-x-2.5 gap-y-2 font-mono-tabular text-xs tracking-wider text-slate-400">
            {ENDLESS_LOOP_STAGES.map((stage, idx) => (
              <React.Fragment key={stage.id}>
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`cursor-pointer transition-colors ${
                    idx === activeIndex
                      ? 'font-semibold text-cyan-300'
                      : 'hover:text-white'
                  }`}
                >
                  {stage.label}
                </button>
                {idx < ENDLESS_LOOP_STAGES.length - 1 && (
                  <span aria-hidden="true" className="text-slate-600">
                    →
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>

          <h2 className="mt-10 font-display text-4xl font-bold tracking-tight text-white md:text-6xl">
            “MY ENDLESS LOOP.”
          </h2>
          <p className="mx-auto mt-4 max-w-2xl font-display text-lg font-medium text-slate-300 md:text-2xl">
            A model that does not stop learning when the interaction ends.
          </p>
        </div>
      </div>
    </section>
  );
};
