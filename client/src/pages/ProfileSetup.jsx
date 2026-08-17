import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  Save,
  Award,
  Sliders,
  Trophy,
  Video,
  Globe,
  User,
  CheckCircle2,
  AlertCircle,
  Zap,
} from 'lucide-react';
import api from '../services/api';

export const ProfileSetup = () => {
  const { user, roleProfile, reloadUser } = useAuth();
  const navigate = useNavigate();

  // Basic Info
  const [name, setName] = useState(user?.name || '');
  const [headline, setHeadline] = useState(user?.headline || '');
  const [location, setLocation] = useState(user?.location || '');
  const [bio, setBio] = useState(user?.bio || '');
  const [profileImage, setProfileImage] = useState(user?.profileImage || '');

  // Football Info (for Player)
  const [position, setPosition] = useState(roleProfile?.position || 'Central Midfielder');
  const [secondaryPosition, setSecondaryPosition] = useState(roleProfile?.secondaryPosition || 'Attacking Midfielder');
  const [age, setAge] = useState(roleProfile?.age || 20);
  const [height, setHeight] = useState(roleProfile?.height || 180);
  const [weight, setWeight] = useState(roleProfile?.weight || 75);
  const [preferredFoot, setPreferredFoot] = useState(roleProfile?.preferredFoot || 'Right');
  const [currentTeam, setCurrentTeam] = useState(roleProfile?.currentTeam || 'Free Agent');
  const [experience, setExperience] = useState(roleProfile?.experience || 4);
  const [jerseyNumber, setJerseyNumber] = useState(roleProfile?.jerseyNumber || 10);
  const [playingStyle, setPlayingStyle] = useState(roleProfile?.playingStyle || '');
  const [preferredFormation, setPreferredFormation] = useState(roleProfile?.preferredFormation || '4-3-3');

  // Skills
  const [skills, setSkills] = useState(
    roleProfile?.skills || {
      passing: 85,
      dribbling: 82,
      shooting: 78,
      speed: 84,
      stamina: 88,
      tackling: 70,
      ballControl: 84,
      crossing: 78,
      heading: 68,
      positioning: 83,
    }
  );

  // Statistics
  const [statistics, setStatistics] = useState(
    roleProfile?.statistics || {
      matchesPlayed: 32,
      goals: 14,
      assists: 18,
      cleanSheets: 0,
      minutesPlayed: 2750,
      yellowCards: 3,
      redCards: 0,
    }
  );

  // Social
  const [instagram, setInstagram] = useState(roleProfile?.socialLinks?.instagram || '');
  const [youtube, setYoutube] = useState(roleProfile?.socialLinks?.youtube || '');
  const [linkedin, setLinkedin] = useState(roleProfile?.socialLinks?.linkedin || '');

  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const positions = [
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

  const handleSkillChange = (key, val) => {
    setSkills((prev) => ({ ...prev, [key]: Number(val) }));
  };

  const handleStatChange = (key, val) => {
    setStatistics((prev) => ({ ...prev, [key]: Number(val) }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setErrorMsg('');
    setSuccessMsg('');

    try {
      // 1. Update basic user details
      await api.put(`/users/${user?._id}`, {
        name,
        headline,
        location,
        bio,
        profileImage,
      });

      // 2. Update role profile
      if (user?.role === 'player') {
        await api.put('/profiles/player', {
          position,
          secondaryPosition,
          age: Number(age),
          height: Number(height),
          weight: Number(weight),
          preferredFoot,
          currentTeam,
          experience: Number(experience),
          jerseyNumber: Number(jerseyNumber),
          playingStyle,
          preferredFormation,
          skills,
          statistics,
          socialLinks: { instagram, youtube, linkedin },
        });
      } else if (user?.role === 'coach') {
        await api.put('/profiles/coach', {
          experience: Number(experience),
          currentTeam,
          preferredFormation,
        });
      }

      await reloadUser();
      setSuccessMsg('Portfolio attributes and AthleteX Score successfully updated!');
      setTimeout(() => {
        navigate(`/profile/${user?._id}`);
      }, 1500);
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Failed to update profile.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
            PORTFOLIO CUSTOMIZATION
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-white">
            Edit Athlete Profile & Tactical Stats
          </h1>
        </div>
      </div>

      {successMsg && (
        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm flex items-center gap-2">
          <CheckCircle2 size={18} />
          <span>{successMsg}</span>
        </div>
      )}

      {errorMsg && (
        <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
          <AlertCircle size={18} />
          <span>{errorMsg}</span>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        {/* Basic Info Section */}
        <div className="glass-card rounded-3xl p-6 border border-slate-800 space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <User size={18} className="text-emerald-400" />
            <span>Basic Information</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:border-emerald-500 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Location</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:border-emerald-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Headline / Sports Title
            </label>
            <input
              type="text"
              placeholder="e.g. Dynamic Playmaker | Central Midfielder | Seeking U23 Pro Trial"
              value={headline}
              onChange={(e) => setHeadline(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:border-emerald-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Profile Photo URL</label>
            <input
              type="url"
              value={profileImage}
              onChange={(e) => setProfileImage(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:border-emerald-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Bio / Football Statement</label>
            <textarea
              rows="3"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:border-emerald-500 focus:outline-none resize-none leading-relaxed"
            />
          </div>
        </div>

        {/* Player Football Attributes */}
        {user?.role === 'player' && (
          <>
            <div className="glass-card rounded-3xl p-6 border border-slate-800 space-y-4">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Zap size={18} className="text-cyan-400" />
                <span>Football & Tactical Roles</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Primary Position</label>
                  <select
                    value={position}
                    onChange={(e) => setPosition(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white"
                  >
                    {positions.map((p) => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Preferred Foot</label>
                  <select
                    value={preferredFoot}
                    onChange={(e) => setPreferredFoot(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white"
                  >
                    <option value="Right">Right</option>
                    <option value="Left">Left</option>
                    <option value="Both">Both Feet</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Current Club / Team</label>
                  <input
                    type="text"
                    value={currentTeam}
                    onChange={(e) => setCurrentTeam(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:border-emerald-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Age</label>
                  <input
                    type="number"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Height (cm)</label>
                  <input
                    type="number"
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Weight (kg)</label>
                  <input
                    type="number"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Jersey Number</label>
                  <input
                    type="number"
                    value={jerseyNumber}
                    onChange={(e) => setJerseyNumber(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white"
                  />
                </div>
              </div>
            </div>

            {/* Tactical Skills Sliders */}
            <div className="glass-card rounded-3xl p-6 border border-slate-800 space-y-4">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Sliders size={18} className="text-emerald-400" />
                <span>Tactical & Technical Skill Ratings (0 - 99)</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {Object.entries(skills).map(([k, v]) => (
                  <div key={k} className="p-3 rounded-2xl bg-slate-950/60 border border-slate-800">
                    <div className="flex justify-between text-xs font-bold mb-1.5">
                      <span className="capitalize text-slate-300">{k}</span>
                      <span className="text-emerald-400">{v}</span>
                    </div>
                    <input
                      type="range"
                      min="40"
                      max="99"
                      value={v}
                      onChange={(e) => handleSkillChange(k, e.target.value)}
                      className="w-full accent-emerald-500"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Match Statistics */}
            <div className="glass-card rounded-3xl p-6 border border-slate-800 space-y-4">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Trophy size={18} className="text-amber-400" />
                <span>Competitive Match Record</span>
              </h3>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {Object.entries(statistics).map(([k, v]) => (
                  <div key={k}>
                    <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1 capitalize">
                      {k.replace(/([A-Z])/g, ' $1')}
                    </label>
                    <input
                      type="number"
                      value={v}
                      onChange={(e) => handleStatChange(k, e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white"
                    />
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Submit */}
        <div className="flex justify-end gap-3 pt-4">
          <button
            type="submit"
            disabled={saving}
            className="px-8 py-3 rounded-2xl bg-gradient-to-r from-emerald-400 to-cyan-400 hover:from-emerald-300 hover:to-cyan-300 text-slate-950 font-black text-sm tracking-wide shadow-xl shadow-emerald-500/20 active:scale-95 transition-all flex items-center gap-2"
          >
            <Save size={16} />
            <span>{saving ? 'Saving...' : 'Save & Recalculate Score'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};
