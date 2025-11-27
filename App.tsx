import React, { useState, useRef } from 'react';
import { Camera, Upload, RefreshCcw, Loader2, Sparkles, Eye, EyeOff } from 'lucide-react';
import { ScannerOverlay } from './components/ScannerOverlay';
import { InfographicResult } from './components/InfographicResult';
import { analyzeSkinImage } from './services/geminiService';
import { AppState, SkinAnalysisMetrics } from './types';

function App() {
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [metrics, setMetrics] = useState<SkinAnalysisMetrics | null>(null);
  const [summary, setSummary] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [showOverlay, setShowOverlay] = useState(true);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setImageSrc(result);
        startAnalysis(result);
      };
      reader.readAsDataURL(file);
    }
  };

  const startAnalysis = async (imageData: string) => {
    setErrorMsg(null);
    setAppState(AppState.SCANNING);
    setShowOverlay(true);

    // Run scanning animation for at least 2.5 seconds for dramatic effect
    const scanPromise = new Promise(resolve => setTimeout(resolve, 2500));
    
    // Start API call in parallel
    const analysisPromise = analyzeSkinImage(imageData);

    try {
      setAppState(AppState.ANALYZING); // Update state to show "Processing..." if scan finishes early
      
      const [_, result] = await Promise.all([scanPromise, analysisPromise]);
      
      setMetrics(result.metrics);
      setSummary(result.summary);
      setAppState(AppState.RESULTS);
    } catch (err) {
      console.error(err);
      setErrorMsg("Nepodarilo sa analyzovať obrázok. Skúste jasnejšiu fotku.");
      setAppState(AppState.ERROR);
    }
  };

  const resetApp = () => {
    setAppState(AppState.IDLE);
    setImageSrc(null);
    setMetrics(null);
    setErrorMsg(null);
    setShowOverlay(true);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-cyan-500/30">
      
      {/* Header */}
      <header className="p-4 md:p-6 flex items-center justify-between border-b border-white/10 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center space-x-2">
          <div className="bg-gradient-to-tr from-cyan-500 to-blue-600 p-2 rounded-lg">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-xl font-semibold tracking-tight text-white">
            Derma<span className="text-cyan-400 font-light">Scan AI</span>
          </h1>
        </div>
        {appState !== AppState.IDLE && (
          <button 
            onClick={resetApp}
            className="text-xs font-mono text-cyan-400 hover:text-cyan-300 flex items-center space-x-1 border border-cyan-500/30 px-3 py-1.5 rounded-full transition-colors"
          >
            <RefreshCcw className="w-3 h-3" />
            <span>NOVÝ SKEN</span>
          </button>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow flex flex-col items-center justify-center p-4 relative overflow-hidden">
        
        {/* Background Ambient Light */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyan-900/20 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative w-full max-w-2xl mx-auto z-10 flex flex-col items-center">
          
          {/* Upload State */}
          {appState === AppState.IDLE && (
            <div className="w-full max-w-md bg-slate-900/80 border border-slate-700 rounded-2xl p-8 backdrop-blur shadow-2xl text-center space-y-6 animate-in fade-in zoom-in-95 duration-500">
              <div className="mx-auto w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center border-2 border-slate-600 border-dashed">
                <Camera className="w-10 h-10 text-slate-400" />
              </div>
              <div>
                <h2 className="text-2xl font-bold mb-2">Analýza pleti</h2>
                <p className="text-slate-400 text-sm">Nahrajte jasnú, dobre osvetlenú selfie pre generovanie lekárskej infografiky faktorov starnutia.</p>
              </div>
              
              <div className="grid grid-cols-1 gap-3">
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full py-4 bg-cyan-600 hover:bg-cyan-500 text-white font-semibold rounded-xl transition-all shadow-lg shadow-cyan-900/50 flex items-center justify-center space-x-2 group"
                >
                  <Upload className="w-5 h-5 group-hover:-translate-y-0.5 transition-transform" />
                  <span>Nahrať fotku</span>
                </button>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  className="hidden" 
                  accept="image/*"
                  onChange={handleFileUpload} 
                />
              </div>
              <div className="text-[10px] text-slate-500 uppercase tracking-widest pt-4 border-t border-slate-800">
                Poháňané Gemini 2.5 Vision
              </div>
            </div>
          )}

          {/* Image Display & Analysis Overlay Area */}
          {imageSrc && (
            <div className={`relative inline-block rounded-2xl overflow-hidden shadow-2xl border border-slate-700 bg-black transition-all duration-700 ease-out ${appState === AppState.RESULTS ? 'scale-100' : 'scale-[0.98]'}`}>
              
              {/* The User Image - Max Height constrained, auto width to preserve aspect ratio */}
              <img 
                src={imageSrc} 
                alt="Analysis Subject" 
                className={`block max-h-[75vh] w-auto max-w-full object-contain transition-opacity duration-500 ${appState === AppState.SCANNING ? 'opacity-80 grayscale-[30%]' : 'opacity-100'}`}
              />

              {/* Overlays - absolute inset-0 will match the image dimensions perfectly */}
              <ScannerOverlay active={appState === AppState.SCANNING || appState === AppState.ANALYZING} />
              
              {appState === AppState.RESULTS && metrics && (
                <div className={`absolute inset-0 transition-opacity duration-500 ${showOverlay ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
                   <InfographicResult metrics={metrics} summary={summary} />
                </div>
              )}

              {/* Toggle Overlay Button */}
              {appState === AppState.RESULTS && (
                <button 
                  onClick={() => setShowOverlay(!showOverlay)}
                  className="absolute bottom-4 right-4 z-50 p-3 bg-black/60 hover:bg-black/80 text-cyan-400 rounded-full border border-cyan-500/30 backdrop-blur-md transition-all hover:scale-105 active:scale-95 shadow-lg"
                  title={showOverlay ? "Skryť analýzu (Zobraziť originál)" : "Zobraziť analýzu"}
                >
                  {showOverlay ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              )}

              {/* Loading State Overlay (Processing Phase) */}
              {appState === AppState.ANALYZING && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 backdrop-blur-sm z-50">
                   <Loader2 className="w-12 h-12 text-cyan-400 animate-spin mb-4" />
                   <span className="text-cyan-300 font-mono text-sm tracking-widest animate-pulse">SPRACOVANIE DÁT...</span>
                </div>
              )}

              {/* Error State */}
              {appState === AppState.ERROR && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 backdrop-blur-md z-50 p-6 text-center">
                  <div className="text-red-500 text-5xl mb-4">!</div>
                  <h3 className="text-xl text-white font-bold mb-2">Analýza zlyhala</h3>
                  <p className="text-slate-300 mb-6">{errorMsg}</p>
                  <button onClick={resetApp} className="px-6 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-white text-sm">
                    Skúsiť znova
                  </button>
                </div>
              )}
            </div>
          )}

        </div>
      </main>

      {/* Footer / Legal Disclaimer */}
      <footer className="p-4 text-center">
        <p className="text-[10px] text-slate-600">
          Len na zábavné a estetické účely. Nejde o lekársku diagnózu. 
          <br/>AI analýza generovaná pomocou Google Gemini.
        </p>
      </footer>

      {/* CSS Animations (Injected) */}
      <style>{`
        @keyframes scan-vertical {
          0% { top: -10%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 110%; opacity: 0; }
        }
        .animate-scan-vertical {
          animation: scan-vertical 3s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }
      `}</style>
    </div>
  );
}

export default App;