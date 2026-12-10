import React from 'react';

const EVOLUTION_STAGES = [
  {
    name: 'Language Model',
    note: 'Text prediction & symbolic reasoning across static prompts',
    highlight: false,
  },
  {
    name: 'Multimodal Model',
    note: 'Unified perception across text, vision, and audio',
    highlight: false,
  },
  {
    name: 'Reasoning Model',
    note: 'Extended internal deliberation on complex problems',
    highlight: false,
  },
  {
    name: 'Agentic Model',
    note: 'Tool-using execution across software environments',
    highlight: false,
  },
  {
    name: 'Physical AI',
    note: 'Embodied perception and action in physical space',
    highlight: false,
  },
  {
    name: '?',
    note: 'The missing dimension: continuous human temporal representation',
    highlight: false,
  },
  {
    name: 'HUMAN MODEL',
    note: 'Continuously evolving representation of an individual through time',
    highlight: true,
  },
];

const HUMAN_CONTROL_GUARANTEES = [
  {
    title: 'Correction',
    desc: 'Individuals can inspect and amend any inferred state or preference.',
  },
  {
    title: 'Deletion',
    desc: 'Selective or total erasure of temporal memories remains immediate and final.',
  },
  {
    title: 'Transparency',
    desc: 'Every memory trace and assumption is legible rather than hidden in opaque weights.',
  },
  {
    title: 'Privacy',
    desc: 'Personal continuity belongs strictly to the human, never harvested as a data asset.',
  },
  {
    title: 'Uncertainty',
    desc: 'The system surfaces ambiguity explicitly and never pretends to total comprehension.',
  },
  {
    title: 'User Control',
    desc: 'Learns only from information a person actively chooses to share.',
  },
];

export const EvolutionHumanModel: React.FC = () => {
  return (
    <section
      id="human-model"
      className="border-b border-white/[0.08] bg-[#07090F] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <p className="font-mono-tabular text-xs tracking-[0.16em] text-cyan-300">
          04 · PARADIGM TRAJECTORY
        </p>
        <h2 className="mt-3 max-w-4xl font-display text-3xl font-bold tracking-tight text-white [text-wrap:balance] md:text-5xl">
          FROM LANGUAGE MODELS TO HUMAN MODELS
        </h2>

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Vertical Progression Chain */}
          <div className="lg:col-span-5">
            <div className="border border-white/[0.08] bg-[#0B0E16] p-7">
              <p className="font-mono-tabular text-xs tracking-[0.14em] text-slate-400">
                CONCEPTUAL EVOLUTION
              </p>

              <div className="mt-6 flex flex-col">
                {EVOLUTION_STAGES.map((stage, idx) => (
                  <React.Fragment key={stage.name}>
                    <div
                      className={`border px-4 py-3.5 ${
                        stage.highlight
                          ? 'border-cyan-400/70 bg-cyan-500/12'
                          : stage.name === '?'
                            ? 'border-dashed border-[#D4AF37]/60 bg-[#D4AF37]/[0.06]'
                            : 'border-white/[0.08] bg-[#070A10]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span
                          className={`font-display text-base font-semibold ${
                            stage.highlight
                              ? 'text-cyan-200'
                              : stage.name === '?'
                                ? 'text-[#D4AF37]'
                                : 'text-white'
                          }`}
                        >
                          {stage.name}
                        </span>
                        <span className="font-mono-tabular text-[11px] text-slate-500">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-400">
                        {stage.note}
                      </p>
                    </div>
                    {idx < EVOLUTION_STAGES.length - 1 && (
                      <div className="flex justify-center py-1.5 text-xs text-slate-500" aria-hidden="true">
                        ↓
                      </div>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>

          {/* Right Governance & Research Challenge Framing */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <h3 className="font-display text-2xl font-semibold leading-snug text-white md:text-3xl">
                Continuity under explicit human sovereignty.
              </h3>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                A Human Model would attempt to maintain a continuously evolving representation of an individual, under explicit human control. It should learn strictly from information that the person chooses to provide.
              </p>
              <p className="mt-3 text-base leading-relaxed text-slate-400">
                We never claim that any model can perfectly understand a human being. Human interiority is irreducible; modeling temporal continuity is an open scientific research challenge bounded by humility and consent.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {HUMAN_CONTROL_GUARANTEES.map((item) => (
                  <div
                    key={item.title}
                    className="border border-white/[0.08] bg-[#0B0E16] p-5"
                  >
                    <h4 className="font-display text-base font-semibold text-white">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 border border-white/[0.08] bg-[#090D16] p-5">
              <p className="font-mono-tabular text-xs tracking-[0.12em] text-[#D4AF37]">
                RESEARCH PRINCIPLE
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Without user control, memory becomes surveillance. With explicit user control, temporal continuity becomes personal intelligence.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
