import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  Settings as SettingsIcon,
  Lock,
  Shield,
  Bell,
  Eye,
  AlertTriangle,
  CheckCircle2,
  Save,
  LogOut,
} from 'lucide-react';
import api from '../services/api';

export const Settings = () => {
  const { user, logout, reloadUser } = useAuth();

  // Password State
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordMsg, setPasswordMsg] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [updatingPassword, setUpdatingPassword] = useState(false);

  // Privacy Settings
  const [profileVisibility, setProfileVisibility] = useState(
    user?.privacySettings?.profileVisibility || 'public'
  );
  const [showContactInfo, setShowContactInfo] = useState(
    user?.privacySettings?.showContactInfo ?? true
  );
  const [allowMessages, setAllowMessages] = useState(
    user?.privacySettings?.allowMessages ?? true
  );
  const [allowConnections, setAllowConnections] = useState(
    user?.privacySettings?.allowConnectionRequests ?? true
  );

  // Notification Preferences
  const [emailNotifs, setEmailNotifs] = useState(
    user?.notificationSettings?.emailNotifications ?? true
  );
  const [connNotifs, setConnNotifs] = useState(
    user?.notificationSettings?.connectionNotifications ?? true
  );
  const [oppNotifs, setOppNotifs] = useState(
    user?.notificationSettings?.opportunityNotifications ?? true
  );
  const [msgNotifs, setMsgNotifs] = useState(
    user?.notificationSettings?.messageNotifications ?? true
  );

  const [savingSettings, setSavingSettings] = useState(false);
  const [settingsMsg, setSettingsMsg] = useState('');

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setPasswordMsg('');
    setPasswordError('');

    if (newPassword !== confirmPassword) {
      setPasswordError('New passwords do not match');
      return;
    }

    if (newPassword.length < 6) {
      setPasswordError('New password must be at least 6 characters');
      return;
    }

    try {
      setUpdatingPassword(true);
      const res = await api.put('/auth/password', {
        currentPassword,
        newPassword,
      });

      if (res.data.success) {
        setPasswordMsg('Password changed successfully!');
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
      }
    } catch (err) {
      setPasswordError(err.response?.data?.message || 'Failed to change password');
    } finally {
      setUpdatingPassword(false);
    }
  };

  const handleSavePreferences = async (e) => {
    e.preventDefault();
    setSavingSettings(true);
    setSettingsMsg('');

    try {
      const res = await api.put('/auth/settings', {
        privacySettings: {
          profileVisibility,
          showContactInfo,
          allowMessages,
          allowConnectionRequests: allowConnections,
        },
        notificationSettings: {
          emailNotifications: emailNotifs,
          connectionNotifications: connNotifs,
          opportunityNotifications: oppNotifs,
          messageNotifications: msgNotifs,
        },
      });

      if (res.data.success) {
        setSettingsMsg('Preferences and privacy controls updated!');
        await reloadUser();
      }
    } catch (err) {
      console.error('Error saving settings:', err);
    } finally {
      setSavingSettings(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fade-in">
      <div>
        <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
          ACCOUNT CONFIGURATION
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-white">Settings & Privacy</h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Control your credentials, privacy levels, and notification channels.
        </p>
      </div>

      {settingsMsg && (
        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2">
          <CheckCircle2 size={16} />
          <span>{settingsMsg}</span>
        </div>
      )}

      {/* Security: Change Password */}
      <div className="glass-card rounded-3xl p-6 border border-slate-800 space-y-4">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <Lock size={18} className="text-cyan-400" />
          <span>Security & Password</span>
        </h3>

        {passwordMsg && (
          <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2">
            <CheckCircle2 size={14} />
            <span>{passwordMsg}</span>
          </div>
        )}

        {passwordError && (
          <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
            <AlertTriangle size={14} />
            <span>{passwordError}</span>
          </div>
        )}

        <form onSubmit={handlePasswordChange} className="space-y-3 max-w-md">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Current Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:border-emerald-500 focus:outline-none"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                New Password
              </label>
              <input
                type="password"
                placeholder="••••••••"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:border-emerald-500 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Confirm New Password
              </label>
              <input
                type="password"
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:border-emerald-500 focus:outline-none"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={updatingPassword}
            className="px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-bold text-white transition-colors"
          >
            {updatingPassword ? 'Updating...' : 'Change Password'}
          </button>
        </form>
      </div>

      {/* Privacy & Visibility Controls */}
      <form onSubmit={handleSavePreferences} className="space-y-6">
        <div className="glass-card rounded-3xl p-6 border border-slate-800 space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Eye size={18} className="text-emerald-400" />
            <span>Privacy & Sports Visibility</span>
          </h3>

          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-950/60 border border-slate-800">
              <div>
                <p className="text-xs font-bold text-white">Public Profile Visibility</p>
                <p className="text-[11px] text-slate-400">
                  Allow scouts and coaches to discover your profile in search results.
                </p>
              </div>
              <select
                value={profileVisibility}
                onChange={(e) => setProfileVisibility(e.target.value)}
                className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white"
              >
                <option value="public">Public</option>
                <option value="connections_only">Connections Only</option>
                <option value="private">Private</option>
              </select>
            </div>

            <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-950/60 border border-slate-800">
              <div>
                <p className="text-xs font-bold text-white">Show Contact Information</p>
                <p className="text-[11px] text-slate-400">Display phone and email to accepted connections.</p>
              </div>
              <input
                type="checkbox"
                checked={showContactInfo}
                onChange={(e) => setShowContactInfo(e.target.checked)}
                className="w-4 h-4 rounded bg-slate-900 border-slate-700 text-emerald-500"
              />
            </div>

            <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-950/60 border border-slate-800">
              <div>
                <p className="text-xs font-bold text-white">Allow Direct Messaging</p>
                <p className="text-[11px] text-slate-400">Permit coaches and scouts to send direct messages.</p>
              </div>
              <input
                type="checkbox"
                checked={allowMessages}
                onChange={(e) => setAllowMessages(e.target.checked)}
                className="w-4 h-4 rounded bg-slate-900 border-slate-700 text-emerald-500"
              />
            </div>
          </div>
        </div>

        {/* Notification Preferences */}
        <div className="glass-card rounded-3xl p-6 border border-slate-800 space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Bell size={18} className="text-amber-400" />
            <span>Notification Channels</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="flex items-center gap-2.5 p-3 rounded-2xl bg-slate-950/60 border border-slate-800 text-xs text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={connNotifs}
                onChange={(e) => setConnNotifs(e.target.checked)}
                className="rounded bg-slate-900 border-slate-700 text-emerald-500"
              />
              <span>Connection Request Alerts</span>
            </label>

            <label className="flex items-center gap-2.5 p-3 rounded-2xl bg-slate-950/60 border border-slate-800 text-xs text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={msgNotifs}
                onChange={(e) => setMsgNotifs(e.target.checked)}
                className="rounded bg-slate-900 border-slate-700 text-emerald-500"
              />
              <span>Direct Message Notifications</span>
            </label>

            <label className="flex items-center gap-2.5 p-3 rounded-2xl bg-slate-950/60 border border-slate-800 text-xs text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={oppNotifs}
                onChange={(e) => setOppNotifs(e.target.checked)}
                className="rounded bg-slate-900 border-slate-700 text-emerald-500"
              />
              <span>Opportunity & Trial Updates</span>
            </label>

            <label className="flex items-center gap-2.5 p-3 rounded-2xl bg-slate-950/60 border border-slate-800 text-xs text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={emailNotifs}
                onChange={(e) => setEmailNotifs(e.target.checked)}
                className="rounded bg-slate-900 border-slate-700 text-emerald-500"
              />
              <span>Email Summaries & News</span>
            </label>
          </div>

          <button
            type="submit"
            disabled={savingSettings}
            className="px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/20 active:scale-95 transition-all flex items-center gap-1.5"
          >
            <Save size={14} />
            <span>{savingSettings ? 'Saving...' : 'Save Preferences'}</span>
          </button>
        </div>
      </form>

      {/* Danger Zone */}
      <div className="glass-card rounded-3xl p-6 border border-rose-500/30 space-y-3 bg-rose-500/5">
        <h3 className="text-base font-bold text-rose-400 flex items-center gap-2">
          <AlertTriangle size={18} />
          <span>Danger Zone</span>
        </h3>
        <p className="text-xs text-slate-400">
          Deactivating or deleting your AthleteX account will remove your public athletic portfolio, stats history, and active trial applications.
        </p>
        <button
          onClick={() => {
            if (window.confirm('Are you sure you want to deactivate your AthleteX account?')) {
              logout();
            }
          }}
          className="px-4 py-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/40 text-rose-300 font-bold text-xs transition-colors"
        >
          Deactivate Account
        </button>
      </div>
    </div>
  );
};
