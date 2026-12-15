import { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="bg-white border border-neutral-300 rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-white border-b border-neutral-200 px-6 py-4 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="font-mono text-xs text-neutral-500">
              {project.statusLabel} · {project.category} · {project.year}
            </p>
            <h2
              id="project-modal-title"
              className="font-mono font-bold text-lg sm:text-xl text-[#181c20] truncate"
            >
              {project.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-neutral-300 text-[#181c20] hover:bg-neutral-100 transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="aspect-[16/10] w-full overflow-hidden rounded-md border border-neutral-200 bg-neutral-100">
            <ResilientImage
              src={project.image}
              alt={project.imageAlt}
              fallbackTitle={project.title}
              className="w-full h-full object-cover"
            />
          </div>

          <p className="text-[15px] sm:text-base leading-7 text-neutral-700">
            {project.description}
          </p>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse font-mono text-sm">
              <thead>
                <tr className="bg-[#1f2428] text-white text-left">
                  <th className="py-2 px-3 font-bold border border-[#1f2428] w-[40%]">Detail</th>
                  <th className="py-2 px-3 font-bold border border-[#1f2428]">Overview</th>
                </tr>
              </thead>
              <tbody>
                {project.metrics.map((item) => (
                  <tr key={item.label}>
                    <td className="py-2 px-3 text-neutral-700 border border-neutral-200">
                      {item.label}
                    </td>
                    <td className="py-2 px-3 text-[#181c20] font-bold tabular-nums border border-neutral-200">
                      {item.value}
                    </td>
                  </tr>
                ))}
                <tr>
                  <td className="py-2 px-3 text-neutral-700 border border-neutral-200">Stack</td>
                  <td className="py-2 px-3 text-[#181c20] border border-neutral-200">
                    {project.stack.join(' · ')}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div>
            <h3 className="font-mono font-bold text-sm uppercase tracking-wider text-[#181c20] mb-3">
              Key Highlights
            </h3>
            <ul className="space-y-2 text-sm leading-6 text-neutral-700 list-disc pl-5">
              {project.highlights.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-neutral-200 flex flex-wrap items-center justify-end gap-3">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 font-mono text-xs font-bold tracking-wider uppercase rounded border border-neutral-400 text-[#181c20] hover:bg-neutral-100 transition-colors whitespace-nowrap shrink-0"
            >
              GitHub
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 font-mono text-xs font-bold tracking-wider uppercase rounded border border-[#c93b3b] text-[#c93b3b] hover:bg-[#c93b3b] hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              {project.primaryActionLabel}
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
