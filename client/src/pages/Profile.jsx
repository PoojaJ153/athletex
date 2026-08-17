import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { SkillsRadar } from '../components/profile/SkillsRadar';
import { StatsOverview } from '../components/profile/StatsOverview';
import { VerifiedBadge, AthleteXScoreBadge } from '../components/common/Badges';
import { PostCard } from '../components/feed/PostCard';
import {
  MapPin,
  Calendar,
  UserPlus,
  MessageSquare,
  Share2,
  Trophy,
  Award,
  Video,
  FileText,
  Instagram,
  Linkedin,
  Youtube,
  Globe,
  Check,
  Shield,
  Edit,
  Flame,
  ArrowRight,
} from 'lucide-react';
import api from '../services/api';

export const Profile = () => {
  const { id } = useParams();
  const { user: currentUser, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [profileData, setProfileData] = useState(null);
  const [userPosts, setUserPosts] = useState([]);
  const [activeTab, setActiveTab] = useState('overview');
  const [connectionStatus, setConnectionStatus] = useState('none');
  const [connectionId, setConnectionId] = useState(null);
  const [loading, setLoading] = useState(true);

  const profileUserId = id || currentUser?._id;
  const isOwnProfile = currentUser?._id === profileUserId;

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        const res = await api.get(`/users/${profileUserId}`);
        if (res.data.success) {
          setProfileData(res.data.data);
        }

        // Fetch posts by this author
        const postsRes = await api.get('/posts');
        if (postsRes.data.success) {
          setUserPosts(postsRes.data.data.filter((p) => p.author?._id === profileUserId));
        }

        // Check connection status if logged in and not own profile
        if (isAuthenticated && !isOwnProfile) {
          const connRes = await api.get(`/connections/status/${profileUserId}`);
          if (connRes.data.success) {
            setConnectionStatus(connRes.data.status);
            setConnectionId(connRes.data.connectionId);
          }
        }
      } catch (err) {
        console.error('Error fetching profile:', err);
      } finally {
        setLoading(false);
      }
    };

    if (profileUserId) {
      fetchProfile();
    }
  }, [profileUserId, isAuthenticated, isOwnProfile]);

  const handleConnect = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    try {
      if (connectionStatus === 'none') {
        const res = await api.post(`/connections/request/${profileUserId}`);
        if (res.data.success) {
          setConnectionStatus('pending_sent');
          setConnectionId(res.data.data._id);
        }
      } else if (connectionStatus === 'pending_received') {
        await api.put(`/connections/${connectionId}/accept`);
        setConnectionStatus('connected');
      }
    } catch (err) {
      console.error('Connection action error:', err);
    }
  };

  if (loading) {
    return (
      <div className="py-32 text-center space-y-3">
        <div className="w-12 h-12 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-xs text-slate-400">Loading athlete portfolio...</p>
      </div>
    );
  }

  if (!profileData || !profileData.user) {
    return (
      <div className="max-w-md mx-auto py-20 text-center glass-card rounded-3xl p-8 border border-slate-800">
        <h2 className="text-lg font-bold text-white mb-2">Profile Not Found</h2>
        <p className="text-xs text-slate-400 mb-4">This athlete profile does not exist or has been removed.</p>
        <Link to="/discover" className="px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs">
          Back to Discover
        </Link>
      </div>
    );
  }

  const { user, profile } = profileData;
  const isPlayer = user.role === 'player';

  const tabs = [
    { key: 'overview', label: 'Overview' },
    { key: 'skills', label: 'Skills & Radar' },
    { key: 'stats', label: 'Match Stats' },
    { key: 'achievements', label: 'Achievements' },
    { key: 'media', label: 'Videos & Media' },
    { key: 'posts', label: `Posts (${userPosts.length})` },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 animate-fade-in">
      {/* 1. Header Profile Banner Card */}
      <div className="glass-card rounded-3xl overflow-hidden border border-slate-800 shadow-2xl">
        {/* Cover Photo */}
        <div className="h-48 sm:h-60 bg-gradient-to-r from-slate-900 via-emerald-950/40 to-slate-900 relative">
          <img
            src={user.coverImage || 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1200&q=80'}
            alt="Cover"
            className="w-full h-full object-cover opacity-40"
          />
        </div>

        {/* Profile Info Row */}
        <div className="px-6 pb-6 pt-0 relative">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 -mt-16 sm:-mt-20 mb-4">
            {/* Avatar */}
            <div className="relative">
              <img
                src={user.profileImage}
                alt={user.name}
                className="w-28 h-28 sm:w-36 sm:h-36 rounded-3xl object-cover border-4 border-slate-950 shadow-2xl bg-slate-800"
              />
              {user.isVerified && (
                <div className="absolute bottom-1 right-1 bg-slate-950 rounded-full p-1 shadow-lg">
                  <VerifiedBadge size={22} />
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-2.5">
              {isOwnProfile ? (
                <Link
                  to="/profile/setup"
                  className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs shadow-lg shadow-emerald-500/20 flex items-center gap-1.5 transition-all"
                >
                  <Edit size={14} />
                  <span>Edit Portfolio</span>
                </Link>
              ) : (
                <>
                  <button
                    onClick={handleConnect}
                    className={`px-5 py-2.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all shadow-md ${
                      connectionStatus === 'connected'
                        ? 'bg-emerald-500/15 border border-emerald-500/40 text-emerald-400'
                        : connectionStatus === 'pending_sent'
                        ? 'bg-slate-800 border border-slate-700 text-slate-300'
                        : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black'
                    }`}
                  >
                    {connectionStatus === 'connected' ? (
                      <>
                        <Check size={14} /> <span>Connected</span>
                      </>
                    ) : connectionStatus === 'pending_sent' ? (
                      <span>Request Sent</span>
                    ) : connectionStatus === 'pending_received' ? (
                      <span>Accept Request</span>
                    ) : (
                      <>
                        <UserPlus size={14} /> <span>Connect</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => navigate(`/messages?user=${user._id}`)}
                    className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-white flex items-center gap-1.5 transition-colors"
                  >
                    <MessageSquare size={14} />
                    <span>Message</span>
                  </button>

                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(window.location.href);
                      alert('Profile URL copied to clipboard!');
                    }}
                    className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-400 hover:text-white transition-colors"
                    title="Share Profile"
                  >
                    <Share2 size={16} />
                  </button>
                </>
              )}
            </div>
          </div>

          {/* User Bio & Meta Header */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-black text-white">{user.name}</h1>
              <span className="text-xs uppercase font-bold px-2.5 py-0.5 rounded-full bg-slate-900 border border-slate-800 text-emerald-400">
                {user.role}
              </span>
              {isPlayer && profile?.performanceScore && (
                <AthleteXScoreBadge score={profile.performanceScore} size="md" />
              )}
            </div>

            <p className="text-sm font-semibold text-emerald-400">
              {isPlayer
                ? `${profile?.position || 'Central Midfielder'} • ${profile?.currentTeam || 'Free Agent'}`
                : user.headline || profile?.specialization || 'Football Professional'}
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 pt-1">
              <span className="flex items-center gap-1">
                <MapPin size={14} className="text-emerald-400" />
                <span>{user.location || 'London, UK'}</span>
              </span>
              {isPlayer && profile && (
                <>
                  <span>Age: <strong className="text-white">{profile.age || 20}</strong></span>
                  <span>Foot: <strong className="text-white">{profile.preferredFoot || 'Right'}</strong></span>
                  <span>Height: <strong className="text-white">{profile.height || 180}cm</strong></span>
                </>
              )}
            </div>

            {user.bio && (
              <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed pt-2">
                {user.bio}
              </p>
            )}

            {/* Social Links */}
            {profile?.socialLinks && (
              <div className="flex items-center gap-3 pt-2">
                {profile.socialLinks.instagram && (
                  <a
                    href={profile.socialLinks.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="text-slate-400 hover:text-pink-400 transition-colors"
                  >
                    <Instagram size={16} />
                  </a>
                )}
                {profile.socialLinks.youtube && (
                  <a
                    href={profile.socialLinks.youtube}
                    target="_blank"
                    rel="noreferrer"
                    className="text-slate-400 hover:text-red-400 transition-colors"
                  >
                    <Youtube size={16} />
                  </a>
                )}
                {profile.socialLinks.linkedin && (
                  <a
                    href={profile.socialLinks.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="text-slate-400 hover:text-blue-400 transition-colors"
                  >
                    <Linkedin size={16} />
                  </a>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 px-6 border-t border-slate-800 overflow-x-auto">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setActiveTab(t.key)}
              className={`py-3.5 px-3 text-xs font-bold whitespace-nowrap border-b-2 transition-all ${
                activeTab === t.key
                  ? 'border-emerald-400 text-emerald-400'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* 2. Tab Content Sections */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 space-y-6">
            {/* Tactical Style Overview */}
            {isPlayer && profile && (
              <div className="glass-card rounded-3xl p-6 border border-slate-800 space-y-4">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Flame size={18} className="text-emerald-400" />
                  <span>Football Profile & Tactical Identity</span>
                </h3>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  <div className="p-3 rounded-2xl bg-slate-950/60 border border-slate-800">
                    <span className="text-[10px] uppercase font-bold text-slate-400">Primary Position</span>
                    <span className="block text-xs font-bold text-white mt-0.5">{profile.position}</span>
                  </div>
                  <div className="p-3 rounded-2xl bg-slate-950/60 border border-slate-800">
                    <span className="text-[10px] uppercase font-bold text-slate-400">Secondary Role</span>
                    <span className="block text-xs font-bold text-white mt-0.5">{profile.secondaryPosition || 'Forward'}</span>
                  </div>
                  <div className="p-3 rounded-2xl bg-slate-950/60 border border-slate-800">
                    <span className="text-[10px] uppercase font-bold text-slate-400">Jersey Number</span>
                    <span className="block text-xs font-bold text-emerald-400 mt-0.5">#{profile.jerseyNumber || 10}</span>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800">
                  <span className="text-xs font-bold text-slate-300">Playing Style</span>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    {profile.playingStyle || 'Versatile athlete with fast decision making under pressure.'}
                  </p>
                </div>
              </div>
            )}

            {/* Match Stats Quick Glance */}
            {isPlayer && profile?.statistics && (
              <div className="glass-card rounded-3xl p-6 border border-slate-800 space-y-3">
                <h3 className="text-base font-bold text-white">Competitive Record Overview</h3>
                <StatsOverview statistics={profile.statistics} position={profile.position} />
              </div>
            )}
          </div>

          {/* Right Sidebar: Physical & Education */}
          <div className="lg:col-span-4 space-y-6">
            {isPlayer && profile && (
              <div className="glass-card rounded-3xl p-6 border border-slate-800 space-y-3">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">Physical Metrics</h3>
                <div className="space-y-2 text-xs divide-y divide-slate-800">
                  <div className="flex justify-between pt-2">
                    <span className="text-slate-400">Height</span>
                    <span className="font-bold text-white">{profile.height || 180} cm</span>
                  </div>
                  <div className="flex justify-between pt-2">
                    <span className="text-slate-400">Weight</span>
                    <span className="font-bold text-white">{profile.weight || 75} kg</span>
                  </div>
                  <div className="flex justify-between pt-2">
                    <span className="text-slate-400">Preferred Foot</span>
                    <span className="font-bold text-emerald-400">{profile.preferredFoot || 'Right'}</span>
                  </div>
                  <div className="flex justify-between pt-2">
                    <span className="text-slate-400">Experience</span>
                    <span className="font-bold text-white">{profile.experience || 4} Years</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Skills Tab */}
      {activeTab === 'skills' && (
        <div className="glass-card rounded-3xl p-6 border border-slate-800 space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold text-white">Tactical & Technical Skill Attributes</h3>
              <p className="text-xs text-slate-400">Evaluated on a scale from 0 - 99 based on match performances</p>
            </div>
            {profile?.performanceScore && (
              <AthleteXScoreBadge score={profile.performanceScore} size="lg" />
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              <SkillsRadar skills={profile?.skills} />
            </div>

            {/* Individual Progress Bars */}
            <div className="lg:col-span-6 space-y-3">
              {profile?.skills &&
                Object.entries(profile.skills).map(([key, val]) => (
                  <div key={key}>
                    <div className="flex justify-between text-xs font-semibold mb-1">
                      <span className="capitalize text-slate-300">{key}</span>
                      <span className="text-emerald-400 font-bold">{val}</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-950 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400 rounded-full"
                        style={{ width: `${val}%` }}
                      />
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}

      {/* Stats Tab */}
      {activeTab === 'stats' && (
        <div className="glass-card rounded-3xl p-6 border border-slate-800 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-white">Match Statistics & Disciplinary Record</h3>
              <p className="text-xs text-slate-400">Season-long performance log</p>
            </div>
          </div>

          <StatsOverview statistics={profile?.statistics} position={profile?.position} />

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-800">
            <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800">
              <span className="text-[10px] uppercase font-bold text-slate-400">Yellow Cards</span>
              <span className="block text-base font-bold text-amber-400 mt-0.5">
                {profile?.statistics?.yellowCards || 0}
              </span>
            </div>
            <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800">
              <span className="text-[10px] uppercase font-bold text-slate-400">Red Cards</span>
              <span className="block text-base font-bold text-rose-400 mt-0.5">
                {profile?.statistics?.redCards || 0}
              </span>
            </div>
            <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800">
              <span className="text-[10px] uppercase font-bold text-slate-400">Minutes Played</span>
              <span className="block text-base font-bold text-cyan-400 mt-0.5">
                {profile?.statistics?.minutesPlayed || 0}'
              </span>
            </div>
            <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800">
              <span className="text-[10px] uppercase font-bold text-slate-400">Clean Sheets</span>
              <span className="block text-base font-bold text-emerald-400 mt-0.5">
                {profile?.statistics?.cleanSheets || 0}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Achievements Tab */}
      {activeTab === 'achievements' && (
        <div className="glass-card rounded-3xl p-6 border border-slate-800 space-y-4">
          <h3 className="text-base font-bold text-white">Honors, Awards & Certifications</h3>
          {profile?.achievements?.length === 0 ? (
            <p className="text-xs text-slate-500 py-6 text-center">No achievements added yet.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {profile?.achievements?.map((ach, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400">
                    <Trophy size={20} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">{ach.award}</h4>
                    <p className="text-xs text-emerald-400 font-semibold">{ach.tournament} • {ach.year}</p>
                    {ach.description && (
                      <p className="text-xs text-slate-400 mt-1 leading-relaxed">{ach.description}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Media Tab */}
      {activeTab === 'media' && (
        <div className="glass-card rounded-3xl p-6 border border-slate-800 space-y-4">
          <h3 className="text-base font-bold text-white">Match Highlight Reels & Tape</h3>
          {profile?.videos?.length === 0 ? (
            <p className="text-xs text-slate-500 py-6 text-center">No match videos uploaded yet.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {profile?.videos?.map((vid, idx) => (
                <div key={idx} className="rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 p-3 space-y-2">
                  <div className="aspect-video bg-black rounded-xl overflow-hidden flex items-center justify-center">
                    <iframe
                      src={vid.url}
                      title={vid.title}
                      className="w-full h-full"
                      allowFullScreen
                    />
                  </div>
                  <h4 className="text-xs font-bold text-white truncate">{vid.title}</h4>
                  <span className="text-[10px] font-semibold text-emerald-400 uppercase tracking-wider">
                    {vid.type}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Posts Tab */}
      {activeTab === 'posts' && (
        <div className="max-w-2xl mx-auto space-y-4">
          {userPosts.length === 0 ? (
            <div className="text-center py-12 glass-card rounded-3xl border border-slate-800">
              <p className="text-xs text-slate-400">No match updates posted yet.</p>
            </div>
          ) : (
            userPosts.map((p) => <PostCard key={p._id} post={p} />)
          )}
        </div>
      )}
    </div>
  );
};
