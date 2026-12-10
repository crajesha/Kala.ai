import React from 'react';
import { ArrowDownRight } from 'lucide-react';
import { KalaLogo } from './KalaLogo';
import { LiveTimeModel } from './LiveTimeModel';
import { TemporalSpaceCanvas } from './TemporalSpaceCanvas';

interface HeroProps {
  onOpenCollaborate: (presetTopic?: string) => void;
}

const NEURAL_LOOP_STEPS = [
  'HUMAN',
  'MEMORY',
  'TIME',
  'BEHAVIOR',
  'GOALS',
  'PREDICTION',
  'ACTION',
  'FEEDBACK',
  'LEARNING',
  'REPEAT',
];

export const Hero: React.FC<HeroProps> = ({ onOpenCollaborate }) => {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/[0.08] bg-[#06070A] lab-grid-bg"
    >
      {/* Subtle 3D WebGL orbital horizon behind hero */}
      <TemporalSpaceCanvas />

      <div className="relative z-10 mx-auto max-w-[1280px] px-6 pb-20 pt-14 md:pb-28 md:pt-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Research Statement Column */}
          <div className="flex flex-col items-start lg:col-span-5">
            <div className="mb-7 flex items-center gap-3.5">
              <KalaLogo size={42} />
              <div className="flex flex-col">
                <span className="font-display text-lg font-semibold tracking-tight text-white">
                  KALA.AI
                </span>
                <span className="font-mono-tabular text-xs tracking-[0.14em] text-cyan-300">
                  HUMAN MODEL THROUGH TIME
                </span>
              </div>
            </div>

            <h1 className="font-display text-[clamp(2.5rem,4.5vw,4rem)] font-bold leading-[1.04] tracking-tight text-white [text-wrap:balance]">
              TIME MODEL
            </h1>

            <p className="mt-3 font-display text-xl font-medium tracking-tight text-[#D4AF37] md:text-2xl">
              “My Endless Loop.”
            </p>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-200 md:text-xl">
              One of the First Superintelligence Problems: Understanding Human Continuity Through Time.
            </p>

            <p className="mt-3 text-sm font-medium tracking-wide text-slate-400">
              We are exploring it for humanity.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#time-model"
                className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-md bg-[#F4F6FA] px-5 py-3 text-sm font-semibold text-[#06070A] transition-colors duration-150 hover:bg-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
              >
                Explore TIME MODEL
                <ArrowDownRight size={16} />
              </a>

              <button
                type="button"
                onClick={() => onOpenCollaborate('Join the Research')}
                className="inline-flex shrink-0 cursor-pointer items-center whitespace-nowrap rounded-md border border-white/20 bg-transparent px-5 py-3 text-sm font-medium text-white transition-colors duration-150 hover:border-cyan-400/60 hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
              >
                Join the Research
              </button>
            </div>

            {/* Central System Loop Indicator */}
            <div className="mt-12 w-full border-t border-white/10 pt-6">
              <p className="font-mono-tabular text-[11px] tracking-[0.16em] text-slate-400">
                SMALL HUMAN MODEL CORE → MASSIVE TEMPORAL NETWORK
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1.5 font-mono-tabular text-[11px] text-slate-300">
                {NEURAL_LOOP_STEPS.map((step, idx) => (
                  <React.Fragment key={step}>
                    <span className={step === 'TIME' ? 'font-semibold text-cyan-300' : ''}>
                      {step}
                    </span>
                    <span className="text-slate-600" aria-hidden="true">
                      {idx < NEURAL_LOOP_STEPS.length - 1 ? '→' : '↺'}
                    </span>
                  </React.Fragment>
                ))}
              </div>
              <p className="mt-3 font-display text-xs font-semibold tracking-[0.18em] text-white/90">
                THERE IS NO FINAL STATE.
              </p>
            </div>
          </div>

          {/* Right Primary Focal Anchor: Real-Time 24-Hour TIME MODEL Instrument */}
          <div className="lg:col-span-7">
            <LiveTimeModel />
          </div>
        </div>
      </div>
    </section>
  );
};
