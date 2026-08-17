import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useNotifications } from '../context/NotificationContext';
import { VerifiedBadge } from '../components/common/Badges';
import {
  Bell,
  CheckCheck,
  MessageSquare,
  Users,
  Briefcase,
  Heart,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';

export const Notifications = () => {
  const { notifications, unreadCount, markAsRead, markAllAsRead, loading } = useNotifications();
  const navigate = useNavigate();
  const [filter, setFilter] = useState('all'); // 'all', 'unread'

  const filtered =
    filter === 'unread' ? notifications.filter((n) => !n.isRead) : notifications;

  const handleNotificationClick = (n) => {
    markAsRead(n._id);
    if (n.type === 'message') navigate('/messages');
    else if (n.type.includes('connection')) navigate('/connections');
    else if (n.type.includes('opportunity') || n.type.includes('application'))
      navigate('/applications');
    else if (n.type === 'profile_verified') navigate('/profile');
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'message':
        return <MessageSquare size={16} className="text-cyan-400" />;
      case 'connection_request':
      case 'connection_accepted':
        return <Users size={16} className="text-emerald-400" />;
      case 'post_like':
        return <Heart size={16} className="text-rose-400" />;
      case 'profile_verified':
        return <ShieldCheck size={16} className="text-blue-400" />;
      default:
        return <Briefcase size={16} className="text-amber-400" />;
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
            ACTIVITY HUB
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-white">Notifications Center</h1>
        </div>

        {unreadCount > 0 && (
          <button
            onClick={markAllAsRead}
            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-emerald-400 flex items-center gap-1.5 transition-colors self-start sm:self-auto"
          >
            <CheckCheck size={14} />
            <span>Mark all as read</span>
          </button>
        )}
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
        <button
          onClick={() => setFilter('all')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            filter === 'all'
              ? 'bg-emerald-500 text-slate-950 shadow-md'
              : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
          }`}
        >
          All Activity ({notifications.length})
        </button>
        <button
          onClick={() => setFilter('unread')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            filter === 'unread'
              ? 'bg-cyan-500 text-slate-950 shadow-md'
              : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
          }`}
        >
          Unread ({unreadCount})
        </button>
      </div>

      {/* List of Notifications */}
      {loading ? (
        <div className="py-20 text-center text-xs text-slate-400">
          Loading notifications...
        </div>
      ) : filtered.length === 0 ? (
        <div className="glass-card rounded-3xl p-12 text-center border border-slate-800 space-y-3">
          <Bell size={36} className="mx-auto text-slate-600" />
          <h3 className="text-base font-bold text-white">No Notifications</h3>
          <p className="text-xs text-slate-400">You are all caught up on platform activities.</p>
        </div>
      ) : (
        <div className="glass-card rounded-3xl divide-y divide-slate-800/60 overflow-hidden border border-slate-800">
          {filtered.map((n) => (
            <div
              key={n._id}
              onClick={() => handleNotificationClick(n)}
              className={`p-4 sm:p-5 flex items-center justify-between gap-4 cursor-pointer transition-colors ${
                n.isRead ? 'hover:bg-slate-800/40 opacity-80' : 'bg-slate-800/60 hover:bg-slate-800 text-white'
              }`}
            >
              <div className="flex items-center gap-3.5">
                <div className="p-2.5 rounded-2xl bg-slate-900 border border-slate-800">
                  {getTypeIcon(n.type)}
                </div>

                <div>
                  <p className="text-xs sm:text-sm font-medium">{n.message}</p>
                  <span className="text-[10px] text-slate-500 mt-1 block">
                    {new Date(n.createdAt).toLocaleDateString(undefined, {
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {!n.isRead && (
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                )}
                <ArrowRight size={14} className="text-slate-500" />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
