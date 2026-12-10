import React, { useState } from 'react';
import { ROBOTICS_DOMAINS } from '../data/researchData';

const PIPELINE = [
  'HUMAN',
  'TIME MODEL',
  'HUMAN MODEL',
  'AI',
  'PHYSICAL AI',
  'ROBOT',
];

export const HumanRobotSection: React.FC = () => {
  const [selectedDomain, setSelectedDomain] = useState(0);
  const current = ROBOTICS_DOMAINS[selectedDomain];

  return (
    <section
      id="robotics"
      className="border-b border-white/[0.08] bg-[#080A10] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tabular text-xs tracking-[0.16em] text-cyan-300">
              06 · EMBODIED EXTENSION · RESEARCH HYPOTHESIS
            </p>
            <h2 className="mt-3 max-w-4xl font-display text-3xl font-bold tracking-tight text-white [text-wrap:balance] md:text-5xl">
              FROM HUMAN MODEL TO PHYSICAL INTELLIGENCE
            </h2>
          </div>
        </div>

        {/* Horizontal Architectural Pipeline */}
        <div className="mt-12 border border-white/[0.08] bg-[#0B0E16] p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            {PIPELINE.map((step, idx) => (
              <React.Fragment key={step}>
                <div
                  className={`flex-1 min-w-[130px] border px-4 py-3.5 text-center ${
                    step === 'TIME MODEL' || step === 'HUMAN MODEL'
                      ? 'border-cyan-400/50 bg-cyan-500/10'
                      : step === 'ROBOT'
                        ? 'border-[#D4AF37]/50 bg-[#D4AF37]/[0.07]'
                        : 'border-white/[0.08] bg-[#06070A]'
                  }`}
                >
                  <span className="block font-mono-tabular text-[10px] tracking-[0.14em] text-slate-400">
                    STAGE {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="mt-1 block font-display text-sm font-semibold tracking-wide text-white">
                    {step}
                  </span>
                </div>
                {idx < PIPELINE.length - 1 && (
                  <span
                    className="hidden font-mono-tabular text-sm text-cyan-400 lg:inline"
                    aria-hidden="true"
                  >
                    →
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Explanation + Interactive 9 Research Domains */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-lg leading-relaxed text-slate-200">
              A future robot should not only understand objects, geometry, and collision boundaries. It may need to understand the human it collaborates with—across hours, tasks, and evolving habits.
            </p>

            <blockquote className="mt-8 border border-white/[0.08] bg-[#0B0E16] p-6">
              <span className="font-mono-tabular text-[11px] tracking-[0.14em] text-[#D4AF37]">
                RESEARCH HYPOTHESIS
              </span>
              <p className="mt-3 font-display text-xl font-semibold leading-snug text-white">
                “A robot that understands the environment is useful.
                <br />
                <span className="text-cyan-300">
                  A robot that understands how a human works may become a collaborator.”
                </span>
              </p>
            </blockquote>
          </div>

          <div className="border border-white/[0.08] bg-[#0B0E16] p-7 lg:col-span-7">
            <p className="font-mono-tabular text-xs tracking-[0.14em] text-slate-400">
              POTENTIAL APPLIED RESEARCH DOMAINS (HYPOTHESES)
            </p>

            <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {ROBOTICS_DOMAINS.map((domain, idx) => {
                const active = idx === selectedDomain;
                return (
                  <button
                    key={domain.name}
                    type="button"
                    onClick={() => setSelectedDomain(idx)}
                    className={`cursor-pointer border px-3.5 py-2.5 text-left text-xs font-medium transition-colors ${
                      active
                        ? 'border-cyan-400/70 bg-cyan-500/15 text-white'
                        : 'border-white/[0.08] bg-[#06070A] text-slate-300 hover:border-white/25 hover:text-white'
                    }`}
                  >
                    {domain.name}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 border-t border-white/[0.08] pt-5">
              <span className="font-mono-tabular text-[11px] tracking-[0.12em] text-cyan-300">
                HYPOTHESIS · {current.name.toUpperCase()}
              </span>
              <p className="mt-2 text-base leading-relaxed text-slate-200">
                {current.hypothesis}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
