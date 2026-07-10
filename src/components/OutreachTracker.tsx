import React, { useState, useMemo } from 'react';
import { OutreachEntry } from '../types';
import { 
  Search, PlusCircle, Edit3, Trash2, Calendar, Mail, ExternalLink, 
  Send, ShieldCheck, Save, X, ThumbsUp, AlertCircle, RefreshCw
} from 'lucide-react';
import { motion } from 'motion/react';

interface OutreachTrackerProps {
  entries: OutreachEntry[];
  onAddEntry: (entry: OutreachEntry) => void;
  onUpdateEntry: (entry: OutreachEntry) => void;
  onDeleteEntry: (id: string) => void;
}

export const OutreachTracker: React.FC<OutreachTrackerProps> = ({ 
  entries, 
  onAddEntry, 
  onUpdateEntry, 
  onDeleteEntry 
}) => {
  const getTodayString = () => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  };

  // State for form
  const [editingId, setEditingId] = useState<string | null>(null);
  const [date, setDate] = useState(getTodayString());
  const [targetBlog, setTargetBlog] = useState('');
  const [authorName, setAuthorName] = useState('');
  const [url, setUrl] = useState('');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<OutreachEntry['status']>('Sent');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | OutreachEntry['status']>('All');

  // Trigger form editing
  const handleEdit = (entry: OutreachEntry) => {
    setEditingId(entry.id);
    setDate(entry.date);
    setTargetBlog(entry.targetBlog);
    setAuthorName(entry.authorName);
    setUrl(entry.url);
    setEmail(entry.email);
    setStatus(entry.status);
    setNotes(entry.notes);
    setError(null);
    
    // Smooth scroll to form
    const element = document.getElementById('outreach-form-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setDate(getTodayString());
    setTargetBlog('');
    setAuthorName('');
    setUrl('');
    setEmail('');
    setStatus('Sent');
    setNotes('');
    setError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!targetBlog.trim()) {
      setError('Target Blog Name is required.');
      return;
    }
    if (!url.trim()) {
      setError('Article URL is required.');
      return;
    }
    if (!email.trim()) {
      setError('Contact Email / Form URL is required.');
      return;
    }

    const payload: OutreachEntry = {
      id: editingId || 'outr_' + Math.random().toString(36).substr(2, 9),
      date,
      targetBlog: targetBlog.trim(),
      authorName: authorName.trim() || 'Unspecified',
      url: url.trim(),
      email: email.trim(),
      status,
      notes: notes.trim()
    };

    if (editingId) {
      onUpdateEntry(payload);
      setEditingId(null);
    } else {
      onAddEntry(payload);
    }

    // Reset Form
    setDate(getTodayString());
    setTargetBlog('');
    setAuthorName('');
    setUrl('');
    setEmail('');
    setStatus('Sent');
    setNotes('');
  };

  // Filter logic
  const filteredEntries = useMemo(() => {
    return entries.filter(entry => {
      if (statusFilter !== 'All' && entry.status !== statusFilter) return false;
      
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          entry.targetBlog.toLowerCase().includes(q) ||
          entry.authorName.toLowerCase().includes(q) ||
          entry.notes.toLowerCase().includes(q) ||
          entry.email.toLowerCase().includes(q) ||
          entry.url.toLowerCase().includes(q)
        );
      }
      return true;
    }).sort((a, b) => b.date.localeCompare(a.date));
  }, [entries, searchQuery, statusFilter]);

  // Overall metrics calculations
  const totalSent = entries.length;
  const totalSecured = entries.filter(e => e.status === 'Link Secured').length;
  const totalRepliesCount = entries.filter(e => e.status === 'Replied' || e.status === 'Link Secured').length;
  const replyRate = totalSent > 0 ? Math.round((totalRepliesCount / totalSent) * 100) : 0;
  const placementRate = totalSent > 0 ? Math.round((totalSecured / totalSent) * 100) : 0;

  return (
    <div className="space-y-8">
      {/* Overview Block */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        <div className="p-5 bg-white border border-slate-200 rounded-2xl flex items-center gap-4">
          <div className="p-3 bg-cyan-100 text-cyan-600 rounded-xl">
            <Send className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xl font-extrabold text-slate-900 block">{totalSent}</span>
            <span className="text-[11px] text-slate-500 font-bold uppercase tracking-wider">Pitches Emailed</span>
          </div>
        </div>

        <div className="p-5 bg-white border border-slate-200 rounded-2xl flex items-center gap-4">
          <div className="p-3 bg-teal-100 text-teal-600 rounded-xl">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xl font-extrabold text-slate-900 block">{totalSecured}</span>
            <span className="text-[11px] text-slate-500 font-bold uppercase tracking-wider">Links Secured</span>
          </div>
        </div>

        <div className="p-5 bg-white border border-slate-200 rounded-2xl flex items-center gap-4">
          <div className="p-3 bg-amber-100 text-amber-600 rounded-xl">
            <ThumbsUp className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xl font-extrabold text-slate-900 block">{replyRate}%</span>
            <span className="text-[11px] text-slate-500 font-bold uppercase tracking-wider">Response Rate</span>
          </div>
        </div>

        <div className="p-5 bg-[#111E36] border border-cyan-500/20 text-white rounded-2xl flex items-center gap-4 shadow-sm">
          <div className="p-3 bg-cyan-950 text-cyan-400 rounded-xl">
            <Mail className="w-5 h-5 animate-bounce" style={{ animationDuration: '3s' }} />
          </div>
          <div>
            <span className="text-base font-extrabold block text-cyan-300">2 Pitches / Day</span>
            <span className="text-[10px] text-slate-300 font-semibold uppercase tracking-wider">Weekly Target: 14</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Table/Directory view */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
            
            {/* Toolbar */}
            <div className="p-4 bg-slate-50/70 border-b border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-3">
              <div className="relative w-full sm:w-72">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 pointer-events-none">
                  <Search className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  placeholder="Search target listicles, authors, emails..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3.5 py-1.5 bg-white border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-cyan-500 text-slate-800"
                />
              </div>

              <div className="flex gap-2">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as any)}
                  className="px-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 focus:outline-none"
                >
                  <option value="All">All Statuses</option>
                  <option value="Sent">Sent</option>
                  <option value="Replied">Replied</option>
                  <option value="Link Secured">Link Secured</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>
            </div>

            {/* List Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[700px]">
                <thead>
                  <tr className="bg-slate-50 text-[10px] uppercase tracking-wider font-extrabold text-slate-500 border-b border-slate-200">
                    <th className="p-4">Pitch Date</th>
                    <th className="p-4">Target Author & Blog Name</th>
                    <th className="p-4">Direct Email</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {filteredEntries.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="p-8 text-center text-xs text-slate-400 italic">
                        No pitches logged matching your query. Record your latest outreach email below!
                      </td>
                    </tr>
                  ) : (
                    filteredEntries.map(pitch => {
                      let badgeColor = 'bg-slate-100 text-slate-600';
                      if (pitch.status === 'Link Secured') badgeColor = 'bg-emerald-100 text-emerald-800';
                      else if (pitch.status === 'Replied') badgeColor = 'bg-amber-100 text-amber-800';
                      else if (pitch.status === 'Rejected') badgeColor = 'bg-red-100 text-red-800';

                      return (
                        <tr key={pitch.id} className="hover:bg-slate-50/50 transition-colors">
                          <td className="p-4 text-xs font-mono text-slate-500 whitespace-nowrap">
                            <div className="flex items-center gap-1.5">
                              <Calendar className="w-3.5 h-3.5 text-slate-400" />
                              {pitch.date}
                            </div>
                          </td>
                          <td className="p-4 max-w-xs">
                            <div className="space-y-1">
                              <a 
                                href={pitch.url} 
                                target="_blank" 
                                rel="noreferrer" 
                                className="text-xs font-bold text-slate-900 hover:text-cyan-600 hover:underline flex items-start gap-1"
                              >
                                {pitch.targetBlog}
                                <ExternalLink className="w-3 h-3 text-slate-400 flex-shrink-0 mt-0.5" />
                              </a>
                              <p className="text-[10px] text-slate-500">
                                Author: <span className="font-semibold text-slate-700">{pitch.authorName}</span>
                              </p>
                              {pitch.notes && <p className="text-[10px] text-slate-500 italic truncate max-w-[200px]" title={pitch.notes}>"{pitch.notes}"</p>}
                            </div>
                          </td>
                          <td className="p-4 text-xs font-mono text-slate-600 whitespace-nowrap">
                            {pitch.email}
                          </td>
                          <td className="p-4 whitespace-nowrap">
                            <span className={`px-2.5 py-1 rounded-full text-[9px] font-extrabold uppercase ${badgeColor}`}>
                              {pitch.status}
                            </span>
                          </td>
                          <td className="p-4 text-right">
                            <div className="flex justify-end gap-1.5">
                              <button
                                onClick={() => handleEdit(pitch)}
                                className="p-1 text-slate-400 hover:text-amber-500 hover:bg-amber-50 rounded transition-all cursor-pointer"
                                title="Edit Pitch"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => {
                                  if (confirm('Delete this outreach pitch log?')) {
                                    onDeleteEntry(pitch.id);
                                  }
                                }}
                                className="p-1 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded transition-all cursor-pointer"
                                title="Delete Pitch"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Form panel */}
        <div id="outreach-form-section" className="bg-[#0F132A] rounded-2xl border border-gray-850 p-5 text-white h-fit">
          <div className="pb-3 border-b border-gray-800 mb-4">
            <span className="text-[9px] font-mono text-cyan-400 uppercase tracking-widest block font-bold">Email Outreach System</span>
            <h4 className="text-sm font-extrabold flex items-center gap-1.5">
              {editingId ? <><Edit3 className="w-4 h-4 text-amber-400" /> Edit Pitch Record</> : <><PlusCircle className="w-4 h-4 text-cyan-400" /> Log Outreach Pitch</>}
            </h4>
            <p className="text-[11px] text-gray-400 mt-0.5 font-sans">Record outreach metrics to personal branding listicle and blog authors.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 font-sans">
            {error && (
              <div className="p-2.5 bg-red-950/80 border border-red-500/30 text-red-400 text-[11px] rounded-lg font-mono flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping" />
                {error}
              </div>
            )}

            {/* Date */}
            <div>
              <label className="block text-[10px] font-bold text-gray-300 uppercase tracking-wider mb-1 font-mono">Outreach Date</label>
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3 py-2 bg-[#090D1F] border border-gray-800 rounded-xl text-xs focus:outline-none focus:border-cyan-500 text-white font-mono"
              />
            </div>

            {/* Target Blog Name */}
            <div>
              <label className="block text-[10px] font-bold text-gray-300 uppercase tracking-wider mb-1 font-mono">Target Blog / Listicle Name</label>
              <input
                type="text"
                required
                placeholder="e.g. Forbes Business Council"
                value={targetBlog}
                onChange={(e) => setTargetBlog(e.target.value)}
                className="w-full px-3 py-2 bg-[#090D1F] border border-gray-800 rounded-xl text-xs focus:outline-none focus:border-cyan-500 text-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              {/* Author Name */}
              <div>
                <label className="block text-[10px] font-bold text-gray-300 uppercase tracking-wider mb-1 font-mono">Author Name</label>
                <input
                  type="text"
                  placeholder="e.g. Sarah Jenkins"
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  className="w-full px-3 py-2 bg-[#090D1F] border border-gray-800 rounded-xl text-xs focus:outline-none focus:border-cyan-500 text-white"
                />
              </div>

              {/* Status */}
              <div>
                <label className="block text-[10px] font-bold text-gray-300 uppercase tracking-wider mb-1 font-mono">Outreach Status</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as any)}
                  className="w-full px-3 py-2 bg-[#090D1F] border border-gray-800 rounded-xl text-xs focus:outline-none focus:border-cyan-500 text-white"
                >
                  <option value="Sent">Sent</option>
                  <option value="Replied">Replied</option>
                  <option value="Link Secured">Link Secured</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>
            </div>

            {/* Email Contact details */}
            <div>
              <label className="block text-[10px] font-bold text-gray-300 uppercase tracking-wider mb-1 font-mono">Contact Email / Submit Form URL</label>
              <input
                type="text"
                required
                placeholder="e.g. sarah@forbes.com or form url"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 bg-[#090D1F] border border-gray-800 rounded-xl text-xs focus:outline-none focus:border-cyan-500 text-white font-mono"
              />
            </div>

            {/* Target Article link */}
            <div>
              <label className="block text-[10px] font-bold text-gray-300 uppercase tracking-wider mb-1 font-mono">Target Article/Listicle Link</label>
              <input
                type="url"
                required
                placeholder="e.g. https://forbes.com/best-branding-agencies/"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="w-full px-3 py-2 bg-[#090D1F] border border-gray-800 rounded-xl text-xs focus:outline-none focus:border-cyan-500 text-white font-mono"
              />
            </div>

            {/* Notes / Pitch text */}
            <div>
              <label className="block text-[10px] font-bold text-gray-300 uppercase tracking-wider mb-1 font-mono">Email Subject / Pitch Angle Details</label>
              <textarea
                rows={3}
                placeholder="Details of what was pitched, requested anchor text, and follow up reminders..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full px-3 py-2 bg-[#090D1F] border border-gray-800 rounded-xl text-xs focus:outline-none focus:border-cyan-500 text-white leading-relaxed"
              />
            </div>

            <div className="flex gap-2 justify-end pt-3 border-t border-gray-800">
              {editingId && (
                <button
                  type="button"
                  onClick={handleCancelEdit}
                  className="px-3.5 py-2 bg-gray-950 border border-gray-800 hover:bg-gray-900 text-gray-400 rounded-xl text-xs font-bold font-mono transition-all cursor-pointer"
                >
                  Cancel
                </button>
              )}
              <button
                type="submit"
                className={`px-5 py-2 rounded-xl text-xs font-bold text-black font-mono transition-all flex items-center gap-1 cursor-pointer ${
                  editingId ? 'bg-amber-400 hover:bg-amber-50' : 'bg-cyan-400 hover:bg-cyan-500'
                }`}
              >
                <Save className="w-3.5 h-3.5" />
                {editingId ? 'Update Pitch' : 'Record Pitch'}
              </button>
            </div>
          </form>
        </div>

      </div>
    </div>
  );
};
