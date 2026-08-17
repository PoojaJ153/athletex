import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ApplicationModal } from '../components/opportunities/ApplicationModal';
import {
  Briefcase,
  MapPin,
  Calendar,
  Users,
  Award,
  ShieldCheck,
  CheckCircle,
  Clock,
  ArrowLeft,
  Share2,
  Bookmark,
  BookmarkCheck,
  ArrowRight,
} from 'lucide-react';
import api from '../services/api';

export const OpportunityDetails = () => {
  const { id } = useParams();
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [opportunityData, setOpportunityData] = useState(null);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchOpportunity = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/opportunities/${id}`);
      if (res.data.success) {
        setOpportunityData(res.data.data);
        setIsSaved(res.data.data.isSaved);
      }
    } catch (err) {
      console.error('Error fetching opportunity details:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      fetchOpportunity();
    }
  }, [id]);

  const handleToggleSave = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    try {
      const res = await api.post(`/opportunities/${id}/save`);
      if (res.data.success) {
        setIsSaved(res.data.isSaved);
      }
    } catch (err) {
      console.error('Error saving opportunity:', err);
    }
  };

  if (loading) {
    return (
      <div className="py-32 text-center space-y-3">
        <div className="w-12 h-12 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-xs text-slate-400">Loading trial details...</p>
      </div>
    );
  }

  if (!opportunityData || !opportunityData.opportunity) {
    return (
      <div className="max-w-md mx-auto py-20 text-center glass-card rounded-3xl p-8 border border-slate-800">
        <h2 className="text-lg font-bold text-white mb-2">Opportunity Not Found</h2>
        <Link to="/opportunities" className="px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs">
          Browse All Opportunities
        </Link>
      </div>
    );
  }

  const { opportunity, hasApplied, applicationStatus } = opportunityData;
  const isPlayer = user?.role === 'player';

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 animate-fade-in">
      {/* Back link */}
      <Link
        to="/opportunities"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-emerald-400 transition-colors"
      >
        <ArrowLeft size={14} />
        <span>Back to Opportunities</span>
      </Link>

      {/* Main Opportunity Card */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-2xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-slate-800">
          <div>
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
              {opportunity.type}
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-white mt-2">{opportunity.title}</h1>
            <p className="text-sm font-bold text-emerald-400 mt-1 flex items-center gap-1.5">
              <span>{opportunity.organization}</span>
              {opportunity.creator?.isVerified && <ShieldCheck size={16} className="text-cyan-400" />}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleToggleSave}
              className={`p-2.5 rounded-xl border transition-colors ${
                isSaved
                  ? 'bg-amber-500/10 border-amber-500/40 text-amber-400'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
              }`}
              title={isSaved ? 'Bookmarked' : 'Save'}
            >
              {isSaved ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}
            </button>

            <button
              onClick={() => {
                navigator.clipboard.writeText(window.location.href);
                alert('Link copied to clipboard!');
              }}
              className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white"
              title="Share"
            >
              <Share2 size={18} />
            </button>
          </div>
        </div>

        {/* Quick Info Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-3 rounded-2xl bg-slate-950/60 border border-slate-800">
            <span className="text-[10px] uppercase font-bold text-slate-400">Location</span>
            <p className="text-xs font-bold text-white mt-0.5">{opportunity.location}</p>
          </div>

          <div className="p-3 rounded-2xl bg-slate-950/60 border border-slate-800">
            <span className="text-[10px] uppercase font-bold text-slate-400">Deadline</span>
            <p className="text-xs font-bold text-emerald-400 mt-0.5">
              {new Date(opportunity.deadline).toLocaleDateString()}
            </p>
          </div>

          <div className="p-3 rounded-2xl bg-slate-950/60 border border-slate-800">
            <span className="text-[10px] uppercase font-bold text-slate-400">Available Slots</span>
            <p className="text-xs font-bold text-white mt-0.5">{opportunity.slotsAvailable || 5} Spots</p>
          </div>

          <div className="p-3 rounded-2xl bg-slate-950/60 border border-slate-800">
            <span className="text-[10px] uppercase font-bold text-slate-400">Compensation</span>
            <p className="text-xs font-bold text-cyan-400 mt-0.5 truncate">{opportunity.compensation || 'Contract Basis'}</p>
          </div>
        </div>

        {/* Full Description */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">Opportunity Overview</h3>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed whitespace-pre-line">
            {opportunity.description}
          </p>
        </div>

        {/* Positions & Eligibility Requirements */}
        <div className="space-y-3 pt-4 border-t border-slate-800">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">Target Positions & Criteria</h3>
          <div className="flex flex-wrap gap-2">
            {opportunity.requirements?.positions?.map((pos, i) => (
              <span
                key={i}
                className="text-xs font-bold px-3 py-1 rounded-xl bg-slate-950 text-emerald-400 border border-emerald-500/30"
              >
                {pos}
              </span>
            ))}
          </div>

          {opportunity.requirements?.skills?.length > 0 && (
            <div className="pt-2">
              <span className="text-xs text-slate-400">Key Tactical Attributes Desired:</span>
              <div className="flex flex-wrap gap-1.5 mt-1.5">
                {opportunity.requirements.skills.map((sk, i) => (
                  <span
                    key={i}
                    className="text-[11px] font-semibold px-2.5 py-0.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300"
                  >
                    {sk}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Application CTA Bar */}
        <div className="pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            {hasApplied ? (
              <div className="flex items-center gap-2">
                <CheckCircle size={18} className="text-emerald-400" />
                <span className="text-xs sm:text-sm font-bold text-white">
                  You applied for this opportunity. Status:{' '}
                  <strong className="text-emerald-400">{applicationStatus}</strong>
                </span>
              </div>
            ) : (
              <p className="text-xs text-slate-400">
                Submit your customized pitch statement and match highlights directly to technical staff.
              </p>
            )}
          </div>

          {isPlayer && !hasApplied && (
            <button
              onClick={() => setShowApplyModal(true)}
              className="px-8 py-3 rounded-2xl bg-gradient-to-r from-emerald-400 to-cyan-400 hover:from-emerald-300 hover:to-cyan-300 text-slate-950 font-black text-xs sm:text-sm shadow-xl shadow-emerald-500/20 active:scale-95 transition-all flex items-center gap-2 w-full sm:w-auto justify-center"
            >
              <span>Submit Trial Application</span>
              <ArrowRight size={16} />
            </button>
          )}

          {!isAuthenticated && (
            <button
              onClick={() => navigate('/login')}
              className="px-6 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs"
            >
              Sign In to Apply
            </button>
          )}
        </div>
      </div>

      {/* Application Modal */}
      {showApplyModal && (
        <ApplicationModal
          opportunity={opportunity}
          isOpen={showApplyModal}
          onClose={() => setShowApplyModal(false)}
          onSuccess={() => {
            fetchOpportunity();
          }}
        />
      )}
    </div>
  );
};
