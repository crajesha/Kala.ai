import React, { useEffect, useState } from 'react';
import { Check, Copy, Mail, X } from 'lucide-react';

interface CollaborateModalProps {
  open: boolean;
  initialTopic: string;
  onClose: () => void;
}

const FOUNDER_EMAIL = 'rajeshac456@gmail.com';

export const CollaborateModal: React.FC<CollaborateModalProps> = ({
  open,
  initialTopic,
  onClose,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [discipline, setDiscipline] = useState(initialTopic || 'AI / ML Research');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (open) {
      setDiscipline(initialTopic || 'AI / ML Research');
      setError('');
      setSubmitted(false);
    }
  }, [open, initialTopic]);

  if (!open) return null;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(FOUNDER_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    const trimmedName = name.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!trimmedMessage) {
      setError('Please describe how you would like to collaborate.');
      return;
    }

    setError('');
    const subject = encodeURIComponent(`[Kala.ai] ${discipline} — ${trimmedName}`);
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\nFocus: ${discipline}\n\n${trimmedMessage}`
    );
    window.location.href = `mailto:${FOUNDER_EMAIL}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="collaborate-modal-title"
    >
      <div className="w-full max-w-lg border border-white/15 bg-[#090C13]">
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <div>
            <p className="font-mono-tabular text-[11px] tracking-[0.14em] text-cyan-300">
              KALA.AI · DIRECT RESEARCH INQUIRY
            </p>
            <h3
              id="collaborate-modal-title"
              className="mt-0.5 font-display text-lg font-bold text-white"
            >
              Build the TIME MODEL With Us
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-9 w-9 cursor-pointer items-center justify-center border border-white/10 text-slate-300 hover:bg-white/5 hover:text-white"
          >
            <X size={18} />
          </button>
        </div>

        <div className="px-6 py-5">
          {/* Direct Email Copy Strip */}
          <div className="flex flex-wrap items-center justify-between gap-2 border border-white/10 bg-[#06070A] px-4 py-3">
            <div className="flex items-center gap-2.5 text-xs text-slate-300">
              <Mail size={14} className="text-cyan-300" />
              <span className="font-mono-tabular">{FOUNDER_EMAIL}</span>
            </div>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex cursor-pointer items-center gap-1.5 border border-white/15 px-2.5 py-1 text-xs text-slate-200 hover:border-cyan-400/50"
            >
              {copied ? <Check size={13} className="text-cyan-300" /> : <Copy size={13} />}
              {copied ? 'Copied' : 'Copy Email'}
            </button>
          </div>

          {submitted ? (
            <div className="mt-5 border border-cyan-400/30 bg-cyan-500/10 p-5 text-sm text-slate-200">
              <p className="font-display font-semibold text-white">
                Email draft prepared for Chigateri Rajesha
              </p>
              <p className="mt-1.5 text-slate-300">
                Your mail client has been prompted with your research inquiry to{' '}
                <span className="font-mono-tabular text-cyan-200">{FOUNDER_EMAIL}</span>. You can also copy the address above directly.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-4 cursor-pointer rounded-md bg-[#F4F6FA] px-4 py-2 text-xs font-semibold text-[#06070A]"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
              <div>
                <label
                  htmlFor="collab-name"
                  className="block text-xs font-medium text-slate-300"
                >
                  Your Name
                </label>
                <input
                  id="collab-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Dr. Asha Verma"
                  className="mt-1.5 w-full border border-white/15 bg-[#06070A] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="collab-email"
                  className="block text-xs font-medium text-slate-300"
                >
                  Email Address
                </label>
                <input
                  id="collab-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="researcher@institution.edu"
                  className="mt-1.5 w-full border border-white/15 bg-[#06070A] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="collab-topic"
                  className="block text-xs font-medium text-slate-300"
                >
                  Area / Collaboration Track
                </label>
                <input
                  id="collab-topic"
                  type="text"
                  value={discipline}
                  onChange={(e) => setDiscipline(e.target.value)}
                  className="mt-1.5 w-full border border-white/15 bg-[#06070A] px-3.5 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="collab-message"
                  className="block text-xs font-medium text-slate-300"
                >
                  Research Interest or Message
                </label>
                <textarea
                  id="collab-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your background in continual learning, temporal memory, robotics, or research partnership interest..."
                  className="mt-1.5 w-full border border-white/15 bg-[#06070A] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs text-rose-400">
                  {error}
                </p>
              )}

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="cursor-pointer rounded-md border border-white/15 px-4 py-2.5 text-xs font-medium text-slate-300 hover:bg-white/5"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="cursor-pointer rounded-md bg-[#F4F6FA] px-5 py-2.5 text-xs font-semibold text-[#06070A] hover:bg-cyan-200"
                >
                  Compose Research Email
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
