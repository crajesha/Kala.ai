import React from 'react';

const HUMAN_DYNAMICS = [
  'Routines change',
  'Goals change',
  'Memories accumulate',
  'Knowledge evolves',
  'Behavior changes',
  'Environment changes',
  'Relationships change',
  'Decisions influence future decisions',
  'Future goals reshape present behavior',
];

const CURRENT_AI_CAPABILITIES = [
  {
    modality: 'Language Model',
    scope: 'Understands what a person says within a bounded prompt.',
  },
  {
    modality: 'Vision Model',
    scope: 'Understands what a person or camera sees in isolated frames.',
  },
  {
    modality: 'Recommendation System',
    scope: 'Learns narrow surface preferences from click histories.',
  },
  {
    modality: 'Robotics System',
    scope: 'Perceives physical objects and geometry inside an immediate room.',
  },
];

export const ProblemSection: React.FC = () => {
  return (
    <section
      id="the-problem"
      className="border-b border-white/[0.08] bg-[#080A10] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="max-w-3xl">
          <p className="font-mono-tabular text-xs tracking-[0.16em] text-cyan-300">
            01 · THE RESEARCH QUESTION
          </p>
          <h2 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-white [text-wrap:balance] md:text-5xl">
            AI Understands Information.
            <br />
            <span className="text-slate-400">
              But Can AI Understand Human Continuity?
            </span>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-slate-300">
            Can an AI model continuously understand how a human evolves through time? Current systems operate across isolated prompts, frames, and sessions—yet a human being is not a static dataset.
          </p>
        </div>

        {/* Contrast: Static Modality Snapshots vs. Continuous Human Trajectory */}
        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-between border border-white/[0.08] bg-[#0B0E16] p-8 lg:col-span-6">
            <div>
              <p className="font-mono-tabular text-xs tracking-[0.14em] text-slate-400">
                TODAY’S BOUNDED PARADIGM
              </p>
              <div className="mt-6 divide-y divide-white/[0.07]">
                {CURRENT_AI_CAPABILITIES.map((item) => (
                  <div key={item.modality} className="py-4 first:pt-0 last:pb-0">
                    <h3 className="font-display text-base font-semibold text-white">
                      {item.modality}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-400">
                      {item.scope}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <p className="mt-8 border-t border-white/[0.08] pt-5 text-sm leading-relaxed text-slate-300">
              These systems process artifacts effectively, but they do not necessarily represent the complete evolving trajectory of an individual.
            </p>
          </div>

          <div className="flex flex-col justify-between border border-cyan-400/20 bg-[#0A101B] p-8 lg:col-span-6">
            <div>
              <p className="font-mono-tabular text-xs tracking-[0.14em] text-cyan-300">
                CONTINUITY OF A HUMAN BEING
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                Kala.ai investigates whether fragmented capabilities can be connected through time as a living state representation:
              </p>
              <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {HUMAN_DYNAMICS.map((point, idx) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 border border-white/[0.06] bg-[#06070A]/60 px-3.5 py-2.5 text-sm text-slate-200"
                  >
                    <span className="font-mono-tabular text-xs text-cyan-400">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-8 border-t border-white/[0.08] pt-5 text-sm leading-relaxed text-slate-300">
              TIME MODEL investigates whether AI can represent this continuously evolving state rather than resetting at every turn.
            </p>
          </div>
        </div>

        {/* Large Central Thesis Statement */}
        <div className="mt-16 border-t border-white/[0.08] pt-14">
          <blockquote className="max-w-4xl font-display text-2xl font-semibold leading-snug tracking-tight text-white [text-wrap:balance] md:text-4xl">
            “What if the next major AI model is not only a Language Model —{' '}
            <span className="text-cyan-300">but a Human Model?</span>”
          </blockquote>
        </div>
      </div>
    </section>
  );
};
