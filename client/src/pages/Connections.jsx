import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { VerifiedBadge } from '../components/common/Badges';
import {
  Users,
  UserPlus,
  Check,
  X,
  MessageSquare,
  ArrowUpRight,
  Shield,
  Trash2,
  Clock,
} from 'lucide-react';
import api from '../services/api';

export const Connections = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('my'); // 'my', 'pending', 'sent'
  const [connections, setConnections] = useState([]);
  const [pendingRequests, setPendingRequests] = useState([]);
  const [sentRequests, setSentRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchConnectionData = async () => {
    try {
      setLoading(true);
      const [myRes, pendRes, sentRes] = await Promise.all([
        api.get('/connections/my'),
        api.get('/connections/pending'),
        api.get('/connections/sent'),
      ]);

      if (myRes.data.success) setConnections(myRes.data.data);
      if (pendRes.data.success) setPendingRequests(pendRes.data.data);
      if (sentRes.data.success) setSentRequests(sentRes.data.data);
    } catch (err) {
      console.error('Error fetching connections:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchConnectionData();
  }, []);

  const handleAccept = async (connId) => {
    try {
      await api.put(`/connections/${connId}/accept`);
      fetchConnectionData();
    } catch (err) {
      console.error('Error accepting connection:', err);
    }
  };

  const handleReject = async (connId) => {
    try {
      await api.put(`/connections/${connId}/reject`);
      fetchConnectionData();
    } catch (err) {
      console.error('Error rejecting connection:', err);
    }
  };

  const handleRemove = async (connId) => {
    if (!window.confirm('Are you sure you want to remove this connection?')) return;
    try {
      await api.delete(`/connections/${connId}`);
      fetchConnectionData();
    } catch (err) {
      console.error('Error removing connection:', err);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 animate-fade-in">
      {/* Title */}
      <div>
        <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
          SPORTS NETWORK
        </span>
        <h1 className="text-2xl sm:text-4xl font-black text-white">Connections Hub</h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Manage your football network, accept requests, and message fellow professionals.
        </p>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
        <button
          onClick={() => setActiveTab('my')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'my'
              ? 'bg-emerald-500 text-slate-950 shadow-md'
              : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
          }`}
        >
          My Connections ({connections.length})
        </button>

        <button
          onClick={() => setActiveTab('pending')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
            activeTab === 'pending'
              ? 'bg-cyan-500 text-slate-950 shadow-md'
              : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
          }`}
        >
          <span>Pending Requests</span>
          {pendingRequests.length > 0 && (
            <span className="w-5 h-5 rounded-full bg-cyan-400 text-slate-950 text-[10px] font-black flex items-center justify-center">
              {pendingRequests.length}
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveTab('sent')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'sent'
              ? 'bg-blue-500 text-slate-950 shadow-md'
              : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
          }`}
        >
          Sent Requests ({sentRequests.length})
        </button>
      </div>

      {/* Tab Content */}
      {loading ? (
        <div className="py-24 text-center space-y-3">
          <div className="w-10 h-10 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs text-slate-400">Loading sports network...</p>
        </div>
      ) : activeTab === 'my' ? (
        /* My Connections Grid */
        <div>
          {connections.length === 0 ? (
            <div className="glass-card rounded-3xl p-12 text-center border border-slate-800 space-y-3">
              <Users size={36} className="mx-auto text-slate-600" />
              <h3 className="text-base font-bold text-white">No Connected Professionals Yet</h3>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                Expand your reach by discovering players, coaches, and scouts in the Discover tab.
              </p>
              <Link to="/discover" className="inline-block px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs">
                Explore Talent Directory
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {connections.map((item) => (
                <div
                  key={item.connectionId}
                  className="glass-card rounded-2xl p-4 border border-slate-800 flex flex-col justify-between group"
                >
                  <div className="flex items-start gap-3">
                    <img
                      src={item.peer?.profileImage}
                      alt={item.peer?.name}
                      className="w-12 h-12 rounded-2xl object-cover border border-slate-700"
                    />
                    <div className="flex-1 min-w-0">
                      <Link
                        to={`/profile/${item.peer?._id}`}
                        className="font-bold text-xs sm:text-sm text-white hover:text-emerald-400 transition-colors flex items-center gap-1 truncate"
                      >
                        <span>{item.peer?.name}</span>
                        {item.peer?.isVerified && <VerifiedBadge size={13} />}
                      </Link>
                      <span className="text-[10px] font-bold text-emerald-400 uppercase block">
                        {item.peer?.role}
                      </span>
                      <p className="text-[11px] text-slate-400 truncate">{item.peer?.location}</p>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center gap-2">
                    <button
                      onClick={() => navigate(`/messages?user=${item.peer?._id}`)}
                      className="flex-1 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-semibold text-white flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <MessageSquare size={13} />
                      <span>Message</span>
                    </button>

                    <button
                      onClick={() => handleRemove(item.connectionId)}
                      className="p-1.5 rounded-xl bg-slate-900 hover:bg-rose-500/10 border border-slate-800 text-slate-500 hover:text-rose-400 transition-colors"
                      title="Remove Connection"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : activeTab === 'pending' ? (
        /* Pending Received Requests */
        <div>
          {pendingRequests.length === 0 ? (
            <div className="glass-card rounded-3xl p-12 text-center border border-slate-800 space-y-3">
              <Check size={36} className="mx-auto text-slate-600" />
              <h3 className="text-base font-bold text-white">No Pending Connection Requests</h3>
              <p className="text-xs text-slate-400">You're all caught up with your networking requests.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {pendingRequests.map((req) => (
                <div
                  key={req._id}
                  className="glass-card rounded-2xl p-4 border border-slate-800 space-y-3"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={req.sender?.profileImage}
                      alt={req.sender?.name}
                      className="w-12 h-12 rounded-2xl object-cover border border-slate-700"
                    />
                    <div>
                      <Link
                        to={`/profile/${req.sender?._id}`}
                        className="font-bold text-sm text-white hover:text-emerald-400 flex items-center gap-1"
                      >
                        <span>{req.sender?.name}</span>
                        {req.sender?.isVerified && <VerifiedBadge size={13} />}
                      </Link>
                      <span className="text-[10px] font-bold text-emerald-400 uppercase block">
                        {req.sender?.role}
                      </span>
                      <p className="text-[11px] text-slate-400">{req.sender?.location}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-2 border-t border-slate-800">
                    <button
                      onClick={() => handleAccept(req._id)}
                      className="flex-1 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-1 shadow-md"
                    >
                      <Check size={14} />
                      <span>Accept</span>
                    </button>
                    <button
                      onClick={() => handleReject(req._id)}
                      className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 text-xs font-semibold"
                    >
                      Decline
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        /* Sent Requests */
        <div>
          {sentRequests.length === 0 ? (
            <div className="glass-card rounded-3xl p-12 text-center border border-slate-800 space-y-3">
              <Clock size={36} className="mx-auto text-slate-600" />
              <h3 className="text-base font-bold text-white">No Sent Requests Pending</h3>
              <p className="text-xs text-slate-400">You haven't sent any pending connection requests.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {sentRequests.map((req) => (
                <div
                  key={req._id}
                  className="glass-card rounded-2xl p-4 border border-slate-800 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={req.receiver?.profileImage}
                      alt={req.receiver?.name}
                      className="w-11 h-11 rounded-2xl object-cover border border-slate-700"
                    />
                    <div>
                      <Link
                        to={`/profile/${req.receiver?._id}`}
                        className="font-bold text-xs sm:text-sm text-white hover:text-emerald-400"
                      >
                        {req.receiver?.name}
                      </Link>
                      <span className="text-[10px] text-slate-400 block">{req.receiver?.role}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleRemove(req._id)}
                    className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-rose-500/10 border border-slate-800 text-slate-400 hover:text-rose-400 text-xs font-semibold"
                  >
                    Cancel
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
