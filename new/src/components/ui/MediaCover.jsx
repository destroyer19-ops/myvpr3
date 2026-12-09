import { useState } from 'react';
import { Radio } from 'lucide-react';

const GRADIENTS = [
  'from-[#1c1347] via-[#2b1a6e] to-[#0b0f24]',
  'from-[#2c103b] via-[#51155f] to-[#0b0e1a]',
  'from-[#0d2738] via-[#13425c] to-[#070b17]',
  'from-[#2b1e0a] via-[#5c3d11] to-[#0c0e18]',
  'from-[#151c3a] via-[#2b3975] to-[#080b16]',
];

/**
 * Resilient media cover that gracefully falls back to a branded atmospheric gradient
 * if the thumbnail URL is missing or fails to load — preventing broken <img> icons.
 */
export default function MediaCover({
  src,
  alt = '',
  title = '',
  badge = '',
  variant = 0,
  className = '',
  imgClassName = '',
  showFallbackTitle = false,
}) {
  const [failed, setFailed] = useState(false);
  const hasImage = Boolean(src) && !failed;
  const gradient = GRADIENTS[Math.abs(variant) % GRADIENTS.length];

  return (
    <div className={`relative overflow-clip bg-[#0b0f22] ${className}`}>
      {hasImage ? (
        <img
          src={src}
          alt={alt || title}
          loading="lazy"
          onError={() => setFailed(true)}
          className={`block w-full h-full object-cover ${imgClassName}`}
        />
      ) : (
        <div className={`w-full h-full bg-gradient-to-br ${gradient} relative flex flex-col justify-end p-4`}>
          {/* Subtle atmospheric glow */}
          <div className="pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full bg-[#6344e7]/30 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-10 -left-10 w-32 h-32 rounded-full bg-[#f5b942]/15 blur-2xl" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:18px_18px] opacity-40" />

          {badge && (
            <span className="relative z-10 self-start mb-auto inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[11px] font-semibold text-white/90">
              <Radio className="w-3 h-3 text-[#f5b942]" />
              {badge}
            </span>
          )}

          {showFallbackTitle && title && (
            <p className="relative z-10 font-display font-bold text-white text-base sm:text-lg leading-snug line-clamp-2 drop-shadow-sm">
              {title}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
