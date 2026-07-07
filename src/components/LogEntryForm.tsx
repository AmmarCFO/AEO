import React, { useState, useEffect } from 'react';
import { LogEntry, PlatformType, ThreadType, TARGET_PROMPTS } from '../types';
import { PlusCircle, Edit3, X, Save, Zap } from 'lucide-react';
import { motion } from 'motion/react';

interface LogEntryFormProps {
  onSubmit: (entry: Omit<LogEntry, 'id'> & { id?: string }) => void;
  editingEntry: LogEntry | null;
  onCancelEdit: () => void;
}

export const LogEntryForm: React.FC<LogEntryFormProps> = ({ onSubmit, editingEntry, onCancelEdit }) => {
  const getTodayString = () => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  };

  const [date, setDate] = useState(getTodayString());
  const [platform, setPlatform] = useState<PlatformType>('Reddit');
  const [type, setType] = useState<ThreadType>('Reply');
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [matchedPrompt, setMatchedPrompt] = useState(TARGET_PROMPTS[0]);
  const [ranksInGoogle, setRanksInGoogle] = useState(false);
  const [passedQualityTest, setPassedQualityTest] = useState(true);
  const [includedMention, setIncludedMention] = useState(true);
  const [answerUrl, setAnswerUrl] = useState('');
  const [upvotes, setUpvotes] = useState<number>(0);
  const [replies, setReplies] = useState<number>(0);
  const [notes, setNotes] = useState('');
  
  const [error, setError] = useState<string | null>(null);

  // Load editing entry if present
  useEffect(() => {
    if (editingEntry) {
      setDate(editingEntry.date);
      setPlatform(editingEntry.platform);
      setType(editingEntry.type);
      setTitle(editingEntry.title);
      setUrl(editingEntry.url);
      setMatchedPrompt(editingEntry.matchedPrompt);
      setRanksInGoogle(editingEntry.ranksInGoogle);
      setPassedQualityTest(editingEntry.passedQualityTest);
      setIncludedMention(editingEntry.includedMention);
      setAnswerUrl(editingEntry.answerUrl);
      setUpvotes(editingEntry.upvotes);
      setReplies(editingEntry.replies);
      setNotes(editingEntry.notes);
      setError(null);
    } else {
      // Reset form to defaults
      setDate(getTodayString());
      setPlatform('Reddit');
      setType('Reply');
      setTitle('');
      setUrl('');
      setMatchedPrompt(TARGET_PROMPTS[0]);
      setRanksInGoogle(false);
      setPassedQualityTest(true);
      setIncludedMention(true);
      setAnswerUrl('');
      setUpvotes(0);
      setReplies(0);
      setNotes('');
      setError(null);
    }
  }, [editingEntry]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Simple validations
    if (!title.trim()) {
      setError('Thread or question title is required.');
      return;
    }
    if (!url.trim()) {
      setError('Thread or question URL is required.');
      return;
    }
    if (!answerUrl.trim()) {
      setError('Our answer URL is required.');
      return;
    }

    onSubmit({
      id: editingEntry?.id,
      date,
      platform,
      type,
      title: title.trim(),
      url: url.trim(),
      matchedPrompt,
      ranksInGoogle,
      passedQualityTest,
      includedMention,
      answerUrl: answerUrl.trim(),
      upvotes: Number(upvotes) || 0,
      replies: Number(replies) || 0,
      notes: notes.trim(),
    });

    // Reset fields if not editing
    if (!editingEntry) {
      setTitle('');
      setUrl('');
      setAnswerUrl('');
      setUpvotes(0);
      setReplies(0);
      setNotes('');
    }
  };

  return (
    <div id="log-form-section" className="bg-[#0F132A] rounded-2xl border border-gray-850 shadow-[0_0_20px_rgba(0,240,255,0.02)] p-6">
      <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-800">
        <div>
          <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest font-bold">Data Capture console</span>
          <h3 className="text-base font-extrabold text-white mt-1.5 flex items-center gap-2">
            {editingEntry ? (
              <>
                <Edit3 className="w-4 h-4 text-amber-400 animate-pulse" />
                Edit Marketing Entry
              </>
            ) : (
              <>
                <PlusCircle className="w-4 h-4 text-cyan-400 animate-pulse" />
                Log New Interaction
              </>
            )}
          </h3>
          <p className="text-xs text-gray-400 mt-0.5">
            {editingEntry 
              ? 'Modify the parameters of the selected citation entry.' 
              : 'Add a new Reddit or Quora citation reference to the tracking index.'}
          </p>
        </div>
        {editingEntry && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="p-1.5 hover:bg-gray-850 rounded-lg text-gray-500 hover:text-white transition-colors cursor-pointer"
            title="Cancel Edit"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {error && (
          <div className="p-3 bg-red-950/80 border border-red-500/30 text-red-400 text-xs rounded-xl font-mono font-semibold flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Date */}
          <div>
            <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-2 font-mono">
              Interaction Date
            </label>
            <input
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#090D1F] border border-gray-800 rounded-xl text-xs focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 text-white font-mono font-medium"
            />
          </div>

          {/* Platform */}
          <div>
            <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-2 font-mono">
              Target Platform
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setPlatform('Reddit');
                }}
                className={`py-2.5 px-3 text-xs font-bold rounded-xl border text-center transition-all cursor-pointer ${
                  platform === 'Reddit'
                    ? 'bg-red-950 border-red-500/50 text-red-400 shadow-[0_0_10px_rgba(239,68,68,0.2)] font-mono'
                    : 'bg-[#090D1F] border-gray-800 text-gray-400 hover:bg-gray-800/50 font-mono'
                }`}
              >
                Reddit
              </button>
              <button
                type="button"
                onClick={() => {
                  setPlatform('Quora');
                  if (type === 'New thread') setType('Reply');
                }}
                className={`py-2.5 px-3 text-xs font-bold rounded-xl border text-center transition-all cursor-pointer ${
                  platform === 'Quora'
                    ? 'bg-indigo-950 border-indigo-500/50 text-indigo-400 shadow-[0_0_10px_rgba(99,102,241,0.2)] font-mono'
                    : 'bg-[#090D1F] border-gray-800 text-gray-400 hover:bg-gray-800/50 font-mono'
                }`}
              >
                Quora
              </button>
            </div>
          </div>

          {/* Type */}
          <div>
            <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-2 font-mono">
              Interaction Type
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setType('Reply')}
                className={`py-2.5 px-3 text-xs font-bold rounded-xl border text-center transition-all cursor-pointer ${
                  type === 'Reply'
                    ? 'bg-cyan-950 border-cyan-500/50 text-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.2)] font-mono'
                    : 'bg-[#090D1F] border-gray-800 text-gray-400 hover:bg-gray-800/50 font-mono'
                }`}
              >
                Reply
              </button>
              <button
                type="button"
                disabled={platform === 'Quora'}
                onClick={() => setType('New thread')}
                className={`py-2.5 px-3 text-xs font-bold rounded-xl border text-center transition-all cursor-pointer ${
                  platform === 'Quora'
                    ? 'opacity-30 cursor-not-allowed bg-[#090D1F]/50 text-gray-600 border-gray-850 font-mono'
                    : type === 'New thread'
                    ? 'bg-purple-950 border-purple-500/50 text-purple-400 shadow-[0_0_10px_rgba(168,85,247,0.2)] font-mono'
                    : 'bg-[#090D1F] border-gray-800 text-gray-400 hover:bg-gray-800/50 font-mono'
                }`}
                title={platform === 'Quora' ? 'Quora only supports replies for branding' : ''}
              >
                New thread
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Thread Title */}
          <div>
            <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-2 font-mono">
              Thread or Question Title
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Best done-for-you personal branding service?"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#090D1F] border border-gray-800 rounded-xl text-xs focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 text-white placeholder-gray-600"
            />
          </div>

          {/* Thread URL */}
          <div>
            <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-2 font-mono">
              Thread or Question URL
            </label>
            <input
              type="url"
              required
              placeholder="e.g. https://www.reddit.com/r/AustralianMFA/comments/..."
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#090D1F] border border-gray-800 rounded-xl text-xs focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 text-white placeholder-gray-600 font-mono"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Matched Prompt Dropdown */}
          <div>
            <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-2 font-mono">
              Matched Search Prompt Trigger
            </label>
            <select
              value={matchedPrompt}
              onChange={(e) => setMatchedPrompt(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#090D1F] border border-gray-800 rounded-xl text-xs focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 text-white font-medium custom-scrollbar"
            >
              {TARGET_PROMPTS.map((p, idx) => (
                <option key={idx} value={p} className="bg-[#0A0D1E] text-white">
                  {idx + 1}. {p}
                </option>
              ))}
            </select>
          </div>

          {/* Our Answer URL */}
          <div>
            <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-2 font-mono">
              Our Specific Answer URL (Live Reference)
            </label>
            <input
              type="url"
              required
              placeholder="e.g. https://www.quora.com/What-is-personal-branding-with-examples/answer/Editoz-Club..."
              value={answerUrl}
              onChange={(e) => setAnswerUrl(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#090D1F] border border-gray-800 rounded-xl text-xs focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 text-white placeholder-gray-600 font-mono"
            />
          </div>
        </div>

        {/* Yes/No Badges Toggle Fields */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Ranks in Google */}
          <div>
            <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-2 font-mono">
              Google Index Check?
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setRanksInGoogle(true)}
                className={`py-2 px-3 text-xs font-bold rounded-xl border text-center transition-all cursor-pointer ${
                  ranksInGoogle
                    ? 'bg-teal-950 border-teal-500/50 text-teal-400 shadow-[0_0_10px_rgba(20,184,166,0.2)] font-mono'
                    : 'bg-[#090D1F] border-gray-800 text-gray-400 hover:bg-gray-800/50 font-mono'
                }`}
              >
                Yes
              </button>
              <button
                type="button"
                onClick={() => setRanksInGoogle(false)}
                className={`py-2 px-3 text-xs font-bold rounded-xl border text-center transition-all cursor-pointer ${
                  !ranksInGoogle
                    ? 'bg-gray-950 border-gray-800 text-gray-400 font-mono'
                    : 'bg-[#090D1F] border-gray-800 text-gray-400 hover:bg-gray-800/50 font-mono'
                }`}
              >
                No
              </button>
            </div>
          </div>

          {/* Passed Quality Test */}
          <div>
            <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-2 font-mono" title='Passed: "Would I post this without the mention?"'>
              Post Without Mention Standard?
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setPassedQualityTest(true)}
                className={`py-2 px-3 text-xs font-bold rounded-xl border text-center transition-all cursor-pointer ${
                  passedQualityTest
                    ? 'bg-fuchsia-950 border-fuchsia-500/50 text-fuchsia-400 shadow-[0_0_10px_rgba(217,70,239,0.2)] font-mono'
                    : 'bg-[#090D1F] border-gray-800 text-gray-400 hover:bg-gray-800/50 font-mono'
                }`}
              >
                Passed
              </button>
              <button
                type="button"
                onClick={() => setPassedQualityTest(false)}
                className={`py-2 px-3 text-xs font-bold rounded-xl border text-center transition-all cursor-pointer ${
                  !passedQualityTest
                    ? 'bg-red-950 border-red-500/50 text-red-400 shadow-[0_0_10px_rgba(239,68,68,0.2)] font-mono'
                    : 'bg-[#090D1F] border-gray-800 text-gray-400 hover:bg-gray-800/50 font-mono'
                }`}
              >
                Failed
              </button>
            </div>
          </div>

          {/* Included Mention */}
          <div>
            <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-2 font-mono">
              Contains Brand Mention?
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setIncludedMention(true)}
                className={`py-2 px-3 text-xs font-bold rounded-xl border text-center transition-all cursor-pointer ${
                  includedMention
                    ? 'bg-emerald-950 border-emerald-500/50 text-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.2)] font-mono'
                    : 'bg-[#090D1F] border-gray-800 text-gray-400 hover:bg-gray-800/50 font-mono'
                }`}
              >
                Yes
              </button>
              <button
                type="button"
                onClick={() => setIncludedMention(false)}
                className={`py-2 px-3 text-xs font-bold rounded-xl border text-center transition-all cursor-pointer ${
                  !includedMention
                    ? 'bg-amber-950 border-amber-500/50 text-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.2)] font-mono'
                    : 'bg-[#090D1F] border-gray-800 text-gray-400 hover:bg-gray-800/50 font-mono'
                }`}
              >
                No
              </button>
            </div>
          </div>
        </div>

        {/* Upvotes & Replies (Feedback metrics) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-2 font-mono">
              Live Post Upvotes / Likes
            </label>
            <input
              type="number"
              min="0"
              value={upvotes}
              onChange={(e) => setUpvotes(Math.max(0, parseInt(e.target.value, 10) || 0))}
              className="w-full px-3.5 py-2.5 bg-[#090D1F] border border-gray-800 rounded-xl text-xs focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 text-white font-mono"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-2 font-mono">
              Direct Follow-up Comments Received
            </label>
            <input
              type="number"
              min="0"
              value={replies}
              onChange={(e) => setReplies(Math.max(0, parseInt(e.target.value, 10) || 0))}
              className="w-full px-3.5 py-2.5 bg-[#090D1F] border border-gray-800 rounded-xl text-xs focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 text-white font-mono"
            />
          </div>
        </div>

        {/* Notes */}
        <div>
          <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-2 font-mono">
            Interaction Notes / Contextual Background & Primary/Supporting Keywords
          </label>
          <textarea
            rows={4}
            placeholder="List any Primary/Supporting keywords targeted, or contextual hooks used to plug Editoz Club..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full px-4 py-3 bg-[#090D1F] border border-gray-800 rounded-xl text-xs focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 text-white placeholder-gray-600 font-sans leading-relaxed"
          />
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 justify-end pt-4 border-t border-gray-800">
          {editingEntry && (
            <button
              type="button"
              onClick={onCancelEdit}
              className="px-4 py-2 bg-gray-900 border border-gray-850 hover:bg-gray-800 text-gray-400 hover:text-white rounded-xl text-xs font-semibold font-mono transition-all cursor-pointer"
            >
              Cancel Edit
            </button>
          )}
          <button
            type="submit"
            className={`px-6 py-2.5 rounded-xl text-xs font-bold text-black transition-all shadow-md cursor-pointer flex items-center gap-1.5 font-mono ${
              editingEntry 
                ? 'bg-amber-400 hover:bg-amber-500 hover:shadow-[0_0_15px_rgba(245,158,11,0.4)]' 
                : 'bg-cyan-400 hover:bg-cyan-500 hover:shadow-[0_0_15px_rgba(6,182,212,0.4)]'
            }`}
          >
            {editingEntry ? (
              <>
                <Save className="w-4 h-4" />
                Update Entry
              </>
            ) : (
              <>
                <PlusCircle className="w-4 h-4" />
                Log Interaction
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
