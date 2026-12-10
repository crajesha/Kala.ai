import React from 'react';
import { CHALLENGE_CARDS } from '../data/researchData';

const RESEARCH_LOOP_NODES = [
  'Human',
  'Data',
  'Memory',
  'Temporal State',
  'Reasoning',
  'Prediction',
  'Action',
  'Feedback',
  'Learning',
];

function circlePos(cx: number, cy: number, r: number, index: number, total: number) {
  const angle = (index / total) * Math.PI * 2 - Math.PI / 2;
  return {
    x: cx + r * Math.cos(angle),
    y: cy + r * Math.sin(angle),
  };
}

export const ResearchChallenge: React.FC = () => {
  return (
    <>
      {/* SECTION 8 — THE RESEARCH CHALLENGE */}
      <section
        id="challenge"
        className="border-b border-white/[0.08] bg-[#06070A] py-24 md:py-32"
      >
        <div className="mx-auto max-w-[1200px] px-6">
          <p className="font-mono-tabular text-xs tracking-[0.16em] text-cyan-300">
            07 · OPEN SCIENTIFIC INQUIRY
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white md:text-5xl">
            THE CHALLENGE
          </h2>

          <p className="mt-6 max-w-4xl font-display text-xl font-medium leading-relaxed text-slate-200 [text-wrap:balance] md:text-2xl">
            “Can we build a model that learns the changing state of a human across time and uses that understanding to improve intelligence, assistance, and human–robot collaboration?”
          </p>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {CHALLENGE_CARDS.map((card, idx) => (
              <article
                key={card.title}
                className={`flex flex-col justify-between border border-white/[0.08] bg-[#0A0D14] p-7 ${
                  idx === CHALLENGE_CARDS.length - 1 ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div>
                  <span className="font-mono-tabular text-xs tracking-[0.14em] text-slate-500">
                    {card.index} · OPEN PROBLEM
                  </span>
                  <h3 className="mt-3 font-display text-lg font-bold tracking-wide text-white">
                    {card.title}
                  </h3>
                  <p className="mt-2 font-display text-sm font-medium text-cyan-300">
                    {card.question}
                  </p>
                </div>
                <p className="mt-5 border-t border-white/[0.07] pt-4 text-sm leading-relaxed text-slate-400">
                  {card.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9 — KALA.AI RESEARCH LOOP */}
      <section
        id="research-loop"
        className="border-b border-white/[0.08] bg-[#080A10] py-24 md:py-32"
      >
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="text-center">
            <p className="font-mono-tabular text-xs tracking-[0.16em] text-cyan-300">
              08 · SYSTEM METHODOLOGY
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white md:text-5xl">
              KALA.AI RESEARCH LOOP
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-slate-400">
              One continuous circular system centered on TIME.
            </p>
          </div>

          <div className="mx-auto mt-12 flex max-w-[600px] justify-center">
            <svg
              viewBox="0 0 600 600"
              className="h-auto w-full select-none"
              role="img"
              aria-label="Kala.ai continuous circular research loop with TIME at the center"
            >
              {/* Outer circular trajectory */}
              <circle
                id="researchCirclePath"
                cx="300"
                cy="300"
                r="210"
                fill="none"
                stroke="rgba(34,211,238,0.28)"
                strokeWidth="1.5"
              />
              <circle
                cx="300"
                cy="300"
                r="142"
                fill="none"
                stroke="rgba(212,175,55,0.18)"
                strokeWidth="1"
                strokeDasharray="3 6"
              />

              {/* Animated packet circulating the research loop */}
              <circle r="4" fill="#22D3EE">
                <animateMotion dur="18s" repeatCount="indefinite">
                  <mpath href="#researchCirclePath" />
                </animateMotion>
              </circle>

              {/* Radial lines connecting every stage to TIME at center */}
              {RESEARCH_LOOP_NODES.map((label, idx) => {
                const pos = circlePos(300, 300, 210, idx, RESEARCH_LOOP_NODES.length);
                const labelPos = circlePos(300, 300, 255, idx, RESEARCH_LOOP_NODES.length);
                return (
                  <g key={label}>
                    <line
                      x1="300"
                      y1="300"
                      x2={pos.x}
                      y2={pos.y}
                      stroke="rgba(148,163,184,0.16)"
                      strokeWidth="1"
                    />
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r="9"
                      fill="#06070A"
                      stroke={label === 'Human' ? '#D4AF37' : '#22D3EE'}
                      strokeWidth="1.6"
                    />
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r="3"
                      fill={label === 'Human' ? '#D4AF37' : '#F4F6FA'}
                    />
                    <text
                      x={labelPos.x}
                      y={labelPos.y}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fill={label === 'Human' ? '#FDE047' : '#E2E8F0'}
                      fontSize="12"
                      fontWeight="600"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      {label}
                    </text>
                  </g>
                );
              })}

              {/* Center TIME Core */}
              <circle
                cx="300"
                cy="300"
                r="58"
                fill="#06080F"
                stroke="#D4AF37"
                strokeWidth="1.6"
              />
              <text
                x="300"
                y="305"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="20"
                fontWeight="700"
                fontFamily="Plus Jakarta Sans, sans-serif"
                letterSpacing="0.14em"
              >
                TIME
              </text>
            </svg>
          </div>

          <p className="mt-6 text-center font-mono-tabular text-xs tracking-wider text-slate-400">
            Human → Data → Memory → Temporal State → Reasoning → Prediction → Action → Feedback → Learning → Human
          </p>
        </div>
      </section>

      {/* SECTION 10 — THE BIGGER QUESTION */}
      <section className="border-b border-white/[0.08] bg-[#040507] py-28 md:py-40">
        <div className="mx-auto max-w-[1140px] px-6 text-center">
          <h2 className="font-display text-3xl font-bold leading-[1.12] tracking-tight text-white [text-wrap:balance] sm:text-5xl lg:text-6xl">
            WHAT IF TIME IS NOT JUST A DIMENSION OF HUMAN LIFE—
            <br />
            <span className="mt-3 inline-block text-cyan-300">
              BUT A DIMENSION OF MACHINE INTELLIGENCE?
            </span>
          </h2>
          <p className="mt-10 font-display text-lg font-medium tracking-wide text-slate-300 md:text-2xl">
            Kala.ai is exploring that question.
          </p>
        </div>
      </section>
    </>
  );
};
