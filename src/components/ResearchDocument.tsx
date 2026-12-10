import React, { useState } from 'react';
import { Download, FileText, Network, Mail, X } from 'lucide-react';
import { downloadResearchChallengePdf } from '../utils/generateResearchPdf';

interface ResearchDocumentProps {
  onOpenCollaborate: (presetTopic?: string) => void;
}

export const ResearchDocument: React.FC<ResearchDocumentProps> = ({
  onOpenCollaborate,
}) => {
  const [readerOpen, setReaderOpen] = useState(false);

  return (
    <section
      id="research-document"
      className="border-b border-white/[0.08] bg-[#080A10] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1100px] px-6">
        <div className="border border-white/[0.12] bg-[#0B0E16] p-8 md:p-12">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-6">
            <div>
              <p className="font-mono-tabular text-xs tracking-[0.16em] text-cyan-300">
                11 · WORKING PAPER & SPECIFICATION
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white md:text-4xl">
                TIME MODEL — RESEARCH CHALLENGE
              </h2>
            </div>
            <div className="text-left md:text-right">
              <p className="font-mono-tabular text-xs text-slate-400">
                Kala.ai Research Initiative
              </p>
              <p className="font-mono-tabular text-xs text-slate-400">
                Author: Chigateri Rajesha
              </p>
            </div>
          </div>

          <p className="mt-6 max-w-3xl text-base leading-relaxed text-slate-300">
            This foundational working document formalizes the TIME MODEL problem statement: representing human continuity across time, seven open scientific challenges, explicit human sovereignty constraints, and the Physical AI collaboration hypothesis.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => setReaderOpen(true)}
              className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-md bg-[#F4F6FA] px-5 py-3 text-sm font-semibold text-[#06070A] transition-colors hover:bg-cyan-200"
            >
              <FileText size={16} />
              Read the Research Challenge
            </button>

            <button
              type="button"
              onClick={() => downloadResearchChallengePdf()}
              className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-md border border-cyan-400/50 bg-cyan-500/10 px-5 py-3 text-sm font-medium text-cyan-200 transition-colors hover:bg-cyan-500/20"
            >
              <Download size={16} />
              Download PDF
            </button>

            <a
              href="#time-model"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-md border border-white/20 px-5 py-3 text-sm font-medium text-white transition-colors hover:border-white/40"
            >
              <Network size={16} />
              View Architecture
            </a>

            <button
              type="button"
              onClick={() => onOpenCollaborate('Research Paper Discussion')}
              className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-md border border-white/20 px-5 py-3 text-sm font-medium text-white transition-colors hover:border-white/40"
            >
              <Mail size={16} />
              Contact Founder
            </button>
          </div>
        </div>
      </div>

      {/* Full Research Document Reader Modal */}
      {readerOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="research-paper-title"
        >
          <div className="flex max-h-[88vh] w-full max-w-3xl flex-col border border-white/15 bg-[#0A0D14]">
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <div>
                <p className="font-mono-tabular text-[11px] tracking-[0.14em] text-cyan-300">
                  KALA.AI WORKING PAPER
                </p>
                <h3
                  id="research-paper-title"
                  className="font-display text-lg font-bold text-white"
                >
                  TIME MODEL — RESEARCH CHALLENGE
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setReaderOpen(false)}
                aria-label="Close research document"
                className="flex h-9 w-9 cursor-pointer items-center justify-center border border-white/10 text-slate-300 hover:bg-white/5 hover:text-white"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-6 overflow-y-auto px-6 py-6 text-sm leading-relaxed text-slate-300">
              <div>
                <h4 className="font-display text-base font-semibold text-white">
                  Abstract
                </h4>
                <p className="mt-2">
                  Modern AI models process language, vision, and physical environments with remarkable fluency, yet remain largely anchored to discrete interaction windows. A human being is not a static dataset: routines, goals, memories, knowledge, relationships, and decisions reshape one another continuously across time. Kala.ai proposes TIME MODEL as an open foundational inquiry into whether intelligence can represent human continuity through time under explicit user control.
                </p>
              </div>

              <div>
                <h4 className="font-display text-base font-semibold text-white">
                  1. Core Formulation
                </h4>
                <p className="mt-2">
                  Rather than treating timestamps as incidental metadata, TIME MODEL treats elapsed time, circadian rhythm, and temporal ordering as direct inputs to state evolution:
                </p>
                <div className="mt-3 border border-white/10 bg-[#06070A] px-4 py-3 font-mono-tabular text-xs text-cyan-200">
                  Human → Memory → Time → Behavior → Goals → Prediction → Action → Feedback → Learning → Repeat (∞)
                </div>
              </div>

              <div>
                <h4 className="font-display text-base font-semibold text-white">
                  2. Control, Privacy, and Epistemic Humility
                </h4>
                <p className="mt-2">
                  No artificial system can claim complete understanding of a human. Any credible Human Model must learn solely from user-provided information and guarantee six structural invariants: correction, deletion, transparency, privacy, calibrated uncertainty, and user control.
                </p>
              </div>

              <div>
                <h4 className="font-display text-base font-semibold text-white">
                  3. Seven Open Scientific Sub-Problems
                </h4>
                <ul className="mt-2 space-y-2 text-slate-300">
                  <li>01. Temporal Memory — long-horizon salience, consolidation, and forgetting.</li>
                  <li>02. Continual Learning — adapting smoothly without catastrophic forgetting.</li>
                  <li>03. Human State — modeling shifting goals, context, and latent energy.</li>
                  <li>04. Prediction — probabilistic foresight informed by temporal trajectory.</li>
                  <li>05. Privacy — verifiable user sovereignty over personal state.</li>
                  <li>06. Robotics — hypothesis that Human Models improve physical collaboration.</li>
                  <li>07. Evaluation — longitudinal scientific benchmarks for continuity.</li>
                </ul>
              </div>

              <div>
                <h4 className="font-display text-base font-semibold text-white">
                  4. Collaboration
                </h4>
                <p className="mt-2">
                  Kala.ai is looking for its first collaborators across AI/ML, neuroscience, cognitive science, HCI, and robotics. Contact Chigateri Rajesha at{' '}
                  <a
                    href="mailto:rajeshac456@gmail.com"
                    className="text-cyan-300 underline underline-offset-4"
                  >
                    rajeshac456@gmail.com
                  </a>
                  .
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-6 py-4">
              <button
                type="button"
                onClick={() => downloadResearchChallengePdf()}
                className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-cyan-400/50 bg-cyan-500/10 px-4 py-2 text-xs font-medium text-cyan-200 hover:bg-cyan-500/20"
              >
                <Download size={14} />
                Download PDF Copy
              </button>
              <button
                type="button"
                onClick={() => setReaderOpen(false)}
                className="cursor-pointer rounded-md border border-white/15 px-4 py-2 text-xs font-medium text-slate-200 hover:bg-white/5"
              >
                Close Reader
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
