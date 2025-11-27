import React from 'react';

interface ScannerOverlayProps {
  active: boolean;
}

export const ScannerOverlay: React.FC<ScannerOverlayProps> = ({ active }) => {
  if (!active) return null;

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-20">
      {/* 3D Face Mesh Effect - SVG Pattern */}
      <svg className="absolute inset-0 w-full h-full opacity-30" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(200, 255, 255, 0.5)" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      {/* Vignette for focus */}
      <div className="absolute inset-0 bg-radial-gradient from-transparent via-transparent to-black/60" />

      {/* Moving Laser Scanner */}
      <div className="absolute top-0 left-0 w-full h-full animate-scan-vertical">
        <div className="h-[2px] w-full bg-red-500 shadow-[0_0_15px_rgba(255,0,0,0.8)] opacity-80" />
      </div>

      {/* Tech Decorations */}
      <div className="absolute top-4 left-4 text-[10px] text-cyan-400 font-mono tracking-widest opacity-70">
        INICIALIZÁCIA_SEKVENCIE...
      </div>
      <div className="absolute bottom-4 right-4 text-[10px] text-cyan-400 font-mono tracking-widest opacity-70">
        ZBER_BIOMETRICKÝCH_DÁT
      </div>
      
      {/* Corners */}
      <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-cyan-500/50" />
      <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-cyan-500/50" />
      <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-cyan-500/50" />
      <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-cyan-500/50" />
    </div>
  );
};