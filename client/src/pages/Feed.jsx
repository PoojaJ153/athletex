import React, { useState, useEffect } from 'react';
import { CreatePostModal } from '../components/feed/CreatePostModal';
import { PostCard } from '../components/feed/PostCard';
import { Radio, Sparkles, Trophy, TrendingUp, Users, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export const Feed = () => {
  const { user, isAuthenticated } = useAuth();
  const [posts, setPosts] = useState([]);
  const [category, setCategory] = useState('All');
  const [loading, setLoading] = useState(true);

  const categories = ['All', 'Training', 'Match', 'Achievement', 'Opportunity', 'Career'];

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const url = category === 'All' ? '/posts' : `/posts?category=${category}`;
      const res = await api.get(url);
      if (res.data.success) {
        setPosts(res.data.data);
      }
    } catch (err) {
      console.error('Error fetching posts:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, [category]);

  const handlePostCreated = (newPost) => {
    setPosts([newPost, ...posts]);
  };

  const handlePostDeleted = (deletedId) => {
    setPosts(posts.filter((p) => p._id !== deletedId));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Feed Column */}
        <div className="lg:col-span-8 space-y-4">
          {/* Top Banner */}
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
                COMMUNITY NETWORK
              </span>
              <h1 className="text-2xl font-black text-white flex items-center gap-2">
                <span>Football Match & Training Feed</span>
                <Radio size={20} className="text-emerald-400 animate-pulse" />
              </h1>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all whitespace-nowrap ${
                  category === cat
                    ? 'bg-emerald-500 text-slate-950 shadow-md'
                    : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Inline Post Composer */}
          {isAuthenticated && <CreatePostModal onPostCreated={handlePostCreated} />}

          {/* Posts List */}
          {loading ? (
            <div className="py-20 text-center space-y-3">
              <div className="w-10 h-10 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto" />
              <p className="text-xs text-slate-400">Loading social match posts...</p>
            </div>
          ) : posts.length === 0 ? (
            <div className="glass-card rounded-3xl p-12 text-center border border-slate-800 space-y-3">
              <Radio size={36} className="mx-auto text-slate-600" />
              <h3 className="text-base font-bold text-white">No Posts in this Category</h3>
              <p className="text-xs text-slate-400">Be the first athlete or coach to post an update!</p>
            </div>
          ) : (
            posts.map((post) => (
              <PostCard
                key={post._id}
                post={post}
                onPostDeleted={handlePostDeleted}
              />
            ))
          )}
        </div>

        {/* Right Sidebar Widget */}
        <div className="hidden lg:block lg:col-span-4 space-y-6">
          {/* Trending Football Topics */}
          <div className="glass-card rounded-3xl p-5 border border-slate-800 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
              <TrendingUp size={16} className="text-emerald-400" />
              <span>Trending Discussions</span>
            </h3>
            <div className="space-y-2.5 text-xs">
              <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/80">
                <span className="text-[10px] text-slate-500">Training • 142 posts</span>
                <p className="font-bold text-white mt-0.5">#MidfieldScanningSpeed</p>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/80">
                <span className="text-[10px] text-slate-500">Trials • 89 posts</span>
                <p className="font-bold text-white mt-0.5">#SummerScoutingShowcase</p>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/80">
                <span className="text-[10px] text-slate-500">Tactics • 67 posts</span>
                <p className="font-bold text-white mt-0.5">#InvertedWingbacks</p>
              </div>
            </div>
          </div>

          {/* Quick Opportunity Spotlight */}
          <div className="glass-card rounded-3xl p-5 border border-slate-800 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
              <Trophy size={16} className="text-amber-400" />
              <span>Scouting Spotlight</span>
            </h3>
            <p className="text-xs text-slate-400">
              Metro City FC is actively evaluating U21 candidates for upcoming invitationals.
            </p>
            <Link
              to="/opportunities"
              className="inline-flex items-center gap-1 text-xs font-bold text-emerald-400 hover:underline"
            >
              <span>Browse Open Trials</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
