import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Trophy, Activity, Heart, Globe, Mail, Briefcase } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="w-full bg-slate-950 border-t border-slate-800/80 pt-12 pb-16 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-slate-800/60">
          {/* Brand Col */}
          <div className="md:col-span-1 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-emerald-500 to-cyan-500 p-0.5 flex items-center justify-center">
                <div className="w-full h-full bg-slate-950 rounded-[6px] flex items-center justify-center">
                  <span className="font-display font-black text-sm text-emerald-400">AX</span>
                </div>
              </div>
              <span className="font-display font-black text-lg text-white">
                ATHLETE<span className="text-emerald-400">X</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              The centralized digital ecosystem connecting footballers, scouts, coaches, and clubs. Connect. Compete. Get Discovered.
            </p>
            <div className="flex items-center gap-2 text-xs text-emerald-400">
              <Activity size={14} className="animate-pulse" />
              <span>Platform Live & Scouting Active</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-3">Platform</h4>
            <ul className="space-y-2 text-xs">
              <li><Link to="/discover" className="hover:text-emerald-400 transition-colors">Talent Discovery</Link></li>
              <li><Link to="/opportunities" className="hover:text-emerald-400 transition-colors">Trials & Opportunities</Link></li>
              <li><Link to="/feed" className="hover:text-emerald-400 transition-colors">Social Match Feed</Link></li>
              <li><Link to="/connections" className="hover:text-emerald-400 transition-colors">Sports Networking</Link></li>
            </ul>
          </div>

          {/* User Roles */}
          <div>
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-3">Ecosystem Roles</h4>
            <ul className="space-y-2 text-xs">
              <li><Link to="/register" className="hover:text-emerald-400 transition-colors">Football Players</Link></li>
              <li><Link to="/register" className="hover:text-emerald-400 transition-colors">UEFA Certified Coaches</Link></li>
              <li><Link to="/register" className="hover:text-emerald-400 transition-colors">Pro Club Scouts</Link></li>
              <li><Link to="/register" className="hover:text-emerald-400 transition-colors">Clubs & Academies</Link></li>
            </ul>
          </div>

          {/* Compliance & Project */}
          <div>
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-3">College Demonstration</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Full-Stack College Capstone & Engineering Portfolio Project with verified RBAC, Socket.io, and athlete analytics.
            </p>
            <div className="mt-3 flex items-center gap-2 text-xs text-slate-400">
              <Globe size={14} />
              <span>Built with React + Express + MongoDB</span>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-3">
          <div>
            © {new Date().getFullYear()} AthleteX Sports Network. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>Talent Code of Conduct</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export const MobileBottomNav = () => {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-slate-950/95 backdrop-blur border-t border-slate-800 flex items-center justify-around py-2 px-2">
      <Link to="/dashboard" className="flex flex-col items-center gap-1 text-slate-400 hover:text-emerald-400 text-[10px]">
        <Trophy size={18} />
        <span>Home</span>
      </Link>
      <Link to="/discover" className="flex flex-col items-center gap-1 text-slate-400 hover:text-emerald-400 text-[10px]">
        <Globe size={18} />
        <span>Discover</span>
      </Link>
      <Link to="/opportunities" className="flex flex-col items-center gap-1 text-slate-400 hover:text-emerald-400 text-[10px]">
        <Briefcase size={18} />
        <span>Trials</span>
      </Link>
      <Link to="/messages" className="flex flex-col items-center gap-1 text-slate-400 hover:text-emerald-400 text-[10px]">
        <Mail size={18} />
        <span>Chat</span>
      </Link>
      <Link to="/feed" className="flex flex-col items-center gap-1 text-slate-400 hover:text-emerald-400 text-[10px]">
        <Activity size={18} />
        <span>Feed</span>
      </Link>
    </div>
  );
};
