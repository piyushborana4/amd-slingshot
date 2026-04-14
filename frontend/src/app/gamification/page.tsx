import React from 'react';

export default function Gamification() {
  const achievements = [
    { icon: '🔥', title: 'Flame Keeper', desc: '14-day streak maintaining calorie goals.', earned: true, rarity: 'EPIC' },
    { icon: '🥗', title: 'Leafy Legend', desc: 'Logged 50 salad-based meals.', earned: true, rarity: 'RARE' },
    { icon: '💪', title: 'Protein Machine', desc: 'Hit protein target 30 days in a row.', earned: true, rarity: 'LEGENDARY' },
    { icon: '🧠', title: 'Mind Over Meal', desc: 'Followed AI recommendations 20 times.', earned: false, rarity: 'UNCOMMON', progress: 75 },
    { icon: '🌙', title: 'Night Owl Defeated', desc: 'No late-night eating for 7 days straight.', earned: false, rarity: 'RARE', progress: 42 },
    { icon: '📸', title: 'Scanner Pro', desc: 'Scanned 100 food items.', earned: false, rarity: 'EPIC', progress: 23 },
  ];

  const leaderboard = [
    { rank: 1, name: 'A. Patel', points: 12400, avatar: '🧬' },
    { rank: 2, name: 'S. Kim', points: 11850, avatar: '⚡' },
    { rank: 3, name: 'You', points: 10920, avatar: '🏆', isUser: true },
    { rank: 4, name: 'M. Chen', points: 9840, avatar: '🧠' },
    { rank: 5, name: 'L. Silva', points: 8750, avatar: '🥗' },
  ];

  const rarityColors: Record<string, string> = {
    UNCOMMON: '#2ae500',
    RARE: '#59d8de',
    EPIC: '#39FF14',
    LEGENDARY: '#ffb953',
  };

  return (
    <div className="max-w-7xl mx-auto space-y-12 animate-in fade-in duration-700 pb-20">

      <div className="flex justify-between items-end mb-10 relative">
        <div className="absolute -top-20 -left-20 w-80 h-80 bg-[#39FF14]/5 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="relative z-10">
          <h1 className="text-display-lg text-[#dfe2eb] leading-tight mb-2">Achievement<br/>Protocol.</h1>
          <p className="text-body-md text-[#baccb0]">Operational rewards for sustained biological optimization.</p>
        </div>
        <div className="relative z-10 flex items-center gap-6">
          <div className="bg-[#181c22] ghost-border rounded-2xl p-5 text-center floating-shadow">
            <div className="text-display-sm text-[#39FF14] drop-shadow-[0_0_8px_rgba(57,255,20,0.4)]">10,920</div>
            <div className="text-label-sm text-[#baccb0] tracking-widest uppercase mt-1">Total Points</div>
          </div>
          <div className="bg-[#181c22] ghost-border rounded-2xl p-5 text-center floating-shadow">
            <div className="text-display-sm text-[#59d8de]">Rank 3</div>
            <div className="text-label-sm text-[#baccb0] tracking-widest uppercase mt-1">Global</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Achievements Grid */}
        <div className="lg:col-span-2 bg-[#181c22] ghost-border rounded-3xl p-10 floating-shadow">
          <h2 className="text-label-sm tracking-widest uppercase text-[#baccb0] mb-8 flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-[#39FF14] shadow-[0_0_8px_rgba(57,255,20,1)]"></span>
            Achievement Nodes
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {achievements.map((a, i) => (
              <div
                key={i}
                className={`bg-[#1c2026] ghost-border rounded-2xl p-6 flex gap-5 items-start transition-premium hover:-translate-y-1 relative overflow-hidden ${
                  !a.earned ? 'opacity-70' : ''
                }`}
              >
                {a.earned && (
                  <div className="absolute top-0 left-0 w-full h-0.5" style={{ background: `linear-gradient(to right, transparent, ${rarityColors[a.rarity]}, transparent)` }}></div>
                )}
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shrink-0 ${
                    a.earned
                      ? 'glass-panel shadow-lg'
                      : 'bg-[#10141a] ghost-border'
                  }`}
                  style={a.earned ? { boxShadow: `0 0 20px ${rarityColors[a.rarity]}30` } : {}}
                >
                  {a.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="text-title-sm text-[#dfe2eb]">{a.title}</h3>
                    <span className="text-label-sm tracking-widest" style={{ color: rarityColors[a.rarity] }}>{a.rarity}</span>
                  </div>
                  <p className="text-body-md text-[#baccb0] mb-3">{a.desc}</p>
                  {!a.earned && a.progress !== undefined && (
                    <div className="h-1 w-full bg-[#10141a] rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-1000"
                        style={{ width: `${a.progress}%`, backgroundColor: rarityColors[a.rarity], boxShadow: `0 0 8px ${rarityColors[a.rarity]}` }}
                      ></div>
                    </div>
                  )}
                  {a.earned && (
                    <span className="text-label-sm text-[#2ae500] tracking-widest uppercase">✓ Unlocked</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Leaderboard */}
        <div className="glass-panel ghost-border rounded-3xl p-10 floating-shadow relative overflow-hidden flex flex-col">
          <div className="absolute -top-20 -right-20 w-60 h-60 bg-[#59d8de]/8 rounded-full blur-[80px] pointer-events-none"></div>

          <h2 className="text-label-sm tracking-widest uppercase text-[#baccb0] mb-8 flex items-center gap-3 relative z-10">
            <span className="w-2 h-2 rounded-full bg-[#59d8de] shadow-[0_0_8px_rgba(89,216,222,1)]"></span>
            Global Leaderboard
          </h2>

          <div className="space-y-4 flex-1 relative z-10">
            {leaderboard.map((entry) => (
              <div
                key={entry.rank}
                className={`flex items-center gap-4 p-4 rounded-2xl transition-premium ${
                  entry.isUser
                    ? 'bg-[#39FF14]/10 border border-[#39FF14]/20 shadow-[0_0_15px_rgba(57,255,20,0.1)]'
                    : 'bg-[#1c2026] ghost-border hover:bg-[#31353c]'
                }`}
              >
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-label-md font-bold ${
                  entry.rank === 1 ? 'bg-[#ffb953]/20 text-[#ffb953]' :
                  entry.rank === 2 ? 'bg-[#baccb0]/20 text-[#baccb0]' :
                  entry.rank === 3 ? 'bg-[#39FF14]/20 text-[#39FF14]' :
                  'bg-[#10141a] text-[#baccb0]'
                }`}>
                  {entry.rank}
                </div>
                <div className="w-10 h-10 rounded-xl ghost-border bg-[#10141a] flex items-center justify-center text-lg">{entry.avatar}</div>
                <div className="flex-1">
                  <div className={`text-label-md ${entry.isUser ? 'text-[#39FF14]' : 'text-[#dfe2eb]'}`}>{entry.name}</div>
                </div>
                <div className="text-title-sm text-[#dfe2eb]">{entry.points.toLocaleString()}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
