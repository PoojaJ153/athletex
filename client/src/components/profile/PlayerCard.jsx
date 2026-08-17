import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { VerifiedBadge, AthleteXScoreBadge } from '../common/Badges';
import { MapPin, UserPlus, Check, MessageSquare, ArrowUpRight, Shield, Zap } from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

export const PlayerCard = ({ user, onConnectionSent }) => {
  const { isAuthenticated, user: currentUser } = useAuth();
  const navigate = useNavigate();
  const [connecting, setConnecting] = useState(false);
  const [connectedState, setConnectedState] = useState(false);

  const profile = user.playerProfile || user.coachProfile || user.scoutProfile || user.teamProfile;
  const isPlayer = user.role === 'player';
  const isTeam = user.role === 'team';

  const handleConnect = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    try {
      setConnecting(true);
      const res = await api.post(`/connections/request/${user._id}`);
      if (res.data.success) {
        setConnectedState(true);
        if (onConnectionSent) onConnectionSent(user._id);
      }
    } catch (err) {
      console.error('Connection request error:', err);
    } finally {
      setConnecting(false);
    }
  };

  const handleMessage = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    navigate(`/messages?user=${user._id}`);
  };

  return (
    <div className="glass-card rounded-2xl overflow-hidden glass-card-hover border border-slate-800/80 flex flex-col justify-between group">
      <div>
        {/* Cover / Header Accent */}
        <div className="h-20 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 relative p-3 flex justify-between items-start">
          <span className="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded-full bg-slate-950/80 text-emerald-400 border border-emerald-500/20">
            {user.role}
          </span>
          {isPlayer && profile?.performanceScore && (
            <AthleteXScoreBadge score={profile.performanceScore} size="sm" />
          )}
        </div>

        {/* Profile Avatar & Details */}
        <div className="px-4 pb-4 -mt-10">
          <div className="relative inline-block">
            <img
              src={user.profileImage || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'}
              alt={user.name}
              className="w-16 h-16 rounded-2xl object-cover border-2 border-slate-900 shadow-xl bg-slate-800"
            />
            {user.isVerified && (
              <div className="absolute -bottom-1 -right-1 bg-slate-950 rounded-full p-0.5">
                <VerifiedBadge size={16} />
              </div>
            )}
          </div>

          <div className="mt-3">
            <Link
              to={`/profile/${user._id}`}
              className="font-bold text-base text-white hover:text-emerald-400 transition-colors flex items-center gap-1.5"
            >
              <span>{user.name}</span>
            </Link>

            <p className="text-xs font-semibold text-emerald-400 mt-0.5 line-clamp-1">
              {isPlayer
                ? `${profile?.position || 'Player'} • ${profile?.currentTeam || 'Free Agent'}`
                : user.headline || profile?.specialization || `${user.role.toUpperCase()}`}
            </p>

            <div className="flex items-center gap-1 text-[11px] text-slate-400 mt-1.5">
              <MapPin size={12} className="text-slate-400" />
              <span>{user.location || 'United Kingdom'}</span>
            </div>
          </div>

          {/* Quick Metrics (Player specific) */}
          {isPlayer && profile && (
            <div className="mt-3 pt-3 border-t border-slate-800/80 grid grid-cols-3 gap-1 text-center bg-slate-950/40 rounded-xl p-2">
              <div>
                <span className="block text-[10px] uppercase font-bold text-slate-400">Age</span>
                <span className="text-xs font-bold text-white">{profile.age || 20}</span>
              </div>
              <div>
                <span className="block text-[10px] uppercase font-bold text-slate-400">Foot</span>
                <span className="text-xs font-bold text-white">{profile.preferredFoot || 'Right'}</span>
              </div>
              <div>
                <span className="block text-[10px] uppercase font-bold text-slate-400">G/A</span>
                <span className="text-xs font-bold text-emerald-400">
                  {(profile.statistics?.goals || 0) + (profile.statistics?.assists || 0)}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="p-3 pt-0 border-t border-slate-800/40 mt-2 flex items-center gap-2">
        <Link
          to={`/profile/${user._id}`}
          className="flex-1 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700/60 text-xs font-semibold text-slate-200 text-center transition-all flex items-center justify-center gap-1"
        >
          <span>Portfolio</span>
          <ArrowUpRight size={13} />
        </Link>

        {currentUser?._id !== user._id && (
          <>
            <button
              onClick={handleConnect}
              disabled={connecting || connectedState}
              className={`p-2 rounded-xl border text-xs font-semibold transition-all ${
                connectedState
                  ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400'
                  : 'bg-emerald-500 hover:bg-emerald-400 border-emerald-400 text-slate-950 font-bold active:scale-95'
              }`}
              title={connectedState ? 'Request Pending' : 'Connect'}
            >
              {connectedState ? <Check size={16} /> : <UserPlus size={16} />}
            </button>

            <button
              onClick={handleMessage}
              className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white transition-all"
              title="Message"
            >
              <MessageSquare size={16} />
            </button>
          </>
        )}
      </div>
    </div>
  );
};
