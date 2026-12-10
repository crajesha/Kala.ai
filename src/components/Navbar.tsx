import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { KalaLogo } from './KalaLogo';

interface NavbarProps {
  onOpenCollaborate: (presetTopic?: string) => void;
}

const NAV_LINKS = [
  { label: 'Time Model', href: '#time-model' },
  { label: 'Endless Loop', href: '#endless-loop' },
  { label: '24h Human', href: '#temporal-wheel' },
  { label: 'Robotics', href: '#robotics' },
  { label: 'Research', href: '#research-document' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenCollaborate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/[0.08] bg-[#06070A]/95">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-6">
        {/* Zone 1: Brand mark + single-line wordmark */}
        <a
          href="#top"
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-[#F4F6FA] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
        >
          <KalaLogo size={26} />
          <span className="font-display text-base font-semibold tracking-tight">
            Kala.ai
          </span>
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap text-sm font-medium text-slate-300 transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => onOpenCollaborate('Research Collaboration')}
            className="hidden shrink-0 cursor-pointer whitespace-nowrap rounded-md border border-cyan-400/40 bg-cyan-500/10 px-4 py-2 text-xs font-medium text-cyan-200 transition-colors duration-150 hover:border-cyan-300/70 hover:bg-cyan-500/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 md:inline-flex"
          >
            Join Research
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/10 text-slate-200 transition-colors hover:bg-white/5 md:hidden"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="border-t border-white/[0.08] bg-[#06070A] px-6 py-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-1.5 text-sm font-medium text-slate-200 hover:text-cyan-300"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCollaborate('Research Collaboration');
              }}
              className="mt-2 w-full rounded-md border border-cyan-400/40 bg-cyan-500/10 px-4 py-2.5 text-center text-sm font-medium text-cyan-200"
            >
              Join Research
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
