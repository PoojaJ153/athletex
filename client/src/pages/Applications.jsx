import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  Briefcase,
  CheckCircle2,
  Clock,
  User,
  ArrowUpRight,
  Video,
  Filter,
  AlertCircle,
  FileCheck,
} from 'lucide-react';
import api from '../services/api';

export const Applications = () => {
  const { user } = useAuth();
  const [myApps, setMyApps] = useState([]);
  const [receivedApps, setReceivedApps] = useState([]);
  const [activeTab, setActiveTab] = useState(user?.role === 'player' ? 'my' : 'received');
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  const isCreatorRole = ['coach', 'scout', 'team', 'admin'].includes(user?.role);

  const fetchApplications = async () => {
    try {
      setLoading(true);
      if (user?.role === 'player' || activeTab === 'my') {
        const res = await api.get('/applications/my');
        if (res.data.success) {
          setMyApps(res.data.data);
        }
      }

      if (isCreatorRole) {
        const receivedRes = await api.get('/applications/received');
        if (receivedRes.data.success) {
          setReceivedApps(receivedRes.data.data);
        }
      }
    } catch (err) {
      console.error('Error fetching applications:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, [activeTab]);

  const handleStatusChange = async (appId, newStatus) => {
    try {
      setUpdatingId(appId);
      const res = await api.put(`/applications/${appId}/status`, { status: newStatus });
      if (res.data.success) {
        setReceivedApps((prev) =>
          prev.map((a) => (a._id === appId ? { ...a, status: newStatus } : a))
        );
      }
    } catch (err) {
      console.error('Error updating status:', err);
    } finally {
      setUpdatingId(null);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Accepted':
        return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40';
      case 'Shortlisted':
        return 'bg-cyan-500/20 text-cyan-400 border-cyan-500/40';
      case 'Under Review':
        return 'bg-amber-500/20 text-amber-400 border-amber-500/40';
      case 'Rejected':
        return 'bg-rose-500/20 text-rose-400 border-rose-500/40';
      default:
        return 'bg-slate-500/20 text-slate-300 border-slate-500/40';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 animate-fade-in">
      {/* Title */}
      <div>
        <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
          TRIAL & SCOUTING WORKFLOW
        </span>
        <h1 className="text-2xl sm:text-4xl font-black text-white">Application Tracker</h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Monitor your submitted trial applications or evaluate candidates who applied to your listings.
        </p>
      </div>

      {/* Tabs */}
      {isCreatorRole && (
        <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
          <button
            onClick={() => setActiveTab('received')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'received'
                ? 'bg-emerald-500 text-slate-950 shadow-md'
                : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            Applications Received ({receivedApps.length})
          </button>
          <button
            onClick={() => setActiveTab('my')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'my'
                ? 'bg-emerald-500 text-slate-950 shadow-md'
                : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            My Submitted Applications ({myApps.length})
          </button>
        </div>
      )}

      {/* Content */}
      {loading ? (
        <div className="py-24 text-center space-y-3">
          <div className="w-10 h-10 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs text-slate-400">Loading applications...</p>
        </div>
      ) : activeTab === 'my' ? (
        /* Player Perspective: My Applications */
        <div className="space-y-4">
          {myApps.length === 0 ? (
            <div className="glass-card rounded-3xl p-12 text-center border border-slate-800 space-y-3">
              <Briefcase size={36} className="mx-auto text-slate-600" />
              <h3 className="text-base font-bold text-white">No Applications Submitted</h3>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                You have not applied to any trials or opportunities yet. Explore the marketplace and submit your football profile.
              </p>
              <Link to="/opportunities" className="inline-block px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs">
                Explore Opportunities
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {myApps.map((app) => (
                <div
                  key={app._id}
                  className="glass-card rounded-2xl p-5 border border-slate-800 space-y-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className={`text-[10px] uppercase font-bold px-2.5 py-0.5 rounded-full border ${getStatusBadge(app.status)}`}>
                        {app.status}
                      </span>
                      <Link
                        to={`/opportunities/${app.opportunity?._id}`}
                        className="block font-bold text-base text-white hover:text-emerald-400 transition-colors mt-2"
                      >
                        {app.opportunity?.title}
                      </Link>
                      <p className="text-xs text-slate-400 font-semibold">{app.opportunity?.organization}</p>
                    </div>

                    <span className="text-[10px] text-slate-500">
                      Applied: {new Date(app.submittedAt).toLocaleDateString()}
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 text-xs text-slate-300">
                    <span className="font-bold text-slate-400 block mb-1">Your Pitch:</span>
                    <p className="leading-relaxed">{app.message}</p>
                  </div>

                  {app.reviewNotes && (
                    <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-300">
                      <span className="font-bold block mb-0.5">Staff Feedback:</span>
                      <p>{app.reviewNotes}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        /* Creator Perspective: Received Applications */
        <div className="space-y-4">
          {receivedApps.length === 0 ? (
            <div className="glass-card rounded-3xl p-12 text-center border border-slate-800 space-y-3">
              <FileCheck size={36} className="mx-auto text-slate-600" />
              <h3 className="text-base font-bold text-white">No Received Applications Yet</h3>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                When athletes apply for your published opportunities, their portfolios and statements will appear here for review.
              </p>
            </div>
          ) : (
            <div className="glass-card rounded-3xl overflow-hidden border border-slate-800">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-950 border-b border-slate-800 text-slate-400 uppercase font-bold text-[10px]">
                    <tr>
                      <th className="p-4">Candidate</th>
                      <th className="p-4">Applied Opportunity</th>
                      <th className="p-4">Position / Exp</th>
                      <th className="p-4">Statement</th>
                      <th className="p-4">Status Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    {receivedApps.map((app) => (
                      <tr key={app._id} className="hover:bg-slate-800/30">
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <img
                              src={app.applicant?.profileImage}
                              alt={app.applicant?.name}
                              className="w-9 h-9 rounded-xl object-cover border border-slate-700"
                            />
                            <div>
                              <Link
                                to={`/profile/${app.applicant?._id}`}
                                className="font-bold text-white hover:text-emerald-400 flex items-center gap-1"
                              >
                                <span>{app.applicant?.name}</span>
                                <ArrowUpRight size={12} />
                              </Link>
                              <span className="text-[10px] text-slate-500">{app.applicant?.location}</span>
                            </div>
                          </div>
                        </td>

                        <td className="p-4 font-semibold text-slate-200">
                          {app.opportunity?.title}
                        </td>

                        <td className="p-4 text-slate-300">
                          <span className="font-bold text-emerald-400">{app.position}</span>
                          <span className="block text-[10px] text-slate-500">{app.experience} Yrs Exp</span>
                        </td>

                        <td className="p-4 max-w-xs text-slate-400">
                          <p className="line-clamp-2">{app.message}</p>
                          {app.highlightVideoUrl && (
                            <a
                              href={app.highlightVideoUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 text-[10px] text-cyan-400 font-bold mt-1 hover:underline"
                            >
                              <Video size={10} /> Watch Tape
                            </a>
                          )}
                        </td>

                        <td className="p-4">
                          <select
                            value={app.status}
                            disabled={updatingId === app._id}
                            onChange={(e) => handleStatusChange(app._id, e.target.value)}
                            className={`px-2.5 py-1.5 rounded-xl text-xs font-bold border focus:outline-none bg-slate-950 ${getStatusBadge(
                              app.status
                            )}`}
                          >
                            <option value="Submitted">Submitted</option>
                            <option value="Under Review">Under Review</option>
                            <option value="Shortlisted">Shortlisted</option>
                            <option value="Accepted">Accepted</option>
                            <option value="Rejected">Rejected</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
