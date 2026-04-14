'use client';
import React, { useState } from 'react';

export default function FoodScanner() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (event) => {
        setSelectedImage(event.target?.result as string);
        setIsScanning(true);
        setTimeout(() => {
          setIsScanning(false);
          setResult({
            food: "Avocado Toast with Egg",
            calories: 320,
            macros: { protein: 12, carbs: 24, fats: 18 },
            healthierAlternatives: [
              "Substitute sourdough with whole ancient-grain for +2g fiber.",
              "Utilize water-poached egg technique to negate oil lipids."
            ]
          });
        }, 2000);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-12 animate-in fade-in duration-700 pb-20">
      
      <div className="text-center mb-16 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#39FF14]/5 rounded-full blur-[100px] pointer-events-none"></div>
        <h1 className="text-display-lg text-[#dfe2eb] relative z-10">Visual Analysis Scanner</h1>
        <p className="text-body-md text-[#baccb0] mt-4 relative z-10 max-w-xl mx-auto">Upload optical data to run instant neural evaluation of macronutrients and caloric structures.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        
        {/* Upload Area */}
        <div className={`transition-all duration-500 rounded-3xl flex flex-col items-center justify-center p-8 min-h-[500px] relative overflow-hidden group ${selectedImage ? 'ghost-border glass-panel' : 'bg-[#181c22] ghost-border floating-shadow hover:shadow-[0_0_30px_rgba(57,255,20,0.05)]'}`}>
          
          {selectedImage ? (
            <img src={selectedImage} alt="Scanned Food" className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-screen grayscale" />
          ) : null}

          {isScanning && (
            <div className="absolute inset-x-0 h-0.5 bg-[#39FF14] animate-scan z-10 shadow-[0_0_20px_rgba(57,255,20,1)]" style={{ top: '50%' }}></div>
          )}

          <div className="z-20 text-center bg-[#31353c]/80 p-8 rounded-3xl backdrop-blur-md ghost-border shadow-2xl">
             <div className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-6 text-2xl ${isScanning ? 'text-[#39FF14] shadow-[0_0_15px_rgba(57,255,20,0.4)] bg-[#39FF14]/10' : 'text-[#baccb0] bg-[#181c22] ghost-border'}`}>
                {isScanning ? '🔍' : '📸'}
             </div>
             
             <h3 className="text-title-sm text-[#dfe2eb] mb-6 tracking-wide">
               {isScanning ? 'PROCESSING OPTICAL DATA...' : 'AWAITING OPTICAL INPUT'}
             </h3>
             <label className="btn-primary w-full inline-block cursor-pointer px-8 py-3 rounded-xl text-label-md uppercase tracking-wider relative group-hover:scale-105 transition-transform">
                Initiate Upload
                <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} disabled={isScanning} />
             </label>
          </div>
        </div>

        {/* Results Area */}
        <div className="flex flex-col h-full text-left justify-center">
            {result ? (
            <div className="bg-[#181c22] ghost-border rounded-3xl p-10 flex flex-col animate-in slide-in-from-right-8 fade-in floating-shadow relative overflow-hidden">
                <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-[#39FF14]/5 to-transparent pointer-events-none"></div>
                
                <div className="flex items-center gap-4 mb-8 pb-8 border-b border-[#31353c] relative z-10">
                <div className="w-14 h-14 rounded-2xl glass-panel ghost-border flex items-center justify-center text-3xl shadow-[0_0_15px_rgba(57,255,20,0.15)]">✨</div>
                <div>
                    <h2 className="text-display-sm text-[#dfe2eb]">{result.food}</h2>
                    <p className="text-label-md text-[#39FF14] tracking-widest mt-1">ANALYSIS COMPLETE</p>
                </div>
                </div>

                <div className="grid grid-cols-2 gap-6 mb-10 relative z-10">
                <div className="bg-[#1c2026] p-6 rounded-2xl ghost-border text-center flex flex-col justify-center transition-premium hover:-translate-y-1">
                    <div className="text-display-lg text-[#dfe2eb] mb-1 leading-none">{result.calories}</div>
                    <div className="text-label-sm text-[#baccb0] tracking-widest uppercase">Total kcal</div>
                </div>
                <div className="bg-[#1c2026] p-6 rounded-2xl ghost-border flex flex-col justify-center transition-premium hover:-translate-y-1 space-y-3 gap-0">
                    <div className="flex justify-between items-center"><span className="text-label-md text-[#59d8de]">PRTN</span><span className="text-title-sm text-[#dfe2eb]">{result.macros.protein}g</span></div>
                    <div className="flex justify-between items-center"><span className="text-label-md text-[#fff9f5]">CRB</span><span className="text-title-sm text-[#dfe2eb]">{result.macros.carbs}g</span></div>
                    <div className="flex justify-between items-center"><span className="text-label-md text-[#79ff5b]">FAT</span><span className="text-title-sm text-[#dfe2eb]">{result.macros.fats}g</span></div>
                </div>
                </div>

                <div className="relative z-10">
                    <h3 className="text-label-md text-[#baccb0] tracking-widest uppercase mb-4 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#39FF14] shadow-[0_0_5px_rgba(57,255,20,0.8)]"></span>
                        Optimization Protocols
                    </h3>
                    <ul className="space-y-3">
                        {result.healthierAlternatives.map((alt: string, i: number) => (
                        <li key={i} className="p-4 rounded-xl ghost-border bg-[#10141a] text-body-md text-[#baccb0] leading-relaxed">
                            {alt}
                        </li>
                        ))}
                    </ul>
                </div>

                <button className="mt-10 btn-secondary w-full py-4 rounded-xl text-label-md tracking-widest uppercase relative z-10">
                Log Optimal Substrate
                </button>
            </div>
            ) : (
            <div className="bg-[#181c22]/50 ghost-border rounded-3xl flex flex-col items-center justify-center text-[#baccb0] min-h-[500px]">
                <div className="w-16 h-16 rounded-full border border-[#3c4b35] flex items-center justify-center opacity-30 mb-4">
                    <span className="w-2 h-2 rounded-full bg-[#3c4b35]"></span>
                </div>
                <span className="text-label-sm tracking-widest uppercase opacity-50">Data structures will construct here</span>
            </div>
            )}
        </div>

      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes scan {
          0% { top: 0%; box-shadow: 0 0 15px rgba(57,255,20, 0.8), 0 0 40px rgba(57,255,20, 0.4); }
          50% { top: 100%; box-shadow: 0 0 15px rgba(57,255,20, 0.8), 0 0 40px rgba(57,255,20, 0.4); }
          100% { top: 0%; box-shadow: 0 0 15px rgba(57,255,20, 0.8), 0 0 40px rgba(57,255,20, 0.4); }
        }
        .animate-scan { animation: scan 2s cubic-bezier(0.4, 0, 0.2, 1) infinite; }
      `}} />
    </div>
  );
}
