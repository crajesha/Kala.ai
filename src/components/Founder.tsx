import React from 'react';

export const Founder: React.FC = () => {
  return (
    <section
      id="founder"
      className="border-b border-white/[0.08] bg-[#06070A] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <p className="font-mono-tabular text-xs tracking-[0.16em] text-cyan-300">
          10 · FOUNDER
        </p>
        <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white md:text-5xl">
          THE PERSON BEHIND THE QUESTION
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="border border-white/[0.08] bg-[#0B0E16] p-8 lg:col-span-5">
            <h3 className="font-display text-2xl font-bold text-white">
              Chigateri Rajesha
            </h3>
            <p className="mt-2 text-sm text-slate-300">
              Indian AI/ML Engineer · Independent AI Researcher
            </p>
            <p className="mt-1 font-mono-tabular text-xs text-slate-400">
              Founder, Kala.ai · rajeshac456@gmail.com
            </p>

            <blockquote className="mt-8 border-t border-white/[0.08] pt-6 text-lg leading-relaxed text-slate-100">
              “I am not claiming that TIME MODEL is solved. I am asking whether this is one of the next important problems intelligence must solve.”
            </blockquote>
          </div>

          <div className="flex flex-col justify-between border border-white/[0.08] bg-[#090D16] p-8 lg:col-span-7">
            <div>
              <span className="font-mono-tabular text-xs tracking-[0.14em] text-[#D4AF37]">
                METHODOLOGICAL APPROACH
              </span>
              <h3 className="mt-2 font-display text-2xl font-semibold text-white">
                Human LLM Thinking
              </h3>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                “Human LLM Thinking is my personal approach to exploring AI by connecting human intelligence, time, memory, behavior, goals, environment, and action.”
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 border-t border-white/[0.08] pt-6 sm:grid-cols-4">
              {[
                'Human Intelligence',
                'Temporal Memory',
                'Behavior & Goals',
                'Environment & Action',
              ].map((pillar) => (
                <div
                  key={pillar}
                  className="border border-white/[0.07] bg-[#06070A] px-3 py-2.5 text-xs font-medium text-slate-300"
                >
                  {pillar}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
