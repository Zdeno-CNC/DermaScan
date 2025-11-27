import React, { useEffect, useState } from 'react';
import { SkinAnalysisMetrics } from '../types';

interface InfographicResultProps {
  metrics: SkinAnalysisMetrics;
  summary: string;
}

export const InfographicResult: React.FC<InfographicResultProps> = ({ metrics, summary }) => {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    // Slight delay to trigger CSS transitions
    const timer = setTimeout(() => setAnimate(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const labels = [
    { 
      label: "Jemné vrásky a línie", 
      value: metrics.fineLines, 
      pos: "top-[25%] right-[10%] md:right-[20%]", 
      lineOrigin: "top-[25%] right-[50%]", 
      delay: 100 
    },
    { 
      label: "Textúra a pružnosť", 
      value: metrics.textureElasticity, 
      pos: "top-[40%] left-[5%] md:left-[15%]", 
      lineOrigin: "top-[40%] left-[45%]", 
      align: "left",
      delay: 300 
    },
    { 
      label: "Objem a kontúry", 
      value: metrics.volumeSagging, 
      pos: "top-[55%] right-[5%] md:right-[15%]", 
      lineOrigin: "top-[55%] right-[45%]", 
      delay: 500 
    },
    { 
      label: "Očné okolie", 
      value: metrics.eyeArea, 
      pos: "top-[30%] left-[8%] md:left-[18%]", 
      lineOrigin: "top-[32%] left-[48%]", 
      align: "left",
      delay: 200 
    },
    { 
      label: "Tón pleti a pigmentácie", 
      value: metrics.pigmentation, 
      pos: "bottom-[20%] right-[12%] md:right-[22%]", 
      lineOrigin: "bottom-[25%] right-[50%]", 
      delay: 400 
    },
  ];

  return (
    <div className="absolute inset-0 z-30 pointer-events-none">
       {/* 3D Face Mesh - Static Faint Overlay */}
       <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid-static" width="30" height="30" patternUnits="userSpaceOnUse">
            <path d="M 30 0 L 0 0 0 30" fill="none" stroke="rgba(255, 255, 255, 0.8)" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid-static)" />
      </svg>

      {/* Floating Labels */}
      {labels.map((item, idx) => (
        <div 
          key={idx}
          className={`absolute ${item.pos} flex items-center transition-all duration-1000 ease-out ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          style={{ transitionDelay: `${item.delay}ms` }}
        >
          {/* Connector Line (Simulated) */}
          <div className={`hidden md:block absolute w-16 h-[1px] bg-cyan-400/50 ${item.align === 'left' ? '-right-16 top-1/2' : '-left-16 top-1/2'}`}>
            <div className={`absolute w-1 h-1 bg-cyan-200 rounded-full -top-[1.5px] ${item.align === 'left' ? 'right-0' : 'left-0'}`}></div>
          </div>

          <div className={`flex flex-col ${item.align === 'left' ? 'items-end text-right' : 'items-start text-left'}`}>
            <span className="text-[10px] md:text-xs text-cyan-300 font-mono tracking-wider uppercase mb-0.5 drop-shadow-md bg-black/40 px-1 rounded">
              {item.label}
            </span>
            <div className="flex items-baseline space-x-1">
               <span className="text-xl md:text-2xl font-light text-white drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]">
                 {item.value}%
               </span>
               <div className="h-1 w-12 bg-gray-700 rounded-full overflow-hidden mt-1">
                 <div 
                   className="h-full bg-cyan-400 transition-all duration-1000 ease-out" 
                   style={{ width: animate ? `${item.value}%` : '0%' }}
                 />
               </div>
            </div>
          </div>
        </div>
      ))}

      {/* Bottom Estimated Age */}
      <div 
        className={`absolute bottom-8 left-0 w-full text-center transition-all duration-1000 delay-700 ${animate ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}
      >
        <div className="inline-block bg-black/60 backdrop-blur-md border border-cyan-500/30 px-8 py-4 rounded-xl shadow-[0_0_30px_rgba(0,0,0,0.5)]">
          <p className="text-cyan-400 text-xs font-mono tracking-[0.2em] mb-1">AI DERMATOLOGICKÁ ANALÝZA</p>
          <h2 className="text-3xl md:text-4xl text-white font-sans font-bold tracking-tight">
            ODHADOVANÝ VEK: <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-500">{metrics.estimatedAge}</span>
          </h2>
          <p className="text-gray-400 text-[10px] mt-2 max-w-xs mx-auto leading-tight italic">
            "{summary}"
          </p>
        </div>
      </div>
    </div>
  );
};