import Link from 'next/link';
import React from 'react';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-10rem)] text-center animate-in fade-in zoom-in-95 duration-700">
      
      {/* AI Copilot Overlay Simulation */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#39FF14]/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="relative inline-flex items-center rounded-full glass-panel ghost-border px-4 py-1.5 text-label-md text-[#39FF14] mb-10 shadow-[0_0_20px_rgba(57,255,20,0.1)]">
        <span className="flex h-2 w-2 rounded-full bg-[#39FF14] mr-2 motion-safe:animate-pulse health-pulse"></span>
        SYNTHETIC PULSE ACTIVE
      </div>
      
      <h1 className="text-display-lg max-w-5xl text-[#dfe2eb] mb-8 relative z-10">
        Biological Intelligence.<br className="hidden md:block"/>
        <span className="text-[#39FF14] drop-shadow-[0_0_15px_rgba(57,255,20,0.3)]">Optimize Your Output.</span>
      </h1>
      
      <p className="text-body-md text-[#baccb0] mb-12 max-w-2xl relative z-10 text-lg">
        NutriMind transcends standard tracking. Merging high-fidelity data visualization with an atmospheric, context-aware AI core to precisely guide your daily nutrition protocol.
      </p>
      
      <div className="flex flex-col sm:flex-row gap-6 relative z-10 mt-4">
        <Link href="/dashboard" className="btn-primary px-10 py-4 rounded-xl text-title-sm uppercase tracking-wider h-14 flex items-center justify-center">
          Initialize Dashboard
        </Link>
        <Link href="/scanner" className="glass-panel ghost-border text-[#dfe2eb] hover:text-white px-10 py-4 rounded-xl text-title-sm uppercase tracking-wider transition-premium h-14 flex items-center justify-center">
          Launch Scanner
        </Link>
      </div>

      <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl relative z-10">
        {[
          { title: 'Neural Recommendations', icon: '01', desc: 'Contextually aware meal ingestion suggestions driven by real-time time and budget metrics.' },
          { title: 'Habit Recognition', icon: '02', desc: 'Predictive pattern observation mapping positive and negative operational dietary behaviors.' },
          { title: 'Emergency Protocol', icon: '03', desc: 'Instantaneous recovery meal planning for rapid cognitive and physical optimization.' },
        ].map((feature, i) => (
          <div key={i} className="flex flex-col items-start p-8 bg-[#181c22] ghost-border rounded-[2rem] transition-premium hover:-translate-y-2 floating-shadow group">
            <div className="text-display-sm text-[#39FF14]/40 mb-6 font-light group-hover:text-[#39FF14] transition-colors">{feature.icon}</div>
            <h3 className="text-title-sm text-[#dfe2eb] mb-3">{feature.title}</h3>
            <p className="text-body-md text-[#baccb0] text-left">{feature.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
