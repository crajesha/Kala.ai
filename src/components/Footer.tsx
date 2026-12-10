import React from 'react';
import { KalaLogo } from './KalaLogo';

interface FooterProps {
  onOpenCollaborate: (presetTopic?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenCollaborate }) => {
  return (
    <footer className="bg-[#040508]">
      {/* SECTION 14 — FINAL CTA */}
      <div className="border-b border-white/[0.08] py-24 md:py-32">
        <div className="mx-auto max-w-[1140px] px-6 text-center">
          <h2 className="font-display text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
            THE LOOP NEVER ENDS.
          </h2>

          <p className="mx-auto mt-6 max-w-3xl font-mono-tabular text-xs tracking-[0.14em] text-cyan-300 sm:text-sm">
            HUMAN → MEMORY → TIME → INTELLIGENCE → ACTION → FEEDBACK → LEARNING → ∞
          </p>

          <div className="mt-12">
            <p className="font-display text-2xl font-bold tracking-tight text-white">
              KALA.AI
            </p>
            <p className="mt-2 font-display text-lg text-slate-300">
              Building intelligence that grows through time.
            </p>
          </div>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onOpenCollaborate('Join the Research')}
              className="cursor-pointer whitespace-nowrap rounded-md bg-[#F4F6FA] px-6 py-3 text-sm font-semibold text-[#06070A] transition-colors hover:bg-cyan-200"
            >
              Join the Research
            </button>
            <button
              type="button"
              onClick={() => onOpenCollaborate('Contact Rajesha')}
              className="cursor-pointer whitespace-nowrap rounded-md border border-white/20 px-6 py-3 text-sm font-medium text-white transition-colors hover:border-cyan-400/60 hover:text-cyan-200"
            >
              Contact Rajesha
            </button>
          </div>

          <p className="mt-6 font-mono-tabular text-sm text-slate-400">
            <a
              href="mailto:rajeshac456@gmail.com"
              className="transition-colors hover:text-cyan-300"
            >
              rajeshac456@gmail.com
            </a>
          </p>
        </div>
      </div>

      {/* FINAL BRAND STATEMENT & MANIFESTO */}
      <div className="mx-auto max-w-[1200px] px-6 py-16">
        <div className="grid grid-cols-1 gap-10 border-b border-white/[0.08] pb-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3">
              <KalaLogo size={36} />
              <div>
                <p className="font-display text-lg font-bold text-white">
                  KALA.AI
                </p>
                <p className="font-mono-tabular text-xs tracking-[0.14em] text-cyan-300">
                  TIME MODEL · My Endless Loop.
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-slate-300">
              One of the First Superintelligence Problems: Understanding Human Continuity Through Time. We are exploring it for humanity. The loop never ends.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-6">
            {[
              'TIME IS THE INTERFACE.',
              'HUMAN IS THE MODEL.',
              'INTELLIGENCE IS THE LOOP.',
              'KALA.AI IS THE RESEARCH.',
            ].map((statement) => (
              <div
                key={statement}
                className="flex items-center border border-white/[0.08] bg-[#080B12] px-4 py-3 font-display text-xs font-semibold tracking-[0.1em] text-slate-100"
              >
                {statement}
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 pt-8 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Kala.ai · Founded by Chigateri Rajesha</p>
          <div className="flex flex-wrap items-center gap-6">
            <a href="#time-model" className="hover:text-slate-300">
              TIME MODEL
            </a>
            <a href="#temporal-wheel" className="hover:text-slate-300">
              24-Hour Human
            </a>
            <a href="#robotics" className="hover:text-slate-300">
              Physical AI
            </a>
            <a href="#research-document" className="hover:text-slate-300">
              Research Challenge
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
