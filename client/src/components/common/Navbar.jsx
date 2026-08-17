import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useNotifications } from '../../context/NotificationContext';
import { VerifiedBadge } from './Badges';
import {
  Trophy,
  Compass,
  Radio,
  Briefcase,
  Users,
  MessageSquare,
  Bell,
  User,
  Settings,
  LogOut,
  Shield,
  Menu,
  X,
  Check,
  Flame,
} from 'lucide-react';

export const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const notifRef = useRef(null);
  const profileRef = useRef(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setShowNotifications(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setShowProfileMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navLinks = isAuthenticated
    ? [
        { name: 'Dashboard', path: '/dashboard', icon: Trophy },
        { name: 'Discover', path: '/discover', icon: Compass },
        { name: 'Feed', path: '/feed', icon: Radio },
        { name: 'Opportunities', path: '/opportunities', icon: Briefcase },
        { name: 'Connections', path: '/connections', icon: Users },
        { name: 'Messages', path: '/messages', icon: MessageSquare },
      ]
    : [
        { name: 'Home', path: '/' },
        { name: 'Discover Talent', path: '/discover' },
        { name: 'Opportunities', path: '/opportunities' },
        { name: 'Match Feed', path: '/feed' },
      ];

  const getRoleColor = (role) => {
    switch (role) {
      case 'player': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
      case 'coach': return 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30';
      case 'scout': return 'bg-blue-500/10 text-blue-400 border-blue-500/30';
      case 'team': return 'bg-purple-500/10 text-purple-400 border-purple-500/30';
      case 'admin': return 'bg-rose-500/10 text-rose-400 border-rose-500/30';
      default: return 'bg-slate-500/10 text-slate-400 border-slate-500/30';
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-slate-950/90 backdrop-blur-md border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand */}
          <Link to={isAuthenticated ? '/dashboard' : '/'} className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-cyan-500 p-0.5 flex items-center justify-center shadow-lg shadow-emerald-500/20 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <span className="font-display font-black text-xl tracking-tighter bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                  AX
                </span>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-black text-xl tracking-wider text-white flex items-center gap-1">
                ATHLETE<span className="text-emerald-400">X</span>
              </span>
              <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400 -mt-1">
                Football Network
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-slate-800/90 text-emerald-400 shadow-sm border border-slate-700/60 font-semibold'
                      : 'text-slate-300 hover:text-white hover:bg-slate-900/60'
                  }`}
                >
                  {Icon && <Icon size={16} className={isActive ? 'text-emerald-400' : 'text-slate-400'} />}
                  <span>{link.name}</span>
                </Link>
              );
            })}

            {user?.role === 'admin' && (
              <Link
                to="/admin"
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-semibold transition-all ${
                  location.pathname === '/admin'
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                    : 'text-rose-400 hover:bg-rose-500/10'
                }`}
              >
                <Shield size={16} />
                <span>Admin Suite</span>
              </Link>
            )}
          </nav>

          {/* Right Action Icons & Profile */}
          <div className="flex items-center gap-3">
            {isAuthenticated ? (
              <>
                {/* Notifications Dropdown */}
                <div className="relative" ref={notifRef}>
                  <button
                    onClick={() => setShowNotifications(!showNotifications)}
                    className="relative p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
                    title="Notifications"
                  >
                    <Bell size={20} />
                    {unreadCount > 0 && (
                      <span className="absolute top-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 text-[10px] font-bold text-slate-950 shadow-md animate-pulse">
                        {unreadCount > 9 ? '9+' : unreadCount}
                      </span>
                    )}
                  </button>

                  {/* Notification Center Popup */}
                  {showNotifications && (
                    <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl bg-slate-900/95 backdrop-blur-xl border border-slate-800 shadow-2xl p-4 z-50 animate-slide-up">
                      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                        <div className="flex items-center gap-2">
                          <Bell size={16} className="text-emerald-400" />
                          <span className="font-bold text-sm text-white">Notifications</span>
                          {unreadCount > 0 && (
                            <span className="text-xs bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full font-semibold">
                              {unreadCount} new
                            </span>
                          )}
                        </div>
                        {unreadCount > 0 && (
                          <button
                            onClick={markAllAsRead}
                            className="text-xs text-slate-400 hover:text-emerald-400 flex items-center gap-1 transition-colors"
                          >
                            <Check size={12} /> Mark all read
                          </button>
                        )}
                      </div>

                      <div className="max-h-72 overflow-y-auto divide-y divide-slate-800/60 my-2">
                        {notifications.length === 0 ? (
                          <div className="py-8 text-center text-slate-500 text-xs">
                            No notifications yet
                          </div>
                        ) : (
                          notifications.slice(0, 8).map((n) => (
                            <div
                              key={n._id}
                              onClick={() => {
                                markAsRead(n._id);
                                setShowNotifications(false);
                                if (n.type === 'message') navigate('/messages');
                                if (n.type.includes('connection')) navigate('/connections');
                                if (n.type.includes('opportunity') || n.type.includes('application'))
                                  navigate('/applications');
                              }}
                              className={`p-3 text-xs cursor-pointer rounded-xl transition-all ${
                                n.isRead ? 'opacity-70 hover:bg-slate-800/40' : 'bg-slate-800/70 hover:bg-slate-800 text-white font-medium'
                              }`}
                            >
                              <div className="flex items-start gap-2.5">
                                <img
                                  src={
                                    n.sender?.profileImage ||
                                    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80'
                                  }
                                  alt="Sender"
                                  className="w-8 h-8 rounded-full object-cover border border-slate-700 flex-shrink-0"
                                />
                                <div className="flex-1">
                                  <p className="line-clamp-2">{n.message}</p>
                                  <span className="text-[10px] text-slate-500 mt-1 block">
                                    {new Date(n.createdAt).toLocaleTimeString([], {
                                      hour: '2-digit',
                                      minute: '2-digit',
                                    })}
                                  </span>
                                </div>
                              </div>
                            </div>
                          ))
                        )}
                      </div>

                      <Link
                        to="/notifications"
                        onClick={() => setShowNotifications(false)}
                        className="block text-center text-xs font-semibold text-emerald-400 hover:text-emerald-300 pt-2 border-t border-slate-800"
                      >
                        View All Activity
                      </Link>
                    </div>
                  )}
                </div>

                {/* Profile Dropdown */}
                <div className="relative" ref={profileRef}>
                  <button
                    onClick={() => setShowProfileMenu(!showProfileMenu)}
                    className="flex items-center gap-2.5 p-1.5 pl-2.5 rounded-full bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all"
                  >
                    <div className="hidden sm:flex flex-col items-end text-right pr-1">
                      <div className="flex items-center gap-1">
                        <span className="text-xs font-bold text-slate-200">
                          {user?.name ? user.name.split(' ')[0] : 'User'}
                        </span>
                        {user?.isVerified && <VerifiedBadge size={14} />}
                      </div>
                      <span
                        className={`text-[10px] uppercase font-bold px-1.5 py-0.2 rounded border ${getRoleColor(
                          user?.role
                        )}`}
                      >
                        {user?.role || 'player'}
                      </span>
                    </div>
                    <img
                      src={
                        user?.profileImage ||
                        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
                      }
                      alt={user?.name || 'User'}
                      className="w-8 h-8 rounded-full object-cover border border-emerald-500/40"
                    />
                  </button>

                  {/* Profile Menu Dropdown */}
                  {showProfileMenu && (
                    <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-slate-900/95 backdrop-blur-xl border border-slate-800 shadow-2xl p-2 z-50 animate-slide-up">
                      <div className="p-3 border-b border-slate-800 mb-1">
                        <p className="text-sm font-bold text-white truncate">{user?.name || 'User'}</p>
                        <p className="text-xs text-slate-400 truncate">{user?.email}</p>
                      </div>

                      <Link
                        to={`/profile/${user?._id}`}
                        onClick={() => setShowProfileMenu(false)}
                        className="flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800 rounded-xl transition-colors"
                      >
                        <User size={15} /> My Athlete Portfolio
                      </Link>

                      <Link
                        to="/profile/setup"
                        onClick={() => setShowProfileMenu(false)}
                        className="flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800 rounded-xl transition-colors"
                      >
                        <Flame size={15} /> Edit Skills & Stats
                      </Link>

                      <Link
                        to="/settings"
                        onClick={() => setShowProfileMenu(false)}
                        className="flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800 rounded-xl transition-colors"
                      >
                        <Settings size={15} /> Settings & Privacy
                      </Link>

                      {user?.role === 'admin' && (
                        <Link
                          to="/admin"
                          onClick={() => setShowProfileMenu(false)}
                          className="flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-rose-400 hover:bg-rose-500/10 rounded-xl transition-colors"
                        >
                          <Shield size={15} /> Admin Dashboard
                        </Link>
                      )}

                      <div className="border-t border-slate-800 mt-1 pt-1">
                        <button
                          onClick={handleLogout}
                          className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-rose-400 hover:bg-rose-500/10 rounded-xl transition-colors"
                        >
                          <LogOut size={15} /> Sign Out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  className="px-4 py-2 text-xs font-semibold text-slate-200 hover:text-white rounded-xl hover:bg-slate-800 transition-colors"
                >
                  Log In
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 text-xs font-bold text-slate-950 bg-gradient-to-r from-emerald-400 to-cyan-400 hover:from-emerald-300 hover:to-cyan-300 rounded-xl shadow-lg shadow-emerald-500/20 transition-all active:scale-95"
                >
                  Join AthleteX
                </Link>
              </div>
            )}

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-950 border-b border-slate-800 px-4 pt-2 pb-6 space-y-1 animate-slide-up">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium ${
                  isActive
                    ? 'bg-emerald-500/10 text-emerald-400 font-semibold'
                    : 'text-slate-300 hover:bg-slate-900'
                }`}
              >
                {Icon && <Icon size={18} />}
                <span>{link.name}</span>
              </Link>
            );
          })}

          {user?.role === 'admin' && (
            <Link
              to="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-rose-400 bg-rose-500/10"
            >
              <Shield size={18} />
              <span>Admin Suite</span>
            </Link>
          )}
        </div>
      )}
    </header>
  );
};
