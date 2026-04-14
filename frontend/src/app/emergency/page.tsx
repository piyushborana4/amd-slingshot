'use client';
import React, { useState } from 'react';

export default function EmergencyMode() {
  const [activated, setActivated] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleActivate = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setActivated(true);
    }, 2500);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-12 animate-in fade-in duration-700 pb-20 flex flex-col items-center min-h-[calc(100vh-10rem)]">

      {/* Ambient glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#39FF14]/8 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="text-center mb-4 relative z-10 mt-8">
        <h1 className="text-display-lg text-[#dfe2eb] mb-4">Emergency<br/>Protocol.</h1>
        <p className="text-body-md text-[#baccb0] max-w-lg mx-auto">
          Instant neural analysis. One action yields your optimal substrate based on current temporal state, last ingested sequence, and operational goals.
        </p>
      </div>

      {!activated ? (
        <div className="flex flex-col items-center gap-12 relative z-10 flex-1 justify-center">

          {/* The Big Button */}
          <button
            onClick={handleActivate}
            disabled={loading}
            className={`relative group w-64 h-64 rounded-full flex items-center justify-center transition-all duration-700 ${
              loading
                ? 'bg-[#39FF14]/20 shadow-[0_0_60px_rgba(57,255,20,0.4)] scale-95'
                : 'bg-[#181c22] ghost-border hover:bg-[#39FF14]/10 hover:shadow-[0_0_80px_rgba(57,255,20,0.3)] hover:scale-105 active:scale-95'
            }`}
          >
            {/* Outer ring animation */}
            <div className={`absolute inset-0 rounded-full border-2 ${loading ? 'border-[#39FF14] animate-spin' : 'border-[#3c4b35]/20 group-hover:border-[#39FF14]/40'} transition-colors`} style={loading ? { animationDuration: '2s' } : {}}></div>

            {/* Inner content */}
            <div className="text-center">
              {loading ? (
                <>
                  <div className="text-4xl mb-3 animate-pulse">⚡</div>
                  <span className="text-label-md text-[#39FF14] tracking-widest uppercase animate-pulse">Analyzing...</span>
                </>
              ) : (
                <>
                  <div className="text-5xl mb-3 group-hover:drop-shadow-[0_0_15px_rgba(57,255,20,0.6)] transition-all">⚡</div>
                  <span className="text-label-md text-[#baccb0] tracking-widest uppercase group-hover:text-[#39FF14] transition-colors">WHAT SHOULD<br/>I EAT NOW?</span>
                </>
              )}
            </div>
          </button>

          <div className="text-center space-y-2">
            <p className="text-label-sm text-[#baccb0] tracking-widest uppercase">Context signals active</p>
            <div className="flex items-center gap-6 justify-center text-label-md text-[#baccb0]">
              <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-[#39FF14] shadow-[0_0_5px_rgba(57,255,20,0.8)]"></span> Time</span>
              <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-[#59d8de] shadow-[0_0_5px_rgba(89,216,222,0.8)]"></span> Last Meal</span>
              <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-[#fff9f5] shadow-[0_0_5px_rgba(255,249,245,0.8)]"></span> Goals</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="w-full max-w-3xl relative z-10 space-y-8 animate-in slide-in-from-bottom-8 fade-in duration-700">

          {/* Result Header */}
          <div className="bg-[#181c22] ghost-border rounded-3xl p-10 floating-shadow relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#39FF14] to-transparent"></div>

            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 rounded-2xl bg-[#39FF14]/10 border border-[#39FF14]/30 flex items-center justify-center text-2xl shadow-[0_0_15px_rgba(57,255,20,0.2)]">🧬</div>
              <div>
                <h2 className="text-display-sm text-[#dfe2eb]">Grilled Chicken Wrap</h2>
                <p className="text-label-md text-[#39FF14] tracking-widest mt-1">OPTIMAL MATCH • 94% CONFIDENCE</p>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-4 mb-8">
              {[
                { label: 'KCAL', value: '420', color: '#39FF14' },
                { label: 'PRTN', value: '35g', color: '#59d8de' },
                { label: 'CRB', value: '38g', color: '#fff9f5' },
                { label: 'FAT', value: '14g', color: '#79ff5b' },
              ].map((macro, i) => (
                <div key={i} className="bg-[#1c2026] ghost-border rounded-2xl p-4 text-center transition-premium hover:-translate-y-1">
                  <div className="text-title-sm text-[#dfe2eb]">{macro.value}</div>
                  <div className="text-label-sm tracking-widest mt-1" style={{ color: macro.color }}>{macro.label}</div>
                </div>
              ))}
            </div>

            <div className="bg-[#1c2026] ghost-border rounded-2xl p-6">
              <h3 className="text-label-sm text-[#baccb0] tracking-widest uppercase mb-3 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#59d8de] shadow-[0_0_5px_rgba(89,216,222,0.8)]"></span>
                REASONING CHAIN
              </h3>
              <p className="text-body-md text-[#baccb0] leading-relaxed">
                Based on your current temporal index (15:45 T), your last ingestion 4.5 hours ago (breakfast at 11:15 T), and your fat-loss protocol requiring a caloric deficit — a high-protein, moderate-carb wrap provides sustained energy without excessive caloric load. This meal fits within your remaining 950 kcal budget for today.
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-4">
            <button className="btn-primary flex-1 py-4 rounded-xl text-label-md uppercase tracking-widest">
              Log This Substrate
            </button>
            <button
              onClick={() => { setActivated(false); }}
              className="glass-panel ghost-border flex-1 py-4 rounded-xl text-label-md uppercase tracking-widest text-[#dfe2eb] hover:text-white transition-premium"
            >
              Re-Analyze
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
