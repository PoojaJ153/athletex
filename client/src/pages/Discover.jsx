import React, { useState, useEffect } from 'react';
import { PlayerCard } from '../components/profile/PlayerCard';
import {
  Search,
  Filter,
  SlidersHorizontal,
  Award,
  UserCheck,
  Eye,
  Users,
  Sparkles,
  CheckCircle,
  X,
  RefreshCw,
} from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export const Discover = () => {
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filter States
  const [roleTab, setRoleTab] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [positionFilter, setPositionFilter] = useState('all');
  const [footFilter, setFootFilter] = useState('all');
  const [minScore, setMinScore] = useState('');
  const [minAge, setMinAge] = useState('');
  const [maxAge, setMaxAge] = useState('');
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  const roles = [
    { key: 'all', label: 'All Talent', icon: Sparkles },
    { key: 'player', label: 'Players', icon: Award },
    { key: 'coach', label: 'Coaches', icon: UserCheck },
    { key: 'scout', label: 'Scouts', icon: Eye },
    { key: 'team', label: 'Clubs & Academies', icon: Users },
  ];

  const positions = [
    'All Positions',
    'Goalkeeper',
    'Center Back',
    'Right Back',
    'Left Back',
    'Defensive Midfielder',
    'Central Midfielder',
    'Attacking Midfielder',
    'Right Winger',
    'Left Winger',
    'Striker',
    'Forward',
  ];

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (roleTab !== 'all') params.append('role', roleTab);
      if (searchTerm) params.append('search', searchTerm);
      if (positionFilter !== 'all' && positionFilter !== 'All Positions')
        params.append('position', positionFilter);
      if (footFilter !== 'all') params.append('foot', footFilter);
      if (minScore) params.append('minScore', minScore);
      if (minAge) params.append('minAge', minAge);
      if (maxAge) params.append('maxAge', maxAge);
      if (verifiedOnly) params.append('verified', 'true');

      const res = await api.get(`/users?${params.toString()}`);
      if (res.data.success) {
        setUsers(res.data.data);
      }
    } catch (err) {
      console.error('Error discovering users:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [roleTab, positionFilter, footFilter, minScore, verifiedOnly]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchUsers();
  };

  const handleResetFilters = () => {
    setRoleTab('all');
    setSearchTerm('');
    setPositionFilter('all');
    setFootFilter('all');
    setMinScore('');
    setMinAge('');
    setMaxAge('');
    setVerifiedOnly(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 animate-fade-in">
      {/* Header Banner */}
      <div className="space-y-2">
        <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
          GLOBAL TALENT DIRECTORY
        </span>
        <h1 className="text-2xl sm:text-4xl font-black text-white">
          Discover Football Players, Coaches & Scouts
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 max-w-2xl">
          Search and filter verified football athletes, UEFA certified coaches, and professional club scouts.
        </p>
      </div>

      {/* Role Navigation Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-slate-800">
        {roles.map((r) => {
          const Icon = r.icon;
          const isActive = roleTab === r.key;
          return (
            <button
              key={r.key}
              onClick={() => setRoleTab(r.key)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                isActive
                  ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20'
                  : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
              }`}
            >
              <Icon size={15} />
              <span>{r.label}</span>
            </button>
          );
        })}
      </div>

      {/* Search & Filter Controls Bar */}
      <div className="glass-card rounded-2xl p-4 border border-slate-800/80 space-y-3">
        <form onSubmit={handleSearchSubmit} className="flex items-center gap-2">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3.5 top-3 text-slate-500" />
            <input
              type="text"
              placeholder="Search by player name, team, position, or city (e.g. Midfielder, London)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs sm:text-sm text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-md transition-colors"
          >
            Search
          </button>

          <button
            type="button"
            onClick={() => setShowFilters(!showFilters)}
            className={`p-2 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-colors ${
              showFilters
                ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400'
                : 'bg-slate-900 border-slate-800 text-slate-300 hover:text-white'
            }`}
          >
            <SlidersHorizontal size={15} />
            <span className="hidden sm:inline">Filters</span>
          </button>
        </form>

        {/* Expandable Advanced Filters */}
        {showFilters && (
          <div className="pt-3 mt-3 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-4 gap-3 animate-slide-up">
            {/* Position */}
            <div>
              <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                Position
              </label>
              <select
                value={positionFilter}
                onChange={(e) => setPositionFilter(e.target.value)}
                className="w-full px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white"
              >
                {positions.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>

            {/* Preferred Foot */}
            <div>
              <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                Preferred Foot
              </label>
              <select
                value={footFilter}
                onChange={(e) => setFootFilter(e.target.value)}
                className="w-full px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white"
              >
                <option value="all">Any Foot</option>
                <option value="right">Right Foot</option>
                <option value="left">Left Foot</option>
                <option value="both">Both Feet</option>
              </select>
            </div>

            {/* Min AX Score */}
            <div>
              <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                Min. AX Score
              </label>
              <select
                value={minScore}
                onChange={(e) => setMinScore(e.target.value)}
                className="w-full px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white"
              >
                <option value="">All Ratings</option>
                <option value="80">80+ (Good Tier)</option>
                <option value="85">85+ (Elite Tier)</option>
                <option value="90">90+ (Pro Prospect)</option>
              </select>
            </div>

            {/* Verified Toggle & Reset */}
            <div className="flex items-end justify-between gap-2">
              <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-300 pb-2">
                <input
                  type="checkbox"
                  checked={verifiedOnly}
                  onChange={(e) => setVerifiedOnly(e.target.checked)}
                  className="rounded bg-slate-950 border-slate-800 text-emerald-500"
                />
                <span>Verified Only</span>
              </label>

              <button
                type="button"
                onClick={handleResetFilters}
                className="px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-rose-400 flex items-center gap-1"
              >
                <RefreshCw size={12} />
                <span>Reset</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Talent Cards Grid */}
      {loading ? (
        <div className="py-20 text-center space-y-3">
          <div className="w-10 h-10 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs text-slate-400">Discovering football talent...</p>
        </div>
      ) : users.length === 0 ? (
        <div className="glass-card rounded-3xl p-12 text-center border border-slate-800 space-y-3">
          <Award size={40} className="mx-auto text-slate-600" />
          <h3 className="text-lg font-bold text-white">No Profiles Match Your Filters</h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            Try adjusting your search keywords, position tags, or minimum AthleteX performance score.
          </p>
          <button
            onClick={handleResetFilters}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white"
          >
            Clear All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {users.map((u) => (
            <PlayerCard key={u._id} user={u} />
          ))}
        </div>
      )}
    </div>
  );
};
