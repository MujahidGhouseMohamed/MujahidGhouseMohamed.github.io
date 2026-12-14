import React from 'react';

interface HeroPipelineFallbackProps {
  reason?: 'static' | 'reduced-motion' | 'no-webgl';
}

/**
 * Red Noir isometric SVG representation of an ETL / Streaming pipeline.
 * Rendered immediately for SSR/zero-JS and as fallback when WebGL or reduced motion is active.
 */
export const HeroPipelineFallback: React.FC<HeroPipelineFallbackProps> = ({ reason = 'static' }) => {
  return (
    <div
      className="relative flex h-full w-full flex-col items-center justify-center p-6 select-none"
      role="img"
      aria-label="Layered 3D architectural diagram of an ETL data pipeline: Source Ingestion, PySpark and Kafka Processing, and Curated Delta Lake and Snowflake Storage"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(239, 35, 60, 0.14), rgba(239, 35, 60, 0.03) 48%, transparent 72%)',
        }}
      />

      <svg
        viewBox="0 0 430 330"
        className="relative z-10 h-auto w-full max-w-[385px]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Vertical data flow conduits */}
        <line x1="210" y1="84" x2="210" y2="250" stroke="#EF233C" strokeOpacity="0.8" strokeWidth="1.4" strokeDasharray="4 4" />
        <line x1="145" y1="108" x2="145" y2="226" stroke="#FFFFFF" strokeOpacity="0.24" strokeWidth="1" strokeDasharray="3 4" />
        <line x1="275" y1="108" x2="275" y2="226" stroke="#FFFFFF" strokeOpacity="0.24" strokeWidth="1" strokeDasharray="3 4" />

        {/* Bronze / Ingest Tier */}
        <g>
          <polygon
            points="210,204 332,246 210,288 88,246"
            fill="#111113"
            fillOpacity="0.92"
            stroke="#52525B"
            strokeWidth="1.3"
          />
          <polygon
            points="88,246 210,288 210,297 88,255"
            fill="#09090B"
            stroke="#52525B"
            strokeOpacity="0.55"
            strokeWidth="1"
          />
          <polygon
            points="332,246 210,288 210,297 332,255"
            fill="#18181B"
            stroke="#52525B"
            strokeOpacity="0.55"
            strokeWidth="1"
          />
          <circle cx="145" cy="246" r="3.5" fill="#A1A1AA" />
          <circle cx="210" cy="246" r="4" fill="#EF233C" />
          <circle cx="275" cy="246" r="3.5" fill="#A1A1AA" />
        </g>

        {/* Silver / Transform Tier */}
        <g>
          <polygon
            points="210,122 332,164 210,206 88,164"
            fill="#161619"
            fillOpacity="0.88"
            stroke="#A1A1AA"
            strokeWidth="1.3"
          />
          <polygon
            points="88,164 210,206 210,215 88,173"
            fill="#0A0A0C"
            stroke="#A1A1AA"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
          <polygon
            points="332,164 210,206 210,215 332,173"
            fill="#1C1C21"
            stroke="#A1A1AA"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
          <circle cx="145" cy="164" r="3.5" fill="#FFFFFF" />
          <circle cx="210" cy="164" r="5" fill="#EF233C" />
          <circle cx="275" cy="164" r="3.5" fill="#FFFFFF" />
        </g>

        {/* Gold / Warehouse Tier */}
        <g>
          <polygon
            points="210,40 332,82 210,124 88,82"
            fill="#1D0B0E"
            fillOpacity="0.85"
            stroke="#EF233C"
            strokeOpacity="0.85"
            strokeWidth="1.5"
          />
          <polygon
            points="88,82 210,124 210,133 88,91"
            fill="#120709"
            stroke="#EF233C"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
          <polygon
            points="332,82 210,124 210,133 332,91"
            fill="#271014"
            stroke="#EF233C"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
          <circle cx="210" cy="82" r="5.5" fill="#EF233C" />
          <circle cx="210" cy="82" r="11" stroke="#EF233C" strokeOpacity="0.4" strokeWidth="1" />
        </g>

        {/* Labels */}
        <text x="344" y="85" fill="#FFFFFF" fontSize="10" fontFamily="JetBrains Mono, monospace">
          GOLD · SNOWFLAKE
        </text>
        <text x="344" y="167" fill="#D4D4D8" fontSize="10" fontFamily="JetBrains Mono, monospace">
          SILVER · PYSPARK
        </text>
        <text x="344" y="249" fill="#71717A" fontSize="10" fontFamily="JetBrains Mono, monospace">
          BRONZE · INGEST
        </text>
      </svg>

      {reason !== 'static' && (
        <span className="mt-1 rounded-full border border-white/10 bg-white/5 px-3 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
          {reason === 'reduced-motion' ? 'Reduced-motion static view' : 'Static architecture view'}
        </span>
      )}
    </div>
  );
};
