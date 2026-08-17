import React from 'react';
import { CheckCircle } from 'lucide-react';

export const VerifiedBadge = ({ size = 16, className = '' }) => {
  return (
    <span
      className={`inline-flex items-center text-cyan-400 ${className}`}
      title="AthleteX Verified Profile"
    >
      <CheckCircle size={size} className="fill-cyan-500/20 text-cyan-400" />
    </span>
  );
};

export const AthleteXScoreBadge = ({ score = 80, size = 'md' }) => {
  const numScore = Number(score) || 80;

  const getScoreColor = (val) => {
    if (val >= 88) return 'from-emerald-400 to-teal-500 text-emerald-950 border-emerald-400/50 shadow-emerald-500/20';
    if (val >= 80) return 'from-cyan-400 to-blue-500 text-cyan-950 border-cyan-400/50 shadow-cyan-500/20';
    if (val >= 70) return 'from-amber-400 to-yellow-500 text-amber-950 border-amber-400/50 shadow-amber-500/20';
    return 'from-slate-400 to-slate-500 text-slate-950 border-slate-400/50';
  };

  const isSmall = size === 'sm';
  const isLarge = size === 'lg';

  return (
    <div
      className={`inline-flex items-center gap-1.5 font-bold tracking-tight rounded-full bg-gradient-to-r border shadow-lg ${getScoreColor(
        numScore
      )} ${
        isSmall
          ? 'px-2 py-0.5 text-xs'
          : isLarge
          ? 'px-4 py-1.5 text-base shadow-xl'
          : 'px-3 py-1 text-sm'
      }`}
      title="AthleteX Performance Score"
    >
      <span className="opacity-75 text-[10px] uppercase tracking-wider font-semibold">Score</span>
      <span>{numScore}</span>
    </div>
  );
};
