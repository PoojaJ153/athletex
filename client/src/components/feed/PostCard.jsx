import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { VerifiedBadge } from '../common/Badges';
import {
  Heart,
  MessageSquare,
  Share2,
  MoreHorizontal,
  Trash2,
  Flag,
  Send,
  Sparkles,
} from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

export const PostCard = ({ post, onPostDeleted }) => {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [likesCount, setLikesCount] = useState(post.likes?.length || 0);
  const [isLiked, setIsLiked] = useState(
    post.likes?.some((id) => (typeof id === 'string' ? id : id._id) === user?._id)
  );
  const [showComments, setShowComments] = useState(false);
  const [comments, setComments] = useState([]);
  const [loadingComments, setLoadingComments] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [submittingComment, setSubmittingComment] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [reporting, setReporting] = useState(false);

  const isAuthor = user?._id === post.author?._id;
  const isAdmin = user?.role === 'admin';

  const handleLike = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    try {
      const res = await api.post(`/posts/${post._id}/like`);
      if (res.data.success) {
        setIsLiked(res.data.isLiked);
        setLikesCount(res.data.likesCount);
      }
    } catch (err) {
      console.error('Error liking post:', err);
    }
  };

  const handleToggleComments = async () => {
    if (!showComments && comments.length === 0) {
      try {
        setLoadingComments(true);
        const res = await api.get(`/posts/${post._id}/comments`);
        if (res.data.success) {
          setComments(res.data.data);
        }
      } catch (err) {
        console.error('Error loading comments:', err);
      } finally {
        setLoadingComments(false);
      }
    }
    setShowComments(!showComments);
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim() || !isAuthenticated) return;

    try {
      setSubmittingComment(true);
      const res = await api.post(`/posts/${post._id}/comments`, { content: newComment.trim() });
      if (res.data.success) {
        setComments([...comments, res.data.data]);
        setNewComment('');
      }
    } catch (err) {
      console.error('Error adding comment:', err);
    } finally {
      setSubmittingComment(false);
    }
  };

  const handleDeletePost = async () => {
    if (!window.confirm('Are you sure you want to delete this post?')) return;
    try {
      await api.delete(`/posts/${post._id}`);
      if (onPostDeleted) onPostDeleted(post._id);
    } catch (err) {
      console.error('Error deleting post:', err);
    }
  };

  const handleReportPost = async () => {
    const reason = window.prompt('Please enter the reason for reporting this post (Spam, Harassment, Inappropriate):');
    if (!reason) return;

    try {
      await api.post('/reports', {
        targetType: 'post',
        targetId: post._id,
        reason: 'Inappropriate Content',
        details: reason,
      });
      alert('Thank you. This post has been reported to administration.');
      setShowMenu(false);
    } catch (err) {
      console.error('Error reporting post:', err);
    }
  };

  const getCategoryColor = (cat) => {
    switch (cat) {
      case 'Match': return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      case 'Training': return 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20';
      case 'Achievement': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'Opportunity': return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
      default: return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
    }
  };

  return (
    <div className="glass-card rounded-2xl p-5 border border-slate-800/80 mb-4 transition-all">
      {/* Author Header */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <Link to={`/profile/${post.author?._id}`}>
            <img
              src={
                post.author?.profileImage ||
                'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'
              }
              alt={post.author?.name}
              className="w-11 h-11 rounded-2xl object-cover border border-slate-700 hover:border-emerald-400 transition-colors"
            />
          </Link>

          <div>
            <div className="flex items-center gap-1.5">
              <Link
                to={`/profile/${post.author?._id}`}
                className="font-bold text-sm text-white hover:text-emerald-400 transition-colors"
              >
                {post.author?.name}
              </Link>
              {post.author?.isVerified && <VerifiedBadge size={15} />}
              <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-slate-900 border border-slate-800 text-slate-400">
                {post.author?.role}
              </span>
            </div>

            <div className="flex items-center gap-2 text-[11px] text-slate-400 mt-0.5">
              <span>{new Date(post.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
              <span>•</span>
              <span className={`px-2 py-0.2 rounded-md border text-[10px] font-semibold ${getCategoryColor(post.category)}`}>
                {post.category}
              </span>
            </div>
          </div>
        </div>

        {/* Options Menu */}
        <div className="relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <MoreHorizontal size={18} />
          </button>

          {showMenu && (
            <div className="absolute right-0 mt-1 w-36 rounded-xl bg-slate-900 border border-slate-800 shadow-xl p-1 z-20">
              {(isAuthor || isAdmin) && (
                <button
                  onClick={handleDeletePost}
                  className="w-full flex items-center gap-2 px-3 py-1.5 text-xs text-rose-400 hover:bg-rose-500/10 rounded-lg"
                >
                  <Trash2 size={13} /> Delete Post
                </button>
              )}
              <button
                onClick={handleReportPost}
                className="w-full flex items-center gap-2 px-3 py-1.5 text-xs text-slate-300 hover:bg-slate-800 rounded-lg"
              >
                <Flag size={13} /> Report Post
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Post Text Body */}
      <p className="text-xs sm:text-sm text-slate-200 mt-3.5 leading-relaxed whitespace-pre-line">
        {post.content}
      </p>

      {/* Media Attachments */}
      {post.media?.length > 0 && (
        <div className="mt-3 rounded-2xl overflow-hidden border border-slate-800">
          {post.media[0].type === 'video' ? (
            <div className="aspect-video bg-black flex items-center justify-center">
              <iframe
                src={post.media[0].url}
                title="Post video"
                className="w-full h-full"
                allowFullScreen
              />
            </div>
          ) : (
            <img
              src={post.media[0].url}
              alt="Post attachment"
              className="w-full max-h-96 object-cover"
            />
          )}
        </div>
      )}

      {/* Engagement Actions Bar */}
      <div className="flex items-center justify-between pt-3 mt-3 border-t border-slate-800/60 text-slate-400">
        <div className="flex items-center gap-4">
          <button
            onClick={handleLike}
            className={`flex items-center gap-1.5 text-xs font-semibold transition-colors ${
              isLiked ? 'text-rose-500 font-bold' : 'hover:text-rose-400'
            }`}
          >
            <Heart size={16} className={isLiked ? 'fill-rose-500 text-rose-500' : ''} />
            <span>{likesCount}</span>
          </button>

          <button
            onClick={handleToggleComments}
            className="flex items-center gap-1.5 text-xs font-semibold hover:text-emerald-400 transition-colors"
          >
            <MessageSquare size={16} />
            <span>{post.commentsCount || comments.length}</span>
          </button>
        </div>

        <button
          onClick={() => {
            navigator.clipboard.writeText(window.location.href);
            alert('Post link copied to clipboard!');
          }}
          className="hover:text-white transition-colors"
          title="Share Post"
        >
          <Share2 size={16} />
        </button>
      </div>

      {/* Expandable Comments Drawer */}
      {showComments && (
        <div className="mt-4 pt-3 border-t border-slate-800/80 space-y-3 animate-fade-in">
          {/* Add Comment Input */}
          {isAuthenticated && (
            <form onSubmit={handleAddComment} className="flex items-center gap-2">
              <img
                src={user?.profileImage}
                alt="User"
                className="w-7 h-7 rounded-full object-cover border border-slate-700"
              />
              <input
                type="text"
                placeholder="Write a tactical comment or congratulate..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                className="flex-1 px-3 py-1.5 text-xs rounded-xl bg-slate-950 border border-slate-800 text-white focus:border-emerald-500 focus:outline-none"
              />
              <button
                type="submit"
                disabled={submittingComment || !newComment.trim()}
                className="p-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold disabled:opacity-50 transition-all"
              >
                <Send size={14} />
              </button>
            </form>
          )}

          {/* Comments List */}
          <div className="space-y-2 max-h-60 overflow-y-auto">
            {loadingComments ? (
              <p className="text-center text-xs text-slate-500 py-2">Loading match comments...</p>
            ) : comments.length === 0 ? (
              <p className="text-center text-xs text-slate-500 py-2">Be the first to leave a comment!</p>
            ) : (
              comments.map((c) => (
                <div key={c._id} className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/60 text-xs">
                  <div className="flex items-center justify-between mb-1">
                    <Link
                      to={`/profile/${c.user?._id}`}
                      className="font-bold text-white hover:text-emerald-400 flex items-center gap-1"
                    >
                      <span>{c.user?.name}</span>
                      {c.user?.isVerified && <VerifiedBadge size={12} />}
                    </Link>
                    <span className="text-[10px] text-slate-500">
                      {new Date(c.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-slate-300">{c.content}</p>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};
