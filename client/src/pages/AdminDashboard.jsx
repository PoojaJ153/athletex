import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { VerifiedBadge } from '../components/common/Badges';
import {
  Shield,
  Users,
  Award,
  Briefcase,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Trash2,
  Check,
  Search,
  Activity,
  FileText,
  UserCheck,
} from 'lucide-react';
import api from '../services/api';

export const AdminDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [reports, setReports] = useState([]);
  const [activeTab, setActiveTab] = useState('users'); // 'users', 'reports', 'stats'
  const [userSearch, setUserSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  const fetchAdminData = async () => {
    try {
      setLoading(true);
      const [statsRes, usersRes, reportsRes] = await Promise.all([
        api.get('/admin/stats'),
        api.get('/admin/users'),
        api.get('/reports'),
      ]);

      if (statsRes.data.success) setStats(statsRes.data.data);
      if (usersRes.data.success) setUsers(usersRes.data.data);
      if (reportsRes.data.success) setReports(reportsRes.data.data);
    } catch (err) {
      console.error('Error loading admin suite:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, []);

  const handleToggleVerify = async (userId) => {
    try {
      const res = await api.put(`/admin/users/${userId}/verify`);
      if (res.data.success) {
        setUsers((prev) =>
          prev.map((u) => (u._id === userId ? { ...u, isVerified: res.data.data.isVerified } : u))
        );
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Error updating verification');
    }
  };

  const handleToggleBlock = async (userId) => {
    try {
      const res = await api.put(`/admin/users/${userId}/block`);
      if (res.data.success) {
        setUsers((prev) =>
          prev.map((u) => (u._id === userId ? { ...u, isBlocked: res.data.data.isBlocked } : u))
        );
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Error updating account block');
    }
  };

  const handleDeleteUser = async (userId) => {
    if (!window.confirm('Delete user account and all associated sports profiles permanently?')) return;
    try {
      const res = await api.delete(`/admin/users/${userId}`);
      if (res.data.success) {
        setUsers(users.filter((u) => u._id !== userId));
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Error deleting user');
    }
  };

  const handleUpdateReport = async (reportId, newStatus) => {
    try {
      const res = await api.put(`/reports/${reportId}`, { status: newStatus });
      if (res.data.success) {
        setReports((prev) =>
          prev.map((r) => (r._id === reportId ? { ...r, status: newStatus } : r))
        );
      }
    } catch (err) {
      console.error('Error updating report status:', err);
    }
  };

  const filteredUsers = users.filter((u) => {
    const matchesSearch =
      u.name?.toLowerCase().includes(userSearch.toLowerCase()) ||
      u.email?.toLowerCase().includes(userSearch.toLowerCase());
    const matchesRole = roleFilter === 'all' || u.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fade-in">
      {/* Admin Suite Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-widest text-rose-400">
              PLATFORM OVERSIGHT & COMPLIANCE
            </span>
            <span className="px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-400 text-[10px] font-black border border-rose-500/20">
              Admin Mode
            </span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black text-white mt-1">AthleteX Control Center</h1>
          <p className="text-xs sm:text-sm text-slate-400">
            Verify sports credentials, moderate community reports, and manage global user accounts.
          </p>
        </div>
      </div>

      {/* Telemetry Metrics KPI Cards */}
      {stats && (
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
          <div className="glass-card rounded-2xl p-4 border border-slate-800">
            <span className="text-[10px] uppercase font-bold text-slate-400">Total Users</span>
            <p className="text-2xl font-black text-white mt-1">{stats.totalUsers}</p>
            <span className="text-[10px] text-emerald-400 font-semibold">{stats.verifiedUsers} Verified</span>
          </div>

          <div className="glass-card rounded-2xl p-4 border border-slate-800">
            <span className="text-[10px] uppercase font-bold text-slate-400">Players</span>
            <p className="text-2xl font-black text-emerald-400 mt-1">{stats.roleBreakdown.players}</p>
            <span className="text-[10px] text-slate-400">Active Portfolios</span>
          </div>

          <div className="glass-card rounded-2xl p-4 border border-slate-800">
            <span className="text-[10px] uppercase font-bold text-slate-400">Coaches & Scouts</span>
            <p className="text-2xl font-black text-cyan-400 mt-1">
              {stats.roleBreakdown.coaches + stats.roleBreakdown.scouts}
            </p>
            <span className="text-[10px] text-slate-400">Technical Staff</span>
          </div>

          <div className="glass-card rounded-2xl p-4 border border-slate-800">
            <span className="text-[10px] uppercase font-bold text-slate-400">Clubs / Teams</span>
            <p className="text-2xl font-black text-blue-400 mt-1">{stats.roleBreakdown.teams}</p>
            <span className="text-[10px] text-slate-400">Recruitment Hubs</span>
          </div>

          <div className="glass-card rounded-2xl p-4 border border-slate-800">
            <span className="text-[10px] uppercase font-bold text-slate-400">Trials & Posts</span>
            <p className="text-2xl font-black text-amber-400 mt-1">{stats.totalOpportunities}</p>
            <span className="text-[10px] text-slate-400">{stats.totalPosts} Social Posts</span>
          </div>

          <div className="glass-card rounded-2xl p-4 border border-slate-800">
            <span className="text-[10px] uppercase font-bold text-slate-400">Pending Reports</span>
            <p className="text-2xl font-black text-rose-400 mt-1">{stats.pendingReports}</p>
            <span className="text-[10px] text-rose-400 font-semibold">Action Required</span>
          </div>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
        <button
          onClick={() => setActiveTab('users')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
            activeTab === 'users'
              ? 'bg-rose-500 text-white shadow-md'
              : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
          }`}
        >
          <Users size={14} />
          <span>User Management ({users.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('reports')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
            activeTab === 'reports'
              ? 'bg-rose-500 text-white shadow-md'
              : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
          }`}
        >
          <AlertTriangle size={14} />
          <span>Moderation Reports ({reports.length})</span>
        </button>
      </div>

      {/* Tab: User Management */}
      {activeTab === 'users' && (
        <div className="space-y-4">
          {/* Filters */}
          <div className="flex flex-wrap items-center justify-between gap-3 glass-card rounded-2xl p-3 border border-slate-800">
            <div className="relative flex-1 max-w-sm">
              <Search size={14} className="absolute left-3 top-2.5 text-slate-500" />
              <input
                type="text"
                placeholder="Search user name or email..."
                value={userSearch}
                onChange={(e) => setUserSearch(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-rose-500"
              />
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-400">Filter Role:</span>
              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white"
              >
                <option value="all">All Roles</option>
                <option value="player">Players</option>
                <option value="coach">Coaches</option>
                <option value="scout">Scouts</option>
                <option value="team">Clubs</option>
                <option value="admin">Admins</option>
              </select>
            </div>
          </div>

          {/* User Table */}
          <div className="glass-card rounded-3xl overflow-hidden border border-slate-800">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-950 border-b border-slate-800 text-slate-400 uppercase font-bold text-[10px]">
                  <tr>
                    <th className="p-4">User</th>
                    <th className="p-4">Role</th>
                    <th className="p-4">Location</th>
                    <th className="p-4">Verified Status</th>
                    <th className="p-4">Account Status</th>
                    <th className="p-4 text-right">Moderation Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {filteredUsers.map((u) => (
                    <tr key={u._id} className="hover:bg-slate-800/30">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={u.profileImage}
                            alt={u.name}
                            className="w-9 h-9 rounded-xl object-cover border border-slate-700"
                          />
                          <div>
                            <p className="font-bold text-white flex items-center gap-1">
                              <span>{u.name}</span>
                              {u.isVerified && <VerifiedBadge size={13} />}
                            </p>
                            <span className="text-[10px] text-slate-500">{u.email}</span>
                          </div>
                        </div>
                      </td>

                      <td className="p-4">
                        <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-slate-950 border border-slate-800 text-slate-300">
                          {u.role}
                        </span>
                      </td>

                      <td className="p-4 text-slate-400">{u.location || 'London, UK'}</td>

                      <td className="p-4">
                        <button
                          onClick={() => handleToggleVerify(u._id)}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors ${
                            u.isVerified
                              ? 'bg-cyan-500/15 text-cyan-400 border-cyan-500/40'
                              : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'
                          }`}
                        >
                          {u.isVerified ? 'Verified ✓' : 'Unverified'}
                        </button>
                      </td>

                      <td className="p-4">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            u.isBlocked
                              ? 'bg-rose-500/20 text-rose-400 border border-rose-500/40'
                              : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                          }`}
                        >
                          {u.isBlocked ? 'Suspended' : 'Active'}
                        </span>
                      </td>

                      <td className="p-4 text-right">
                        {u.role !== 'admin' && (
                          <div className="inline-flex items-center gap-2">
                            <button
                              onClick={() => handleToggleBlock(u._id)}
                              className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${
                                u.isBlocked
                                  ? 'bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20'
                                  : 'bg-amber-500/10 text-amber-400 hover:bg-amber-500/20'
                              }`}
                            >
                              {u.isBlocked ? 'Unblock' : 'Suspend'}
                            </button>

                            <button
                              onClick={() => handleDeleteUser(u._id)}
                              className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-500/10"
                              title="Delete Account"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Tab: Reports & Moderation */}
      {activeTab === 'reports' && (
        <div className="space-y-4">
          {reports.length === 0 ? (
            <div className="glass-card rounded-3xl p-12 text-center border border-slate-800 space-y-3">
              <CheckCircle size={36} className="mx-auto text-emerald-400" />
              <h3 className="text-base font-bold text-white">No Flagged Reports</h3>
              <p className="text-xs text-slate-400">All community submissions and sports feeds are clean.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {reports.map((rep) => (
                <div
                  key={rep._id}
                  className="glass-card rounded-2xl p-5 border border-slate-800 space-y-3"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-400 border border-rose-500/30">
                        {rep.reason}
                      </span>
                      <h4 className="text-xs font-bold text-white mt-2">Target Type: {rep.targetType}</h4>
                    </div>

                    <span className="text-[10px] text-slate-500">
                      {new Date(rep.createdAt).toLocaleDateString()}
                    </span>
                  </div>

                  <p className="text-xs text-slate-300 bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                    "{rep.details || 'No additional details provided'}"
                  </p>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-800 text-xs">
                    <span className="text-slate-400">Status: <strong className="text-white">{rep.status}</strong></span>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleUpdateReport(rep._id, 'Resolved')}
                        className="px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 font-bold"
                      >
                        Resolve
                      </button>
                      <button
                        onClick={() => handleUpdateReport(rep._id, 'Rejected')}
                        className="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-400 hover:text-white"
                      >
                        Dismiss
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
