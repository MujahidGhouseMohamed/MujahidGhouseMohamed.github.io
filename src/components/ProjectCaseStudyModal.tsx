import React, { useEffect, useState } from 'react';
import { ArrowRight, Check, Layers, X } from 'lucide-react';
import type { ProjectCaseStudy } from '../data/portfolio';
import { ProjectArchitectureDiagram } from './ProjectArchitectureDiagram';
import { HeroPipelineVisual } from './HeroPipelineVisual';

interface ProjectCaseStudyModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
}

export const ProjectCaseStudyModal: React.FC<ProjectCaseStudyModalProps> = ({
  project,
  onClose,
}) => {
  const [show3DTopology, setShow3DTopology] = useState(false);

  useEffect(() => {
    setShow3DTopology(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 backdrop-blur-md sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-xl border border-white/15 bg-black shadow-[0_0_50px_rgba(239,35,60,0.12)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-20 flex items-start justify-between gap-4 border-b border-white/10 bg-black/95 px-6 py-5 backdrop-blur-xl">
          <div>
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-zinc-400">
              <span className="text-[#ef233c]">{project.category}</span>
              <span>/</span>
              <span>{project.role}</span>
              <span>/</span>
              <span>{project.period}</span>
            </div>
            <h3 id="case-study-title" className="mt-2 text-xl font-bold text-white font-manrope sm:text-2xl">
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-zinc-300 transition hover:border-[#ef233c] hover:text-white"
            aria-label="Close case study"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-6 p-6">
          <p className="text-sm leading-relaxed text-zinc-300 sm:text-base">
            {project.shortDescription}
          </p>

          <div>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
                Architecture & Data Flow
              </span>
              {project.has3DTopology && (
                <button
                  type="button"
                  onClick={() => setShow3DTopology((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1 font-mono text-[10px] uppercase tracking-wider text-zinc-200 transition hover:border-[#ef233c] hover:text-white"
                >
                  <Layers className="h-3.5 w-3.5 text-[#ef233c]" aria-hidden="true" />
                  <span>{show3DTopology ? 'Show Schematic' : 'Inspect 3D Topology'}</span>
                </button>
              )}
            </div>

            {show3DTopology ? (
              <HeroPipelineVisual
                variant="compact"
                mode={project.topologyKind || 'medallion'}
              />
            ) : (
              <ProjectArchitectureDiagram nodes={project.architectureNodes} />
            )}
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-white/10 bg-zinc-900/40 p-5">
              <h4 className="font-mono text-[11px] uppercase tracking-widest text-[#ef233c]">
                Problem Statement
              </h4>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                {project.problemStatement}
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-zinc-900/40 p-5">
              <h4 className="font-mono text-[11px] uppercase tracking-widest text-white">
                Role & Contribution
              </h4>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                {project.myContribution}
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-zinc-900/30 p-5">
            <h4 className="font-mono text-[11px] uppercase tracking-widest text-zinc-400">
              Technical Approach
            </h4>
            <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
              {project.technicalApproach}
            </p>
          </div>

          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-widest text-zinc-400">
              Key Implementation Details
            </h4>
            <ul className="mt-3 space-y-2.5">
              {project.implementationDetails.map((detail, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-zinc-300">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#ef233c]" aria-hidden="true" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-[#ef233c]/40 bg-[#ef233c]/[0.06] p-5">
            <h4 className="font-mono text-[11px] uppercase tracking-widest text-[#ef233c]">
              Documented Outcome
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-white">
              {project.documentedOutcome}
            </p>
          </div>

          <div className="flex flex-col justify-between gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-center">
            <div className="flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                >
                  {tech}
                </span>
              ))}
            </div>

            {project.links.length > 0 && (
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                {project.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#ef233c] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-red-600"
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
