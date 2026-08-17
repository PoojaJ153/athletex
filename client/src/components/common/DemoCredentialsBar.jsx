import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Shield, Award, Eye, Users, UserCheck, Loader2 } from 'lucide-react';

export const DemoCredentialsBar = ({ onLoginSuccess }) => {
  const { quickDemoLogin } = useAuth();
  const navigate = useNavigate();
  const [loggingInRole, setLoggingInRole] = useState(null);

  const demoButtons = [
    { key: 'player', label: 'Player Demo', sub: 'Marcus Silva (CAM)', icon: Award, color: 'hover:border-emerald-500 hover:text-emerald-400 border-emerald-500/30 bg-emerald-500/5' },
    { key: 'coach', label: 'Coach Demo', sub: 'Roberto Mancini (UEFA)', icon: UserCheck, color: 'hover:border-cyan-500 hover:text-cyan-400 border-cyan-500/30 bg-cyan-500/5' },
    { key: 'scout', label: 'Scout Demo', sub: 'Jean-Paul Dupont', icon: Eye, color: 'hover:border-blue-500 hover:text-blue-400 border-blue-500/30 bg-blue-500/5' },
    { key: 'team', label: 'Club Demo', sub: 'Metro City FC', icon: Users, color: 'hover:border-purple-500 hover:text-purple-400 border-purple-500/30 bg-purple-500/5' },
    { key: 'admin', label: 'Admin Demo', sub: 'Compliance Suite', icon: Shield, color: 'hover:border-rose-500 hover:text-rose-400 border-rose-500/30 bg-rose-500/5' },
  ];

  const handleQuickLogin = async (key) => {
    try {
      setLoggingInRole(key);
      const res = await quickDemoLogin(key);
      if (res.success) {
        if (onLoginSuccess) {
          onLoginSuccess(res.user);
        } else {
          if (res.user?.role === 'admin') {
            navigate('/admin');
          } else {
            navigate('/dashboard');
          }
        }
      } else {
        alert(res.message || 'Login failed');
      }
    } catch (err) {
      console.error('Demo login error:', err);
    } finally {
      setLoggingInRole(null);
    }
  };

  return (
    <div className="w-full bg-slate-900/90 backdrop-blur border border-slate-800 rounded-2xl p-4 my-3 shadow-xl">
      <div className="flex items-center justify-between mb-2.5">
        <div className="flex items-center gap-2">
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
          <span className="text-xs font-black uppercase tracking-wider text-emerald-400">
            1-Click Instant Demo Login Bar
          </span>
        </div>
        <span className="text-[11px] text-slate-400 font-semibold">Click any role to enter instantly</span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
        {demoButtons.map((btn) => {
          const Icon = btn.icon;
          const isLoading = loggingInRole === btn.key;
          return (
            <button
              key={btn.key}
              type="button"
              disabled={!!loggingInRole}
              onClick={() => handleQuickLogin(btn.key)}
              className={`flex flex-col items-start p-2.5 rounded-xl border transition-all text-left active:scale-95 group relative ${btn.color}`}
            >
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-200 group-hover:text-white">
                {isLoading ? (
                  <Loader2 size={14} className="animate-spin text-emerald-400" />
                ) : (
                  <Icon size={14} className="text-slate-400 group-hover:text-current" />
                )}
                <span>{btn.label}</span>
              </div>
              <span className="text-[11px] text-slate-400 truncate w-full mt-0.5">{btn.sub}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
