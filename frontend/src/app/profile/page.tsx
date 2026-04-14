'use client';
import React from 'react';

export default function ProfileSettings() {

  return (
    <div className="max-w-4xl mx-auto space-y-12 animate-in fade-in duration-700 pb-20">

      <div className="relative">
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-[#59d8de]/5 rounded-full blur-[100px] pointer-events-none"></div>
        <h1 className="text-display-lg text-[#dfe2eb] mb-2 relative z-10">Profile<br/>Configuration.</h1>
        <p className="text-body-md text-[#baccb0] relative z-10">Calibrate your biological parameters for optimal AI recommendations.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Profile Card */}
        <div className="bg-[#181c22] ghost-border rounded-3xl p-8 floating-shadow flex flex-col items-center text-center">
          <div className="w-24 h-24 rounded-3xl glass-panel ghost-border flex items-center justify-center text-5xl mb-6 shadow-[0_0_20px_rgba(57,255,20,0.1)]">
            🧬
          </div>
          <h2 className="text-title-sm text-[#dfe2eb] mb-1">Alex Operator</h2>
          <p className="text-label-md text-[#baccb0] tracking-widest uppercase mb-6">Fat Loss Protocol</p>
          <div className="w-full space-y-3">
            <div className="flex justify-between text-body-md"><span className="text-[#baccb0]">Streak</span><span className="text-[#39FF14]">14 days</span></div>
            <div className="flex justify-between text-body-md"><span className="text-[#baccb0]">Meals Logged</span><span className="text-[#dfe2eb]">342</span></div>
            <div className="flex justify-between text-body-md"><span className="text-[#baccb0]">Health Score</span><span className="text-[#39FF14]">89</span></div>
          </div>
        </div>

        {/* Settings Form */}
        <div className="lg:col-span-2 bg-[#181c22] ghost-border rounded-3xl p-10 floating-shadow">
          <h2 className="text-label-sm tracking-widest uppercase text-[#baccb0] mb-8 flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-[#59d8de] shadow-[0_0_8px_rgba(89,216,222,1)]"></span>
            Biological Parameters
          </h2>

          <div className="space-y-6">

            {/* Physical Stats */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: 'Age', value: '28', unit: 'years' },
                { label: 'Weight', value: '78', unit: 'kg' },
                { label: 'Height', value: '178', unit: 'cm' },
              ].map((stat) => (
                <div key={stat.label} className="bg-[#1c2026] rounded-2xl ghost-border p-5">
                  <label className="text-label-sm text-[#baccb0] tracking-widest uppercase block mb-3">{stat.label}</label>
                  <div className="flex items-baseline gap-1">
                    <input
                      type="number"
                      defaultValue={stat.value}
                      className="bg-transparent text-display-sm text-[#dfe2eb] w-full outline-none focus:text-[#39FF14] transition-colors [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                    />
                    <span className="text-label-sm text-[#baccb0] tracking-widest">{stat.unit}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Goal Selection */}
            <div>
              <label className="text-label-sm text-[#baccb0] tracking-widest uppercase block mb-4">Operational Directive</label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: 'Fat Loss', icon: '🔥', active: true },
                  { label: 'Muscle Gain', icon: '💪', active: false },
                  { label: 'Maintenance', icon: '⚖️', active: false },
                ].map((goal) => (
                  <button
                    key={goal.label}
                    className={`p-5 rounded-2xl ghost-border text-center transition-premium ${
                      goal.active
                        ? 'bg-[#39FF14]/10 border-[#39FF14]/30 shadow-[0_0_15px_rgba(57,255,20,0.1)]'
                        : 'bg-[#1c2026] hover:bg-[#31353c]'
                    }`}
                  >
                    <div className="text-2xl mb-2">{goal.icon}</div>
                    <div className={`text-label-md tracking-widest uppercase ${goal.active ? 'text-[#39FF14]' : 'text-[#baccb0]'}`}>{goal.label}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Dietary Preference */}
            <div>
              <label className="text-label-sm text-[#baccb0] tracking-widest uppercase block mb-4">Dietary Classification</label>
              <div className="flex flex-wrap gap-3">
                {['Omnivore', 'Vegetarian', 'Vegan', 'Keto', 'Pescatarian'].map((diet, i) => (
                  <button
                    key={diet}
                    className={`px-5 py-2.5 rounded-xl ghost-border text-label-md tracking-wider uppercase transition-premium ${
                      i === 0
                        ? 'bg-[#04a9af]/20 border-[#59d8de]/30 text-[#59d8de]'
                        : 'bg-[#1c2026] text-[#baccb0] hover:text-[#dfe2eb]'
                    }`}
                  >
                    {diet}
                  </button>
                ))}
              </div>
            </div>

            {/* Calorie Target */}
            <div className="bg-[#1c2026] rounded-2xl ghost-border p-6">
              <label className="text-label-sm text-[#baccb0] tracking-widest uppercase block mb-3">Daily Caloric Budget</label>
              <div className="flex items-baseline gap-2">
                <input
                  type="number"
                  defaultValue="2400"
                  className="bg-transparent text-display-sm text-[#39FF14] w-32 outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                />
                <span className="text-label-md text-[#baccb0] tracking-widest">KCAL / DAY</span>
              </div>
            </div>

            <button className="btn-primary w-full py-4 rounded-xl text-label-md uppercase tracking-widest mt-4">
              Commit Configuration
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
