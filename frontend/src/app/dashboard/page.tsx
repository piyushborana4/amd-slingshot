import React from 'react';

function CircularProgress({ value, label, sublabel }: { value: number, label: string, sublabel?: string }) {
  const radius = 35;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (value / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center relative">
      <svg className="transform -rotate-90 w-24 h-24">
        <circle cx="48" cy="48" r={radius} stroke="currentColor" strokeWidth="6" fill="transparent" className="text-[#10141a]" />
        <circle
          cx="48" cy="48" r={radius} stroke="currentColor" strokeWidth="6" fill="transparent"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          className="text-[#39FF14] transition-all duration-1000 ease-out"
          style={{ filter: "drop-shadow(0 0 8px rgba(57,255,20,0.4))" }}
        />
      </svg>
      <div className="absolute flex flex-col items-center justify-center text-center">
        <span className="text-title-sm text-[#dfe2eb]">{label}</span>
      </div>
    </div>
  );
}

export default function Dashboard() {
  return (
    <div className="max-w-7xl mx-auto space-y-12 animate-in fade-in duration-700 pb-20">
      
      <div className="flex justify-between items-end mb-8 relative z-10">
        <div>
          <h1 className="text-display-sm text-[#dfe2eb] mb-2">System Initialized, Alex.</h1>
          <p className="text-body-md text-[#baccb0]">Biological protocol operating at nominal parameters.</p>
        </div>
        <button className="btn-primary px-8 py-3 rounded-xl flex items-center gap-3">
          <span className="text-xl">⚡</span>
          Emergency Protocol
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Calorie Intake vs Goal */}
        <div className="bg-[#181c22] ghost-border rounded-3xl p-8 flex items-center justify-between floating-shadow">
          <div>
            <h2 className="text-label-sm text-[#baccb0] mb-4">ENERGY INGESTION</h2>
            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-display-lg text-[#dfe2eb]">1,850</span>
              <span className="text-body-md text-[#baccb0]">/ 2,400 kcal</span>
            </div>
            <p className="text-label-md text-[#79ff5b]">Optimal trajectory</p>
          </div>
          <CircularProgress value={77} label="77%" />
        </div>

        {/* Health Score */}
        <div className="bg-[#181c22] ghost-border rounded-3xl p-8 flex items-center justify-between floating-shadow">
          <div>
            <h2 className="text-label-sm text-[#baccb0] mb-4">SYNTHETIC PULSE SCORE</h2>
            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-display-lg text-[#39FF14] drop-shadow-[0_0_12px_rgba(57,255,20,0.4)]">89</span>
              <span className="text-body-md text-[#baccb0]">/ 100</span>
            </div>
            <p className="text-label-md text-[#baccb0] hover:text-[#39FF14] cursor-pointer transition-colors">Access metrics base →</p>
          </div>
          <div className="w-16 h-16 rounded-2xl glass-panel ghost-border flex items-center justify-center text-3xl">
            🧬
          </div>
        </div>

        {/* Macronutrients */}
        <div className="bg-[#181c22] ghost-border rounded-3xl p-8 floating-shadow flex flex-col justify-center">
          <h2 className="text-label-sm text-[#baccb0] mb-6">MACRONUTRIENT ALLOCATION</h2>
          <div className="space-y-5">
            <div>
              <div className="flex justify-between text-label-md mb-2"><span className="text-[#59d8de]">Protein</span><span className="text-[#dfe2eb]">120g <span className="text-[#baccb0]">/ 150g</span></span></div>
              <div className="h-1.5 w-full bg-[#31353c] rounded-full overflow-hidden"><div className="h-full bg-[#59d8de] w-4/5 shadow-[0_0_8px_rgba(89,216,222,0.6)]"></div></div>
            </div>
            <div>
              <div className="flex justify-between text-label-md mb-2"><span className="text-[#fff9f5]">Carbohydrates</span><span className="text-[#dfe2eb]">180g <span className="text-[#baccb0]">/ 250g</span></span></div>
              <div className="h-1.5 w-full bg-[#31353c] rounded-full overflow-hidden"><div className="h-full bg-[#fff9f5] w-[72%] shadow-[0_0_8px_rgba(255,249,245,0.6)]"></div></div>
            </div>
            <div>
              <div className="flex justify-between text-label-md mb-2"><span className="text-[#39FF14]">Fats</span><span className="text-[#dfe2eb]">55g <span className="text-[#baccb0]">/ 70g</span></span></div>
              <div className="h-1.5 w-full bg-[#31353c] rounded-full overflow-hidden"><div className="h-full bg-[#39FF14] w-[78%] shadow-[0_0_8px_rgba(57,255,20,0.6)]"></div></div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Meal Timeline */}
        <div className="lg:col-span-2 bg-[#181c22] ghost-border rounded-3xl p-8 floating-shadow">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-title-sm text-[#dfe2eb] uppercase tracking-wider">Operational Timeline</h2>
            <button className="text-label-md text-[#39FF14] hover:text-[#79ff5b] transition-colors tracking-wider uppercase">Log Sequence +</button>
          </div>
          
          <div className="space-y-8 relative before:absolute before:inset-0 before:ml-[1.4rem] before:-translate-x-px before:h-full before:w-[2px] before:bg-gradient-to-b before:from-[#31353c] before:via-[#39FF14] before:to-[#31353c]">
            
            {/* Breakfast */}
            <div className="relative flex items-start gap-6 group">
              <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-[#1c2026] ghost-border text-[#baccb0] shrink-0 shadow-lg z-10 transition-premium">☕</div>
              <div className="flex-1 p-6 rounded-2xl bg-[#1c2026] ghost-border transition-premium">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-title-sm text-[#dfe2eb]">Initial Phase (Breakfast)</span>
                  <span className="text-label-md text-[#baccb0]">08:30 T</span>
                </div>
                <p className="text-body-md text-[#baccb0] mb-3">Oatmeal formulation with antioxidizing berries and protein isolate.</p>
                <div className="text-label-sm text-[#2ae500]">LOGGED: 450 KCAL</div>
              </div>
            </div>
            
            {/* Lunch */}
            <div className="relative flex items-start gap-6 group">
              <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-[#39FF14]/10 text-[#39FF14] shrink-0 z-10 shadow-[0_0_15px_rgba(57,255,20,0.2)] border border-[#39FF14]/30">🥗</div>
              <div className="flex-1 p-6 rounded-2xl glass-panel border border-[#39FF14]/20 transition-premium">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-title-sm text-[#dfe2eb]">Secondary Phase (Lunch)</span>
                  <span className="text-label-md text-[#39FF14] font-bold animate-pulse">UPCOMING (13:00 T)</span>
                </div>
                <p className="text-body-md text-[#dfe2eb] mb-3">Grilled avian protein array with essential lipid dressing.</p>
                <div className="text-label-sm text-[#baccb0]">TARGET: ~600 KCAL</div>
              </div>
            </div>
            
            {/* Dinner */}
            <div className="relative flex items-start gap-6 group opacity-50 hover:opacity-100 transition-opacity">
              <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-[#10141a] ghost-border text-[#baccb0] shrink-0 z-10">🥩</div>
              <div className="flex-1 p-6 rounded-2xl bg-[#1c2026] ghost-border transition-premium">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-title-sm text-[#dfe2eb]">Termination Phase (Dinner)</span>
                  <span className="text-label-md text-[#baccb0]">19:00 T</span>
                </div>
                <p className="text-body-md text-[#baccb0]">Sequence undefined.</p>
              </div>
            </div>
          </div>
        </div>

        {/* AI Copilot Overlay Simulation Panel */}
        <div className="glass-panel ghost-border rounded-3xl p-8 flex flex-col relative overflow-hidden floating-shadow">
          
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#04a9af]/10 rounded-full blur-[80px] pointer-events-none"></div>

          <div className="flex items-center gap-3 mb-8 relative z-10">
            <span className="w-2 h-2 rounded-full bg-[#59d8de] shadow-[0_0_10px_rgba(89,216,222,0.8)] motion-safe:animate-pulse"></span>
            <h2 className="text-title-sm text-[#dfe2eb] uppercase tracking-wider">AI Copilot Analysis</h2>
          </div>
          
          <div className="flex-1 space-y-4 relative z-10">
            <div className="bg-[#1c2026] p-5 rounded-2xl ghost-border">
              <p className="text-body-md text-[#dfe2eb] mb-4 leading-relaxed">Based on your recent muscular exertion, increasing your secondary phase (lunch) protein ingestion by 20g will optimize recovery.</p>
              <button className="text-[#59d8de] hover:text-[#79f5fb] text-label-md transition-colors uppercase">Accept Sequence</button>
            </div>
            
            <div className="bg-[#1c2026] p-5 rounded-2xl ghost-border">
              <p className="text-body-md text-[#dfe2eb] mb-4 leading-relaxed">Predictive models indicate a 94% probability of sugar craving at 15:00 T. Preparing a high-protein Greek yogurt alternative is recommended to mitigate insulin spikes.</p>
              <button className="text-[#59d8de] hover:text-[#79f5fb] text-label-md transition-colors uppercase">Queue Preparation</button>
            </div>
          </div>
          
        </div>

      </div>
    </div>
  );
}
