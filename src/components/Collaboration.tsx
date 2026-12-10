import React from 'react';

interface CollaborationProps {
  onOpenCollaborate: (presetTopic?: string) => void;
}

const COLLABORATOR_PROFILES = [
  'AI researchers',
  'ML researchers',
  'Neuroscience researchers',
  'Cognitive science researchers',
  'Robotics researchers',
  'Foundation-model teams',
  'Universities',
  'Research laboratories',
  'Engineers',
  'Independent researchers',
  'Companies exploring Physical AI',
];

export const Collaboration: React.FC<CollaborationProps> = ({
  onOpenCollaborate,
}) => {
  return (
    <section
      id="collaborate"
      className="border-b border-white/[0.08] bg-[#07090F] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="font-mono-tabular text-xs tracking-[0.16em] text-cyan-300">
              09 · RESEARCH WITH THE WORLD
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white md:text-5xl">
              OPEN TO COLLABORATION
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-300">
              Kala.ai is an early-stage research initiative. We do not claim solved systems or pre-existing institutional partnerships.
            </p>
            <p className="mt-4 font-display text-xl font-semibold text-[#D4AF37]">
              “We are looking for our first research collaborators.”
            </p>

            <div className="mt-10 border-t border-white/[0.08] pt-8">
              <h3 className="font-display text-2xl font-bold tracking-tight text-white">
                BUILD THE TIME MODEL WITH US
              </h3>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onOpenCollaborate('Collaborate on TIME MODEL')}
                  className="cursor-pointer whitespace-nowrap rounded-md bg-[#F4F6FA] px-5 py-3 text-sm font-semibold text-[#06070A] transition-colors hover:bg-cyan-200"
                >
                  Collaborate
                </button>
                <button
                  type="button"
                  onClick={() => onOpenCollaborate('Research With Us')}
                  className="cursor-pointer whitespace-nowrap rounded-md border border-cyan-400/50 bg-cyan-500/10 px-5 py-3 text-sm font-medium text-cyan-200 transition-colors hover:bg-cyan-500/20"
                >
                  Research With Us
                </button>
                <button
                  type="button"
                  onClick={() => onOpenCollaborate('Contact Founder')}
                  className="cursor-pointer whitespace-nowrap rounded-md border border-white/20 px-5 py-3 text-sm font-medium text-white transition-colors hover:border-white/40"
                >
                  Contact Founder
                </button>
              </div>
            </div>
          </div>

          <div className="border border-white/[0.08] bg-[#0B0E16] p-7 lg:col-span-6">
            <p className="font-mono-tabular text-xs tracking-[0.14em] text-slate-400">
              INVITED DISCIPLINES & ORGANIZATIONS
            </p>
            <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {COLLABORATOR_PROFILES.map((profile, idx) => (
                <li
                  key={profile}
                  className="flex items-center gap-3 border border-white/[0.06] bg-[#06070A] px-3.5 py-2.5 text-sm text-slate-200"
                >
                  <span className="font-mono-tabular text-[11px] text-cyan-400">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{profile}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
