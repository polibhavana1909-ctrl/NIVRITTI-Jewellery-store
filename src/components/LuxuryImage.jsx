import React, { useState, useEffect } from 'react';

/**
 * LuxuryImage — Renders local product photography or bespoke local SVG studio plates
 * stored inside public/images/. Shows a unified NIVRITTI heritage archival plate only
 * if a file fails to load.
 */
function ArchivalMotif({ variant = 'temple' }) {
  const stroke = '#C6A15B';

  if (variant.includes('diamond')) {
    return (
      <svg viewBox="0 0 180 180" className="archival-svg" aria-hidden="true">
        <circle cx="90" cy="90" r="68" fill="none" stroke={stroke} strokeOpacity="0.22" strokeDasharray="3 5" />
        <polygon points="90,26 130,68 90,152 50,68" fill="#FAF5EB" fillOpacity="0.14" stroke={stroke} strokeWidth="1.2" />
        <polygon points="90,26 112,68 90,152 68,68" fill="none" stroke={stroke} strokeWidth="0.9" strokeOpacity="0.7" />
        <line x1="50" y1="68" x2="130" y2="68" stroke={stroke} strokeWidth="0.9" strokeOpacity="0.8" />
        <circle cx="90" cy="90" r="2.5" fill="#FAF5EB" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 180 180" className="archival-svg" aria-hidden="true">
      <circle cx="90" cy="90" r="68" fill="none" stroke={stroke} strokeOpacity="0.24" strokeDasharray="3 5" />
      <circle cx="90" cy="90" r="52" fill="none" stroke={stroke} strokeOpacity="0.3" strokeWidth="0.8" />
      <path d="M90 36 C106 60, 106 86, 90 108 C74 86, 74 60, 90 36 Z" fill={stroke} fillOpacity="0.16" stroke={stroke} strokeWidth="1.1" />
      <path d="M90 108 C114 92, 128 74, 136 58 C122 86, 110 108, 90 118 Z" fill={stroke} fillOpacity="0.12" stroke={stroke} strokeWidth="1" />
      <path d="M90 108 C66 92, 52 74, 44 58 C58 86, 70 108, 90 118 Z" fill={stroke} fillOpacity="0.12" stroke={stroke} strokeWidth="1" />
      <path d="M56 124 Q90 140 124 124" fill="none" stroke={stroke} strokeWidth="1.2" />
      <circle cx="90" cy="136" r="3.2" fill={stroke} />
    </svg>
  );
}

export default function LuxuryImage({
  src,
  alt,
  className = '',
  placeholderLabel = '',
  loading = 'lazy',
}) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError || !src) {
    return (
      <div
        className={`luxury-placeholder placeholder-burgundy ${className}`}
        role="img"
        aria-label={`${alt} (concept visual placeholder)`}
      >
        <div className="placeholder-frame">
          <ArchivalMotif variant={src || 'temple'} />
          <div className="placeholder-meta">
            <span className="placeholder-kicker">NIVRITTI Archive</span>
            <p className="placeholder-title">{placeholderLabel || alt}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={loading}
      onError={() => setHasError(true)}
    />
  );
}
