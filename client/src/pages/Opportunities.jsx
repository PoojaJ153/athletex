import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { OpportunityCard } from '../components/opportunities/OpportunityCard';
import { ApplicationModal } from '../components/opportunities/ApplicationModal';
import {
  Briefcase,
  Search,
  PlusCircle,
  Filter,
  Bookmark,
  Calendar,
  Sparkles,
  MapPin,
  X,
} from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export const Opportunities = () => {
  const { user, isAuthenticated } = useAuth();
  const [opportunities, setOpportunities] = useState([]);
  const [savedOpportunities, setSavedOpportunities] = useState([]);
  const [activeTab, setActiveTab] = useState('all'); // 'all', 'saved'
  const [typeFilter, setTypeFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedOppForApply, setSelectedOppForApply] = useState(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [loading, setLoading] = useState(true);

  // New Opportunity Form
  const [newTitle, setNewTitle] = useState('');
  const [newOrg, setNewOrg] = useState(user?.name || '');
  const [newType, setNewType] = useState('Club Trials');
  const [newLoc, setNewLoc] = useState(user?.location || '');
  const [newDesc, setNewDesc] = useState('');
  const [newPositions, setNewPositions] = useState('Central Midfielder, Striker');
  const [newDeadline, setNewDeadline] = useState('');
  const [newSlots, setNewSlots] = useState(5);
  const [creating, setCreating] = useState(false);

  const isCreatorRole = ['coach', 'scout', 'team', 'admin'].includes(user?.role);

  const types = [
    'All',
    'Club Trials',
    'Academy Recruitment',
    'Scouting Showcase',
    'Coaching Job',
    'Tournament',
    'Training Camp',
    'Scholarship',
  ];

  const fetchOpportunities = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (typeFilter !== 'All') params.append('type', typeFilter);
      if (searchTerm) params.append('search', searchTerm);

      const res = await api.get(`/opportunities?${params.toString()}`);
      if (res.data.success) {
        setOpportunities(res.data.data);
      }

      if (isAuthenticated) {
        const savedRes = await api.get('/opportunities/saved/my');
        if (savedRes.data.success) {
          setSavedOpportunities(savedRes.data.data);
        }
      }
    } catch (err) {
      console.error('Error fetching opportunities:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOpportunities();
  }, [typeFilter]);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchOpportunities();
  };

  const handleCreateOpportunity = async (e) => {
    e.preventDefault();
    if (!newTitle || !newOrg || !newLoc || !newDesc || !newDeadline) {
      alert('Please fill out all required fields');
      return;
    }

    try {
      setCreating(true);
      const posArray = newPositions.split(',').map((p) => p.trim());
      const res = await api.post('/opportunities', {
        title: newTitle,
        organization: newOrg,
        type: newType,
        location: newLoc,
        description: newDesc,
        requirements: { positions: posArray },
        deadline: newDeadline,
        slotsAvailable: Number(newSlots),
      });

      if (res.data.success) {
        setOpportunities([res.data.data, ...opportunities]);
        setShowCreateModal(false);
        setNewTitle('');
        setNewDesc('');
        alert('Opportunity published successfully!');
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to publish opportunity');
    } finally {
      setCreating(false);
    }
  };

  const displayedOpportunities =
    activeTab === 'saved' ? savedOpportunities : opportunities;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 animate-fade-in">
      {/* Top Title Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
            TALENT MARKETPLACE
          </span>
          <h1 className="text-2xl sm:text-4xl font-black text-white">
            Football Trials & Scouting Opportunities
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Discover club trials, pro showcases, academy scholarships, and open scouting callouts.
          </p>
        </div>

        {/* Create Opportunity Button (for Coach / Scout / Team / Admin) */}
        {isCreatorRole && (
          <button
            onClick={() => setShowCreateModal(true)}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 hover:from-emerald-300 hover:to-cyan-300 text-slate-950 font-black text-xs shadow-lg shadow-emerald-500/20 active:scale-95 transition-all flex items-center gap-2 flex-shrink-0"
          >
            <PlusCircle size={16} />
            <span>Publish Opportunity</span>
          </button>
        )}
      </div>

      {/* Tabs & Search Controls */}
      <div className="glass-card rounded-2xl p-4 border border-slate-800 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Main Tabs */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'all'
                  ? 'bg-emerald-500 text-slate-950 shadow-md'
                  : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              All Trials & Openings
            </button>
            {isAuthenticated && (
              <button
                onClick={() => setActiveTab('saved')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                  activeTab === 'saved'
                    ? 'bg-amber-500 text-slate-950 shadow-md'
                    : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                <Bookmark size={14} />
                <span>Saved ({savedOpportunities.length})</span>
              </button>
            )}
          </div>

          {/* Search Input */}
          <form onSubmit={handleSearch} className="flex items-center gap-2 flex-1 max-w-md">
            <div className="relative flex-1">
              <Search size={15} className="absolute left-3 top-2.5 text-slate-500" />
              <input
                type="text"
                placeholder="Search trial title, club, city..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white transition-colors"
            >
              Search
            </button>
          </form>
        </div>

        {/* Opportunity Type Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pt-2 border-t border-slate-800/80 pb-1">
          {types.map((t) => (
            <button
              key={t}
              onClick={() => setTypeFilter(t)}
              className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-all whitespace-nowrap ${
                typeFilter === t
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                  : 'bg-slate-950/60 border border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Opportunities */}
      {loading ? (
        <div className="py-24 text-center space-y-3">
          <div className="w-10 h-10 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs text-slate-400">Loading verified opportunities...</p>
        </div>
      ) : displayedOpportunities.length === 0 ? (
        <div className="glass-card rounded-3xl p-12 text-center border border-slate-800 space-y-3">
          <Briefcase size={36} className="mx-auto text-slate-600" />
          <h3 className="text-base font-bold text-white">No Opportunities Found</h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            {activeTab === 'saved'
              ? 'You have not saved any trials yet. Bookmark promising trials to track them here.'
              : 'Try clearing your search query or selecting a different category filter.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedOpportunities.map((opp) => (
            <OpportunityCard
              key={opp._id}
              opportunity={opp}
              onApplyClick={(o) => setSelectedOppForApply(o)}
              isSavedInitial={opp.savedBy?.includes(user?._id)}
            />
          ))}
        </div>
      )}

      {/* Interactive Application Submission Modal */}
      {selectedOppForApply && (
        <ApplicationModal
          opportunity={selectedOppForApply}
          isOpen={!!selectedOppForApply}
          onClose={() => setSelectedOppForApply(null)}
          onSuccess={() => {
            alert('Application submitted successfully! You can track its status in Applications.');
          }}
        />
      )}

      {/* Create Opportunity Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-lg rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl p-6 relative animate-slide-up max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setShowCreateModal(false)}
              className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-white"
            >
              <X size={20} />
            </button>

            <form onSubmit={handleCreateOpportunity} className="space-y-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                  Publish New Listing
                </span>
                <h2 className="text-xl font-bold text-white mt-0.5">Post Opportunity or Trial</h2>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Title</label>
                <input
                  type="text"
                  placeholder="e.g. U21 First Team Pathway Trials"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:border-emerald-500 focus:outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Organization</label>
                  <input
                    type="text"
                    value={newOrg}
                    onChange={(e) => setNewOrg(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:border-emerald-500 focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Type</label>
                  <select
                    value={newType}
                    onChange={(e) => setNewType(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white"
                  >
                    {types.filter((t) => t !== 'All').map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Location</label>
                  <input
                    type="text"
                    value={newLoc}
                    onChange={(e) => setNewLoc(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:border-emerald-500 focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Application Deadline</label>
                  <input
                    type="date"
                    value={newDeadline}
                    onChange={(e) => setNewDeadline(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:border-emerald-500 focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Target Positions (Comma separated)</label>
                <input
                  type="text"
                  placeholder="e.g. Central Midfielder, Striker, Center Back"
                  value={newPositions}
                  onChange={(e) => setNewPositions(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Description & Requirements</label>
                <textarea
                  rows="3"
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:border-emerald-500 focus:outline-none resize-none"
                  required
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={creating}
                  className="px-5 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs shadow-lg active:scale-95"
                >
                  {creating ? 'Publishing...' : 'Publish Listing'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
