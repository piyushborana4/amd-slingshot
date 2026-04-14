import React from 'react';

export default function Insights() {
  return (
    <div className="max-w-7xl mx-auto space-y-12 animate-in fade-in duration-700 pb-20">
      
      <div className="flex justify-between items-end mb-10 relative">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#39FF14]/5 rounded-full blur-[100px] pointer-events-none"></div>
        <div>
          <h1 className="text-display-lg text-[#dfe2eb] leading-tight mb-2 relative z-10">Neural <br/>Pattern Analysis.</h1>
          <p className="text-body-md text-[#baccb0] relative z-10">Continuous telemetry of your dietary behavior.</p>
        </div>
        <div className="bg-[#181c22] ghost-border px-6 py-4 rounded-2xl flex items-center gap-4 floating-shadow relative z-10">
          <div className="w-12 h-12 rounded-xl bg-[#31353c] ghost-border flex items-center justify-center text-2xl shadow-[inset_0_0_10px_rgba(57,255,20,0.1)]">🔥</div>
          <div>
             <div className="text-label-sm text-[#baccb0] tracking-widest uppercase mb-1">OPERATIONAL STREAK</div>
             <div className="text-title-sm text-[#39FF14] drop-shadow-[0_0_8px_rgba(57,255,20,0.4)]">14 Cycles</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        
        {/* Habit Intelligence Engine */}
        <div className="lg:col-span-3 bg-[#181c22] ghost-border rounded-3xl p-10 floating-shadow flex flex-col">
          <h2 className="text-label-sm tracking-widest uppercase text-[#baccb0] mb-8 flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-[#39FF14] shadow-[0_0_8px_rgba(57,255,20,1)]"></span>
            Behavioral Matrices Match
          </h2>
          
          <div className="space-y-6 flex-1">
            {/* Warning Pattern */}
            <div className="glass-panel border border-[#93000a] rounded-2xl p-6 flex gap-6 items-start relative overflow-hidden group hover:bg-[#93000a]/10 transition-colors">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#ffb4ab]"></div>
              <div className="w-12 h-12 rounded-xl bg-[#93000a]/30 border border-[#ffb4ab]/30 flex items-center justify-center text-xl shrink-0">⚠️</div>
              <div>
                <h3 className="text-title-sm text-[#ffdad6] mb-2">Late-Night Substrate Ingestion</h3>
                <p className="text-body-md text-[#ffdad6]/70 leading-relaxed mb-4">Telemetry indicates heavy caloric loads ingested post-22:00 T on 3 recent cycles. This directly inhibits REM sleep architecture and fat oxidation.</p>
                <button className="text-label-sm uppercase tracking-widest text-[#ffb4ab] hover:text-white transition-colors">Initiate Alternatives Protocol →</button>
              </div>
            </div>

            {/* Success Pattern */}
            <div className="bg-[#1c2026] ghost-border rounded-2xl p-6 flex gap-6 items-start">
              <div className="w-12 h-12 rounded-xl bg-[#39FF14]/10 border border-[#39FF14]/30 flex items-center justify-center text-xl shrink-0">📈</div>
              <div>
                <h3 className="text-title-sm text-[#79ff5b] mb-2">Amino Acid Stabilization</h3>
                <p className="text-body-md text-[#baccb0] leading-relaxed">Protein allocation has remained within 5% variance of the 150g target for 5 consecutive planetary cycles. Optimal for muscular hypertrophy.</p>
              </div>
            </div>
            
            {/* AI Suggestion */}
            <div className="bg-[#1c2026] ghost-border rounded-2xl p-6 flex gap-6 items-start">
               <div className="w-12 h-12 rounded-xl bg-[#04a9af]/10 border border-[#04a9af]/30 flex items-center justify-center text-xl shrink-0 shadow-[inset_0_0_10px_rgba(4,169,175,0.2)]">💡</div>
               <div>
                  <h3 className="text-title-sm text-[#59d8de] mb-2">Neural Recommendation</h3>
                  <p className="text-body-md text-[#baccb0] leading-relaxed mb-4">Substituting the 15:00 T refined sucrose with lipid/fiber nodes (almonds) will mitigate insulin spikes and sustain cognitive output.</p>
               </div>
            </div>
          </div>
        </div>

        {/* Weekly Report Generator */}
        <div className="lg:col-span-2 glass-panel ghost-border rounded-3xl p-10 flex flex-col justify-between floating-shadow relative overflow-hidden">
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#59d8de]/10 rounded-full blur-[80px] pointer-events-none"></div>

          <div className="relative z-10">
             <h2 className="text-title-sm text-[#dfe2eb] mb-4 flex items-center gap-3">
               <span className="text-2xl text-[#39FF14]">📄</span> Document Synthesis
             </h2>
             <p className="text-body-md text-[#baccb0] mb-8 leading-relaxed">Compile your operational data into a high-density, portable PDF manifest. Includes macro variances, strict behavioral audits, and intelligence briefs.</p>
             
             <div className="bg-[#31353c]/50 p-5 rounded-2xl ghost-border flex items-center justify-between mb-8 transition-premium hover:bg-[#31353c] cursor-pointer group">
                <div className="flex items-center gap-4">
                   <div className="w-10 h-10 rounded-lg bg-[#181c22] ghost-border flex items-center justify-center text-[#79ff5b] group-hover:shadow-[0_0_10px_rgba(57,255,20,0.2)] transition-shadow">📥</div>
                   <div>
                      <div className="text-label-md text-[#dfe2eb] uppercase tracking-wider mb-1">Cycle 42 Manifest</div>
                      <div className="text-label-sm text-[#baccb0] tracking-widest">PDF • 2.4 MB</div>
                   </div>
                </div>
                <div className="text-label-md text-[#59d8de] uppercase opacity-0 group-hover:opacity-100 transition-opacity">Preview</div>
             </div>
          </div>
          
          <button className="btn-primary w-full py-4 rounded-xl text-label-md uppercase tracking-widest relative z-10">
            Generate Document
          </button>
        </div>

      </div>
    </div>
  );
}
