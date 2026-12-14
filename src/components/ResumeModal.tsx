import { useEffect } from 'react';
import { Printer, X } from 'lucide-react';
import {
  FEATURED_PROJECTS,
  PROFILE_INFO,
  PROGRAMMING_ACHIEVEMENTS,
  SKILL_CARDS,
} from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
  onOpenContact: () => void;
}

export function ResumeModal({ open, onClose, onOpenContact }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="bg-white border border-neutral-300 rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-white border-b border-neutral-200 px-6 py-4 flex items-center justify-between gap-4">
          <div>
            <h2
              id="resume-modal-title"
              className="font-mono font-bold text-lg sm:text-xl text-[#181c20]"
            >
              Atul Kumar Tiwari — Resume
            </h2>
            <p className="font-mono text-xs text-neutral-500">
              {PROFILE_INFO.location} · {PROFILE_INFO.emails[0]} · {PROFILE_INFO.phone}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider rounded border border-neutral-400 text-[#181c20] hover:bg-neutral-100 transition-colors whitespace-nowrap cursor-pointer"
            >
              <Printer className="w-4 h-4" aria-hidden="true" />
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume summary"
              className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-neutral-300 text-[#181c20] hover:bg-neutral-100 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          <div>
            <h3 className="font-mono font-bold text-sm uppercase tracking-wider text-[#181c20] pb-2 border-b border-neutral-200">
              Summary
            </h3>
            <p className="mt-3 text-sm leading-6 text-neutral-700">
              {PROFILE_INFO.aboutLead} {PROFILE_INFO.heroBio}
            </p>
          </div>

          <div>
            <h3 className="font-mono font-bold text-sm uppercase tracking-wider text-[#181c20] pb-2 border-b border-neutral-200">
              Education
            </h3>
            <div className="mt-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-mono font-bold text-sm text-[#181c20]">
                  B.Tech in {PROFILE_INFO.discipline}
                </span>
                <span className="font-mono text-xs text-neutral-500">{PROFILE_INFO.location}</span>
              </div>
              <p className="mt-1 text-sm text-neutral-700">
                Core coursework in Data Structures & Algorithms (DSA), Object-Oriented Programming
                (OOP), Database Management Systems (DBMS), and Operating Systems (OS).
              </p>
            </div>
          </div>

          <div>
            <h3 className="font-mono font-bold text-sm uppercase tracking-wider text-[#181c20] pb-2 border-b border-neutral-200">
              Featured Projects
            </h3>
            <ul className="mt-3 space-y-3 text-sm text-neutral-700">
              {FEATURED_PROJECTS.map((project) => (
                <li key={project.id}>
                  <span className="font-mono font-bold text-[#181c20]">{project.title}</span>
                  <span className="font-mono text-xs text-neutral-500">
                    {' '}
                    ({project.stack.join(' · ')})
                  </span>
                  <p className="mt-0.5 text-neutral-700">{project.summary}</p>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono font-bold text-sm uppercase tracking-wider text-[#181c20] pb-2 border-b border-neutral-200">
              Technical Skills
            </h3>
            <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs sm:text-sm text-neutral-700">
              {SKILL_CARDS.map((card) => (
                <p key={card.title}>
                  <strong className="text-[#181c20]">{card.title}:</strong> {card.items.join(', ')}
                </p>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-mono font-bold text-sm uppercase tracking-wider text-[#181c20] pb-2 border-b border-neutral-200">
              Coding Journey & Achievements
            </h3>
            <ul className="mt-3 space-y-1.5 text-sm text-neutral-700 list-disc pl-5">
              {PROGRAMMING_ACHIEVEMENTS.map((achievement) => (
                <li key={achievement}>{achievement}</li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-neutral-200 flex justify-end">
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenContact();
              }}
              className="px-6 py-2.5 font-mono text-xs font-bold uppercase tracking-wider rounded border border-[#c93b3b] text-[#c93b3b] hover:bg-[#c93b3b] hover:text-white transition-colors whitespace-nowrap cursor-pointer"
            >
              Get in Touch
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
