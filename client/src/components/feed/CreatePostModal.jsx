import React, { useState } from 'react';
import { Image, Video, Sparkles, Send, X } from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

export const CreatePostModal = ({ onPostCreated }) => {
  const { user } = useAuth();
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('Training');
  const [mediaUrl, setMediaUrl] = useState('');
  const [mediaType, setMediaType] = useState('image');
  const [showMediaInput, setShowMediaInput] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const categories = ['Training', 'Match', 'Achievement', 'Career', 'Opportunity', 'General'];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim() && !mediaUrl.trim()) {
      setError('Please write some content or provide a media URL');
      return;
    }

    try {
      setSubmitting(true);
      setError('');

      const media = mediaUrl.trim()
        ? [{ url: mediaUrl.trim(), type: mediaType }]
        : [];

      const res = await api.post('/posts', {
        content: content.trim(),
        category,
        media,
      });

      if (res.data.success) {
        setContent('');
        setMediaUrl('');
        setShowMediaInput(false);
        if (onPostCreated) onPostCreated(res.data.data);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to publish post');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="glass-card rounded-2xl p-4 border border-slate-800/80 mb-6">
      <div className="flex items-start gap-3">
        <img
          src={user?.profileImage}
          alt={user?.name}
          className="w-10 h-10 rounded-xl object-cover border border-slate-700 mt-1 flex-shrink-0"
        />

        <div className="flex-1 space-y-3">
          <textarea
            rows="3"
            placeholder={`What match insights or training updates do you want to share, ${user?.name?.split(' ')[0]}?`}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full bg-slate-950/60 rounded-xl p-3 text-xs sm:text-sm text-white placeholder-slate-500 border border-slate-800/80 focus:border-emerald-500 focus:outline-none resize-none leading-relaxed"
          />

          {showMediaInput && (
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-2 animate-slide-up">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Attach Media URL (Unsplash image or YouTube match clip)</span>
                <button onClick={() => setShowMediaInput(false)} className="hover:text-white">
                  <X size={14} />
                </button>
              </div>
              <div className="flex gap-2">
                <select
                  value={mediaType}
                  onChange={(e) => setMediaType(e.target.value)}
                  className="px-2 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white"
                >
                  <option value="image">Image</option>
                  <option value="video">Video</option>
                </select>
                <input
                  type="url"
                  placeholder="https://images.unsplash.com/... or https://..."
                  value={mediaUrl}
                  onChange={(e) => setMediaUrl(e.target.value)}
                  className="flex-1 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>
          )}

          {error && <p className="text-xs text-rose-400 font-semibold">{error}</p>}

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800/60">
            {/* Category Tags Picker */}
            <div className="flex items-center gap-1.5 overflow-x-auto py-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border transition-all ${
                    category === cat
                      ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40'
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Media & Submit Actions */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowMediaInput(!showMediaInput)}
                className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-white transition-colors"
                title="Add Media Link"
              >
                <Image size={16} />
              </button>

              <button
                type="button"
                onClick={handleSubmit}
                disabled={submitting || (!content.trim() && !mediaUrl.trim())}
                className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow-lg shadow-emerald-500/20 active:scale-95 disabled:opacity-40 transition-all"
              >
                <Send size={13} />
                <span>{submitting ? 'Posting...' : 'Share Update'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
