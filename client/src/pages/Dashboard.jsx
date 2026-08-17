import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { SkillsRadar } from '../components/profile/SkillsRadar';
import { StatsOverview } from '../components/profile/StatsOverview';
import { AthleteXScoreBadge, VerifiedBadge } from '../components/common/Badges';
import { OpportunityCard } from '../components/opportunities/OpportunityCard';
import { ApplicationModal } from '../components/opportunities/ApplicationModal';
import { DemoCredentialsBar } from '../components/common/DemoCredentialsBar';
import {
  Trophy,
  Users,
  Briefcase,
  Eye,
  TrendingUp,
  Award,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle,
  Clock,
  Radio,
  UserCheck,
  Zap,
  Search,
  PlusCircle,
  FileCheck,
  Compass,
} from 'lucide-react';
import api from '../services/api';

export const Dashboard = () => {
  const { user, roleProfile } = useAuth();
  const [recommendedOpportunities, setRecommendedOpportunities] = useState([]);
  const [recommendedUsers, setRecommendedUsers] = useState([]);
  const [myApplications, setMyApplications] = useState([]);
  const [receivedApplications, setReceivedApplications] = useState([]);
  const [selectedOppForApply, setSelectedOppForApply] = useState(null);
  const [loading, setLoading] = useState(true);

  const isPlayer = user?.role === 'player';
  const isCoachOrScout = user?.role === 'coach' || user?.role === 'scout';
  const isTeam = user?.role === 'team';
  const isAdmin = user?.role === 'admin';

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        // 1. Fetch opportunities
        const oppRes = await api.get('/opportunities?limit=4');
        if (oppRes.data.success) {
          setRecommendedOpportunities(oppRes.data.data);
        }

        // 2. Fetch users for discovery
        const usersRes = await api.get('/users?limit=4');
        if (usersRes.data.success) {
          setRecommendedUsers(usersRes.data.data.filter((u) => u._id !== user?._id));
        }

        // 3. Fetch applications
        if (isPlayer) {
          const appRes = await api.get('/applications/my');
          if (appRes.data.success) {
            setMyApplications(appRes.data.data);
          }
        } else {
          const receivedRes = await api.get('/applications/received');
          if (receivedRes.data.success) {
            setReceivedApplications(receivedRes.data.data);
          }
        }
      } catch (err) {
        console.error('Dashboard data fetch error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [user?._id, isPlayer]);

  const completionPct = roleProfile?.profileCompletion || 85;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6 animate-fade-in">
      {/* 1-Click Demo Switcher on Dashboard */}
      <DemoCredentialsBar />

      {/* 1. Welcome Banner Card */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-slate-900 via-slate-900/90 to-emerald-950/40 border border-slate-800 p-6 sm:p-8 shadow-2xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
          <div className="flex items-center gap-4">
            <img
              src={user?.profileImage}
              alt={user?.name}
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-emerald-500/50 shadow-xl bg-slate-800"
            />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-black text-white">
                  Welcome back, {user?.name}!
                </h1>
                {user?.isVerified && <VerifiedBadge size={18} />}
              </div>
              <p className="text-xs sm:text-sm text-emerald-400 font-semibold mt-0.5">
                {user?.headline || `${user?.role?.toUpperCase()} • ${user?.location || 'London, UK'}`}
              </p>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 uppercase">
                  {user?.role} Tier
                </span>
                {isPlayer && roleProfile?.performanceScore && (
                  <AthleteXScoreBadge score={roleProfile.performanceScore} size="sm" />
                )}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to={`/profile/${user?._id}`}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-bold text-white transition-all"
            >
              View Public Portfolio
            </Link>
            <Link
              to={isPlayer ? '/profile/setup' : '/opportunities'}
              className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs shadow-lg shadow-emerald-500/20 active:scale-95 transition-all flex items-center gap-1.5"
            >
              <span>{isPlayer ? 'Edit Skills & Stats' : 'Manage Opportunities'}</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        {/* Profile Completion Bar (Player) */}
        {isPlayer && (
          <div className="mt-6 pt-4 border-t border-slate-800/80">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="font-semibold text-slate-300">
                Profile Completeness: <strong className="text-emerald-400">{completionPct}%</strong>
              </span>
              <Link to="/profile/setup" className="text-emerald-400 hover:underline text-[11px]">
                {completionPct < 100 ? 'Add more skills & video reels →' : 'Profile complete!'}
              </Link>
            </div>
            <div className="w-full h-2 rounded-full bg-slate-950 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400 rounded-full transition-all duration-700"
                style={{ width: `${completionPct}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* 2. Key Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="glass-card rounded-2xl p-4 border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Network</span>
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400">
              <Users size={16} />
            </div>
          </div>
          <p className="text-2xl font-black text-white">18</p>
          <span className="text-[11px] text-emerald-400 font-semibold">+3 connected this week</span>
        </div>

        <div className="glass-card rounded-2xl p-4 border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Profile Views</span>
            <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400">
              <Eye size={16} />
            </div>
          </div>
          <p className="text-2xl font-black text-white">142</p>
          <span className="text-[11px] text-cyan-400 font-semibold">12 Scout impressions</span>
        </div>

        <div className="glass-card rounded-2xl p-4 border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">
              {isPlayer ? 'Applications' : 'Received Candidates'}
            </span>
            <div className="p-2 rounded-xl bg-blue-500/10 text-blue-400">
              <Briefcase size={16} />
            </div>
          </div>
          <p className="text-2xl font-black text-white">
            {isPlayer ? myApplications.length || 1 : receivedApplications.length || 3}
          </p>
          <span className="text-[11px] text-blue-400 font-semibold">
            {isPlayer ? '1 Shortlisted Trial' : 'Active Candidate Submissions'}
          </span>
        </div>

        <div className="glass-card rounded-2xl p-4 border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">AX Score / Rank</span>
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400">
              <TrendingUp size={16} />
            </div>
          </div>
          <p className="text-2xl font-black text-white">
            {isPlayer ? roleProfile?.performanceScore || 89 : 'UEFA Pro'}
          </p>
          <span className="text-[11px] text-amber-400 font-semibold">
            {isPlayer ? 'Top 15% in Midfield' : 'Verified Staff'}
          </span>
        </div>
      </div>

      {/* 3. Player Radar & Match Stats (If Player) */}
      {isPlayer && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 glass-card rounded-3xl p-6 border border-slate-800">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-bold text-base text-white">Tactical Attributes Radar</h3>
                <p className="text-xs text-slate-400">Visual breakdown of key football skills</p>
              </div>
              <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                {roleProfile?.position || 'Attacking Midfielder'}
              </span>
            </div>
            <SkillsRadar skills={roleProfile?.skills} />
          </div>

          <div className="lg:col-span-6 glass-card rounded-3xl p-6 border border-slate-800 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-bold text-base text-white">Season Match Record</h3>
                  <p className="text-xs text-slate-400">Updated competitive statistics</p>
                </div>
                <Link
                  to="/profile/setup"
                  className="text-xs text-emerald-400 font-semibold hover:underline"
                >
                  Update Stats
                </Link>
              </div>

              <StatsOverview
                statistics={roleProfile?.statistics}
                position={roleProfile?.position}
              />

              <div className="mt-5 p-4 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-300">
                  <Zap size={14} className="text-emerald-400" />
                  <span>Playing Style & Tactical Identity</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {roleProfile?.playingStyle || 'Dynamic playmaker with quick acceleration and visionary passing.'}
                </p>
                <div className="flex items-center gap-4 text-[11px] text-slate-400 pt-1">
                  <span>Formation: <strong className="text-white">{roleProfile?.preferredFormation || '4-3-3'}</strong></span>
                  <span>Jersey: <strong className="text-white">#{roleProfile?.jerseyNumber || 10}</strong></span>
                  <span>Foot: <strong className="text-white">{roleProfile?.preferredFoot || 'Both'}</strong></span>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
              <span>AthleteX Performance Score:</span>
              <AthleteXScoreBadge score={roleProfile?.performanceScore || 89} size="md" />
            </div>
          </div>
        </div>
      )}

      {/* 3b. Coach / Scout / Team Command Center (If non-player) */}
      {!isPlayer && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 glass-card rounded-3xl p-6 border border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-base text-white">Talent Sourcing & Scouting Shortcuts</h3>
                <p className="text-xs text-slate-400">Filter candidate pool by specific football positions</p>
              </div>
              <Link to="/discover" className="text-xs text-emerald-400 font-semibold hover:underline">
                Full Directory →
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <Link
                to="/discover?position=Midfielder"
                className="p-3 rounded-2xl bg-slate-950/80 border border-slate-800 hover:border-emerald-500/40 text-center transition-all group"
              >
                <span className="block text-xs font-bold text-white group-hover:text-emerald-400">Midfielders</span>
                <span className="text-[10px] text-slate-400">Playmakers & Anchors</span>
              </Link>
              <Link
                to="/discover?position=Striker"
                className="p-3 rounded-2xl bg-slate-950/80 border border-slate-800 hover:border-cyan-500/40 text-center transition-all group"
              >
                <span className="block text-xs font-bold text-white group-hover:text-cyan-400">Strikers</span>
                <span className="text-[10px] text-slate-400">Target Men & Finishers</span>
              </Link>
              <Link
                to="/discover?position=Center Back"
                className="p-3 rounded-2xl bg-slate-950/80 border border-slate-800 hover:border-blue-500/40 text-center transition-all group"
              >
                <span className="block text-xs font-bold text-white group-hover:text-blue-400">Defenders</span>
                <span className="text-[10px] text-slate-400">Center Backs & Fullbacks</span>
              </Link>
              <Link
                to="/discover?position=Goalkeeper"
                className="p-3 rounded-2xl bg-slate-950/80 border border-slate-800 hover:border-amber-500/40 text-center transition-all group"
              >
                <span className="block text-xs font-bold text-white group-hover:text-amber-400">Goalkeepers</span>
                <span className="text-[10px] text-slate-400">Sweeper Keepers</span>
              </Link>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400">
                  <Briefcase size={20} />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">Need new players for your squad?</h4>
                  <p className="text-[11px] text-slate-400">Publish a club trial or academy recruitment callout.</p>
                </div>
              </div>
              <Link
                to="/opportunities"
                className="px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs shadow-md"
              >
                Post Trial Listing
              </Link>
            </div>
          </div>

          <div className="lg:col-span-4 glass-card rounded-3xl p-6 border border-slate-800 space-y-4">
            <h3 className="font-bold text-base text-white">Received Applications</h3>
            <p className="text-xs text-slate-400">Candidates awaiting tactical review</p>
            <div className="space-y-2.5">
              {receivedApplications.slice(0, 3).map((app) => (
                <div key={app._id} className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white">{app.applicant?.name}</span>
                    <span className="text-[10px] text-emerald-400 font-semibold">{app.position}</span>
                  </div>
                  <p className="text-[11px] text-slate-400 truncate mt-0.5">{app.opportunity?.title}</p>
                </div>
              ))}
            </div>
            <Link
              to="/applications"
              className="block text-center text-xs font-bold text-emerald-400 hover:underline pt-2"
            >
              Review All Candidates →
            </Link>
          </div>
        </div>
      )}

      {/* 4. Scouting Opportunities Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-white">Recommended Opportunities & Trials</h2>
            <p className="text-xs text-slate-400">Verified club openings and talent recruitment days</p>
          </div>
          <Link
            to="/opportunities"
            className="text-xs font-bold text-emerald-400 hover:text-emerald-300 flex items-center gap-1"
          >
            <span>View All Trials</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {recommendedOpportunities.map((opp) => (
            <OpportunityCard
              key={opp._id}
              opportunity={opp}
              onApplyClick={(o) => setSelectedOppForApply(o)}
            />
          ))}
        </div>
      </div>

      {/* 5. Recommended Football Professionals */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-white">Recommended Football Network</h2>
            <p className="text-xs text-slate-400">Connect with coaches, scouts, and players</p>
          </div>
          <Link
            to="/discover"
            className="text-xs font-bold text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
          >
            <span>Explore All</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {recommendedUsers.map((u) => (
            <div
              key={u._id}
              className="glass-card rounded-2xl p-4 border border-slate-800 flex items-center justify-between gap-3 group"
            >
              <div className="flex items-center gap-3">
                <img
                  src={u.profileImage}
                  alt={u.name}
                  className="w-11 h-11 rounded-xl object-cover border border-slate-700"
                />
                <div>
                  <Link
                    to={`/profile/${u._id}`}
                    className="font-bold text-xs text-white group-hover:text-emerald-400 transition-colors flex items-center gap-1"
                  >
                    <span>{u.name}</span>
                    {u.isVerified && <VerifiedBadge size={12} />}
                  </Link>
                  <p className="text-[10px] text-emerald-400 font-semibold">{u.role?.toUpperCase()}</p>
                  <p className="text-[10px] text-slate-400">{u.location}</p>
                </div>
              </div>

              <Link
                to={`/profile/${u._id}`}
                className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white"
              >
                <ArrowRight size={14} />
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* Application Modal */}
      {selectedOppForApply && (
        <ApplicationModal
          opportunity={selectedOppForApply}
          isOpen={!!selectedOppForApply}
          onClose={() => setSelectedOppForApply(null)}
          onSuccess={() => {
            alert('Application submitted! Track it in the Applications tab.');
          }}
        />
      )}
    </div>
  );
};
