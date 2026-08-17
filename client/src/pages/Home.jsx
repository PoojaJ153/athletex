import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Trophy,
  Compass,
  Briefcase,
  Users,
  Target,
  ShieldCheck,
  Zap,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  TrendingUp,
  Activity,
  Award,
  Video,
} from 'lucide-react';
import { DemoCredentialsBar } from '../components/common/DemoCredentialsBar';
import { AthleteXScoreBadge } from '../components/common/Badges';

export const Home = () => {
  // Live animated counters
  const [counts, setCounts] = useState({
    players: 1240,
    coaches: 180,
    scouts: 95,
    clubs: 64,
    trials: 38,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setCounts((prev) => ({
        ...prev,
        players: prev.players + 1,
      }));
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const features = [
    {
      title: 'Digital Player Portfolios',
      desc: 'Showcase tactical positions, physical metrics, skills radar charts, and match video reels in one verified sports CV.',
      icon: Award,
      badge: 'Portfolio 2.0',
      color: 'from-emerald-500/20 to-teal-500/10 text-emerald-400 border-emerald-500/30',
    },
    {
      title: 'Talent Discovery Engine',
      desc: 'Filter footballers by position, preferred foot, age, and AthleteX Performance Score with dynamic search.',
      icon: Compass,
      badge: 'Smart Filters',
      color: 'from-cyan-500/20 to-blue-500/10 text-cyan-400 border-cyan-500/30',
    },
    {
      title: 'Opportunities Marketplace',
      desc: 'Apply directly for club trials, academy recruitment days, scouting showcases, and scholarships worldwide.',
      icon: Briefcase,
      badge: 'Direct Trials',
      color: 'from-blue-500/20 to-indigo-500/10 text-blue-400 border-blue-500/30',
    },
    {
      title: 'Real-Time Sports Networking',
      desc: 'Connect and chat directly with UEFA-certified coaches, elite scouts, and official club technical directors.',
      icon: Users,
      badge: 'Instant Chat',
      color: 'from-purple-500/20 to-pink-500/10 text-purple-400 border-purple-500/30',
    },
    {
      title: 'Performance Scorecard',
      desc: 'Data-driven AthleteX algorithm weighting match stats, clean sheets, and tactical attributes.',
      icon: TrendingUp,
      badge: 'Data Driven',
      color: 'from-amber-500/20 to-orange-500/10 text-amber-400 border-amber-500/30',
    },
    {
      title: 'Official Verification',
      desc: 'Blue verification checkmarks for authenticated academy players, licensed coaches, and vetted clubs.',
      icon: ShieldCheck,
      badge: 'Verified',
      color: 'from-rose-500/20 to-red-500/10 text-rose-400 border-rose-500/30',
    },
  ];

  const steps = [
    {
      step: '01',
      title: 'Create Your Profile',
      desc: 'Select your role (Player, Coach, Scout, or Club) and configure positions, physical attributes, and career history.',
    },
    {
      step: '02',
      title: 'Showcase Talent & Stats',
      desc: 'Input match stats, calculate your AthleteX Score, and upload highlight reels and coaching certifications.',
    },
    {
      step: '03',
      title: 'Connect With Professionals',
      desc: 'Build your football network, share match updates on the social feed, and chat with decision makers.',
    },
    {
      step: '04',
      title: 'Get Discovered & Sign',
      desc: 'Apply for pro club trials, attend scouting showcases, and track your application status in real-time.',
    },
  ];

  return (
    <div className="min-h-screen hero-gradient pitch-lines">
      {/* 1-Click Evaluation Credentials Top Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <DemoCredentialsBar />
      </div>

      {/* Hero Section */}
      <section className="relative pt-12 pb-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold tracking-wide">
                <Sparkles size={14} />
                <span>THE PREMIER FOOTBALL TALENT PLATFORM</span>
              </div>

              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight leading-[1.08]">
                Connect. <br />
                Compete. <br />
                <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  Get Discovered.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                AthleteX bridges the gap between emerging football talent, UEFA coaches, professional scouts, and clubs. Build your sports portfolio, showcase match stats, and unlock pro trials.
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
                <Link
                  to="/register"
                  className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-400 to-cyan-400 hover:from-emerald-300 hover:to-cyan-300 text-slate-950 font-black text-sm tracking-wide shadow-xl shadow-emerald-500/25 active:scale-95 transition-all flex items-center gap-2"
                >
                  <span>Join AthleteX</span>
                  <ArrowRight size={16} />
                </Link>

                <Link
                  to="/discover"
                  className="px-8 py-3.5 rounded-2xl bg-slate-900/80 hover:bg-slate-800 border border-slate-700 text-slate-100 font-bold text-sm tracking-wide transition-all"
                >
                  Explore Talent Directory
                </Link>
              </div>

              {/* Quick Trust Badges */}
              <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-slate-400">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-emerald-400" />
                  <span>Free Player Registration</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-cyan-400" />
                  <span>Direct Scout Communication</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-blue-400" />
                  <span>Verified Club Trials</span>
                </div>
              </div>
            </div>

            {/* Right Interactive Pitch Card Visual */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md glass-card rounded-3xl p-6 border border-slate-800/80 shadow-2xl glow-emerald">
                {/* Visual Athlete Showcase Card */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                  <div className="flex items-center gap-3">
                    <img
                      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
                      alt="Featured Athlete"
                      className="w-14 h-14 rounded-2xl object-cover border-2 border-emerald-500/50 shadow-md"
                    />
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-base text-white">Marcus Silva</span>
                        <ShieldCheck size={16} className="text-cyan-400" />
                      </div>
                      <p className="text-xs text-emerald-400 font-semibold">Attacking Midfielder • London</p>
                    </div>
                  </div>
                  <AthleteXScoreBadge score={89} size="md" />
                </div>

                {/* Tactical Attributes Grid */}
                <div className="grid grid-cols-3 gap-2 my-4 text-center">
                  <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                    <span className="text-[10px] uppercase font-bold text-slate-400">Goals/Assists</span>
                    <span className="block text-sm font-black text-emerald-400">16 / 22</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                    <span className="text-[10px] uppercase font-bold text-slate-400">Passing Acc.</span>
                    <span className="block text-sm font-black text-cyan-400">92%</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                    <span className="text-[10px] uppercase font-bold text-slate-400">Preferred Foot</span>
                    <span className="block text-sm font-black text-white">Both</span>
                  </div>
                </div>

                {/* Live Scouting Trial Banner */}
                <div className="p-3 rounded-2xl bg-gradient-to-r from-slate-900 to-slate-950 border border-emerald-500/30 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400">
                      <Trophy size={16} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white">Metro City FC Trials</p>
                      <p className="text-[10px] text-slate-400">Status: Shortlisted Candidate</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-1 rounded-full bg-emerald-500 text-slate-950">
                    Active
                  </span>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                  <span>Scouted by 3 UEFA Technical Staff</span>
                  <Link to="/discover" className="text-emerald-400 font-bold hover:underline flex items-center gap-1">
                    <span>View More Players</span>
                    <ArrowRight size={12} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Live Animated Statistics Counters */}
      <section className="py-10 bg-slate-950 border-y border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-6 text-center">
            <div className="p-4">
              <span className="font-display text-3xl sm:text-4xl font-black text-white tracking-tight">
                {counts.players.toLocaleString()}+
              </span>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mt-1">
                Registered Players
              </p>
            </div>

            <div className="p-4">
              <span className="font-display text-3xl sm:text-4xl font-black text-emerald-400 tracking-tight">
                {counts.coaches}+
              </span>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mt-1">
                UEFA Coaches
              </p>
            </div>

            <div className="p-4">
              <span className="font-display text-3xl sm:text-4xl font-black text-cyan-400 tracking-tight">
                {counts.scouts}+
              </span>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mt-1">
                Verified Scouts
              </p>
            </div>

            <div className="p-4">
              <span className="font-display text-3xl sm:text-4xl font-black text-blue-400 tracking-tight">
                {counts.clubs}+
              </span>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mt-1">
                Clubs & Academies
              </p>
            </div>

            <div className="col-span-2 sm:col-span-1 p-4">
              <span className="font-display text-3xl sm:text-4xl font-black text-amber-400 tracking-tight">
                {counts.trials}+
              </span>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mt-1">
                Active Trials
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Features Grid */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
            Ecosystem Features
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-white">
            Engineered for Modern Football Discovery
          </h2>
          <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
            Every tool required to showcase talent, analyze tactical attributes, and connect with global football organizations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <div
                key={i}
                className="glass-card rounded-3xl p-6 border border-slate-800/80 glass-card-hover flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-2xl bg-gradient-to-br border ${f.color}`}>
                      <Icon size={22} />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-400">
                      {f.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2">{f.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{f.desc}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800/60 flex items-center gap-1 text-xs font-bold text-emerald-400">
                  <span>Explore Feature</span>
                  <ArrowRight size={13} />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* How It Works 4-Step Process */}
      <section className="py-20 bg-slate-950/60 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">
              Step-by-Step Pathway
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white">
              How AthleteX Accelerates Football Careers
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {steps.map((s, idx) => (
              <div
                key={idx}
                className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800 relative group hover:border-emerald-500/40 transition-all"
              >
                <span className="font-display font-black text-4xl text-slate-700/60 group-hover:text-emerald-400/40 transition-colors">
                  {s.step}
                </span>
                <h3 className="text-base font-bold text-white mt-3 mb-2">{s.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Banner */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-to-r from-emerald-950/80 via-slate-900 to-cyan-950/80 border border-emerald-500/30 p-8 sm:p-14 text-center overflow-hidden shadow-2xl">
          <div className="max-w-3xl mx-auto space-y-6 relative z-10">
            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
              Ready to take your football career to the next level?
            </h2>
            <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto leading-relaxed">
              Join thousands of football players, scouts, coaches, and clubs building the future of sports talent discovery on AthleteX.
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/register"
                className="px-8 py-3.5 rounded-2xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-black text-sm tracking-wide shadow-xl active:scale-95 transition-all"
              >
                Create Free Profile
              </Link>
              <Link
                to="/login"
                className="px-8 py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white font-bold text-sm tracking-wide transition-all"
              >
                Sign In to Platform
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
