import React, { Suspense, useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { HeroPipelineFallback } from './HeroPipelineFallback';

const LazyPipeline3DCanvas = React.lazy(() => import('./Pipeline3DCanvas'));

interface HeroPipelineVisualProps {
  variant?: 'hero' | 'compact';
  mode?: 'medallion' | 'streaming' | 'vision';
}

function checkWebGLSupport(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

export const HeroPipelineVisual: React.FC<HeroPipelineVisualProps> = ({
  variant = 'hero',
  mode = 'medallion',
}) => {
  const [canUse3D, setCanUse3D] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncPreferences = () => {
      setReducedMotion(mq.matches);
      setCanUse3D(!mq.matches && checkWebGLSupport());
    };
    syncPreferences();

    mq.addEventListener('change', syncPreferences);
    return () => mq.removeEventListener('change', syncPreferences);
  }, []);

  const show3D = canUse3D && !userPaused && !webglFailed && !reducedMotion;

  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl border border-white/10 bg-gradient-to-b from-zinc-900/60 to-black shadow-2xl ${
        variant === 'compact' ? 'h-[260px]' : 'h-[360px] sm:h-[410px]'
      }`}
    >
      <div className="relative z-20 flex items-center justify-between border-b border-white/10 bg-black/50 px-5 py-3 backdrop-blur-md">
        <div className="flex items-center gap-2.5">
          <div className="h-2.5 w-2.5 rotate-45 rounded-[1px] bg-[#ef233c]" />
          <span className="font-mono text-[11px] uppercase tracking-widest text-zinc-300">
            {mode === 'streaming'
              ? 'Real-Time Stream Topology'
              : mode === 'vision'
                ? 'Vision Inference Pipeline'
                : 'ETL Medallion Pipeline'}
          </span>
        </div>

        {canUse3D && !webglFailed && !reducedMotion && (
          <button
            type="button"
            onClick={() => setUserPaused((p) => !p)}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-zinc-300 transition hover:border-[#ef233c] hover:text-white"
            aria-label={userPaused ? 'Resume interactive 3D view' : 'Switch to static view'}
          >
            {userPaused ? (
              <>
                <Play className="h-3 w-3 text-[#ef233c]" aria-hidden="true" />
                <span>3D View</span>
              </>
            ) : (
              <>
                <Pause className="h-3 w-3 text-[#ef233c]" aria-hidden="true" />
                <span>Static</span>
              </>
            )}
          </button>
        )}
      </div>

      <div className="relative h-[calc(100%-45px)] w-full">
        {show3D ? (
          <Suspense fallback={<HeroPipelineFallback reason="static" />}>
            <LazyPipeline3DCanvas
              variant={variant}
              mode={mode}
              onError={() => setWebglFailed(true)}
            />
            <div className="pointer-events-none absolute bottom-3 left-5 right-5 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-zinc-500">
              <span>Ingest → Process → Warehouse</span>
              <span className="hidden sm:inline">Interactive 3D</span>
            </div>
          </Suspense>
        ) : (
          <HeroPipelineFallback
            reason={reducedMotion ? 'reduced-motion' : webglFailed ? 'no-webgl' : 'static'}
          />
        )}
      </div>
    </div>
  );
};
