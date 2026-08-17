import React from 'react';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from 'recharts';

export const SkillsRadar = ({ skills }) => {
  const s = skills || {};
  const radarData = [
    { skill: 'Passing', value: Number(s.passing) || 85 },
    { skill: 'Dribbling', value: Number(s.dribbling) || 80 },
    { skill: 'Shooting', value: Number(s.shooting) || 75 },
    { skill: 'Pace / Speed', value: Number(s.speed) || 82 },
    { skill: 'Stamina', value: Number(s.stamina) || 85 },
    { skill: 'Tackling', value: Number(s.tackling) || 68 },
    { skill: 'Control', value: Number(s.ballControl) || 80 },
    { skill: 'Vision', value: Number(s.positioning) || 80 },
  ];

  return (
    <div className="w-full h-64 sm:h-72 min-w-[260px]">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="75%" data={radarData}>
          <PolarGrid stroke="#334155" strokeDasharray="3 3" />
          <PolarAngleAxis
            dataKey="skill"
            tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 600 }}
          />
          <PolarRadiusAxis
            angle={30}
            domain={[0, 100]}
            tick={{ fill: '#64748b', fontSize: 9 }}
            axisLine={false}
          />
          <Radar
            name="Skills"
            dataKey="value"
            stroke="#10b981"
            fill="#10b981"
            fillOpacity={0.35}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};
