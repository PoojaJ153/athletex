import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MapPin, Calendar, Users, Bookmark, BookmarkCheck, ArrowRight, ShieldCheck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';

export const OpportunityCard = ({ opportunity, onApplyClick, isSavedInitial = false }) => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [isSaved, setIsSaved] = useState(isSavedInitial);
  const [saving, setSaving] = useState(false);

  const handleToggleSave = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    try {
      setSaving(true);
      const res = await api.post(`/opportunities/${opportunity._id}/save`);
      if (res.data.success) {
        setIsSaved(res.data.isSaved);
      }
    } catch (err) {
      console.error('Error saving opportunity:', err);
    } finally {
      setSaving(false);
    }
  };

  const daysLeft = Math.max(
    0,
    Math.ceil((new Date(opportunity.deadline).getTime() - Date.now()) / (1000 * 60 * 60 * 24))
  );

  return (
    <div className="glass-card rounded-2xl p-5 border border-slate-800/80 glass-card-hover flex flex-col justify-between group">
      <div>
        {/* Top Badges */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            {opportunity.type}
          </span>
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-semibold text-slate-400 flex items-center gap-1">
              <Calendar size={12} className="text-emerald-400" />
              {daysLeft > 0 ? `${daysLeft} days left` : 'Expired'}
            </span>
            <button
              onClick={handleToggleSave}
              disabled={saving}
              className={`p-1.5 rounded-lg border transition-colors ${
                isSaved
                  ? 'bg-amber-500/10 border-amber-500/40 text-amber-400'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
              }`}
              title={isSaved ? 'Saved to Bookmarks' : 'Save Opportunity'}
            >
              {isSaved ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
            </button>
          </div>
        </div>

        {/* Title & Organization */}
        <Link to={`/opportunities/${opportunity._id}`} className="group-hover:text-emerald-400 transition-colors">
          <h3 className="font-bold text-base text-white line-clamp-1">{opportunity.title}</h3>
        </Link>
        <p className="text-xs font-semibold text-slate-300 mt-1 flex items-center gap-1">
          <span>{opportunity.organization}</span>
          {opportunity.creator?.isVerified && <ShieldCheck size={14} className="text-cyan-400" />}
        </p>

        {/* Location & Slots */}
        <div className="flex items-center gap-4 text-xs text-slate-400 mt-2.5">
          <span className="flex items-center gap-1">
            <MapPin size={13} className="text-slate-400" />
            <span className="truncate max-w-[140px]">{opportunity.location}</span>
          </span>
          <span className="flex items-center gap-1">
            <Users size={13} className="text-slate-400" />
            <span>{opportunity.slotsAvailable || 5} Openings</span>
          </span>
        </div>

        {/* Description snippet */}
        <p className="text-xs text-slate-400 mt-3 line-clamp-2 leading-relaxed">
          {opportunity.description}
        </p>

        {/* Required Positions Pill Tags */}
        {opportunity.requirements?.positions?.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-3">
            {opportunity.requirements.positions.slice(0, 3).map((pos, i) => (
              <span
                key={i}
                className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-slate-950/80 text-slate-300 border border-slate-800"
              >
                {pos}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Bottom Footer Actions */}
      <div className="pt-4 mt-4 border-t border-slate-800/60 flex items-center justify-between gap-2">
        <Link
          to={`/opportunities/${opportunity._id}`}
          className="text-xs font-semibold text-slate-400 hover:text-white transition-colors"
        >
          View Details
        </Link>

        <button
          onClick={() => onApplyClick && onApplyClick(opportunity)}
          className="px-3.5 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center gap-1 shadow-lg shadow-emerald-500/20 active:scale-95 transition-all"
        >
          <span>Apply Now</span>
          <ArrowRight size={13} />
        </button>
      </div>
    </div>
  );
};
