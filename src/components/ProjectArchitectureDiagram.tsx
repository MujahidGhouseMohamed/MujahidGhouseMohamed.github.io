import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { ArchitectureNode } from '../data/portfolio';

interface ProjectArchitectureDiagramProps {
  nodes: ArchitectureNode[];
  compact?: boolean;
}

export const ProjectArchitectureDiagram: React.FC<ProjectArchitectureDiagramProps> = ({
  nodes,
  compact = false,
}) => {
  const flowNodes = nodes.filter((n) => n.layer !== 'orchestrate');
  const orchestratorNodes = nodes.filter((n) => n.layer === 'orchestrate');

  return (
    <div className="rounded-xl border border-white/10 bg-zinc-950/90 p-4">
      <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2 font-mono text-[10px] uppercase tracking-widest text-zinc-500">
        <span>Architecture Flow</span>
        <span className="text-[#ef233c]">Pipeline</span>
      </div>

      <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-stretch">
        {flowNodes.map((node, index) => (
          <React.Fragment key={node.id}>
            <div
              className={`min-w-[120px] flex-1 rounded-lg border px-3 py-2.5 ${
                node.layer === 'process'
                  ? 'border-[#ef233c]/40 bg-[#ef233c]/[0.06]'
                  : 'border-white/10 bg-black/80'
              }`}
            >
              <span
                className={`block font-mono text-[10px] uppercase tracking-widest ${
                  node.layer === 'process' ? 'text-[#ef233c]' : 'text-zinc-500'
                }`}
              >
                {node.layer}
              </span>
              <p className={`mt-1 font-semibold text-white ${compact ? 'text-xs' : 'text-sm'}`}>
                {node.label}
              </p>
              <p className="mt-0.5 text-[11px] leading-snug text-zinc-400">{node.sublabel}</p>
            </div>

            {index < flowNodes.length - 1 && (
              <div className="flex items-center justify-center py-0.5 text-zinc-600 sm:px-0.5">
                <ArrowRight className="h-3.5 w-3.5 rotate-90 sm:rotate-0" aria-hidden="true" />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>

      {orchestratorNodes.length > 0 && (
        <div className="mt-2.5 border-t border-dashed border-white/10 pt-2.5">
          {orchestratorNodes.map((node) => (
            <div
              key={node.id}
              className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-white/10 bg-black/80 px-3 py-2"
            >
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#ef233c]">
                  {node.layer}
                </span>
                <span className="text-xs font-semibold text-white">{node.label}</span>
              </div>
              <span className="text-[11px] text-zinc-400">{node.sublabel}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
