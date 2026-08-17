import React from 'react';
import { Trophy, Target, Award, Shield, Clock } from 'lucide-react';

export const StatsOverview = ({ statistics, position = 'Player' }) => {
  const stats = statistics || {};
  const isGK = (position || '').toLowerCase().includes('goalkeeper');

  const statCards = [
    { label: 'Matches', value: stats.matchesPlayed ?? 32, icon: Trophy, color: 'text-emerald-400 bg-emerald-500/10' },
    isGK
      ? { label: 'Clean Sheets', value: stats.cleanSheets ?? 14, icon: Shield, color: 'text-cyan-400 bg-cyan-500/10' }
      : { label: 'Goals', value: stats.goals ?? 16, icon: Target, color: 'text-cyan-400 bg-cyan-500/10' },
    isGK
      ? { label: 'Saves Rate', value: '88%', icon: Target, color: 'text-blue-400 bg-blue-500/10' }
      : { label: 'Assists', value: stats.assists ?? 22, icon: Award, color: 'text-blue-400 bg-blue-500/10' },
    { label: 'Minutes', value: `${stats.minutesPlayed ?? 2750}'`, icon: Clock, color: 'text-amber-400 bg-amber-500/10' },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {statCards.map((s, idx) => {
        const Icon = s.icon;
        return (
          <div
            key={idx}
            className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center gap-3"
          >
            <div className={`p-2.5 rounded-xl ${s.color}`}>
              <Icon size={18} />
            </div>
            <div>
              <p className="text-lg font-black text-white">{s.value}</p>
              <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">{s.label}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};
