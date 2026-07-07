import React, { useState, useMemo, useRef } from 'react';
import { LogEntry, PlatformType, ThreadType, TARGET_PROMPTS } from '../types';
import { exportToCSV, importFromCSV } from '../utils/csv';
import { 
  Search, Filter, ArrowUpDown, Edit, Trash2, Download, Upload, 
  ChevronDown, CheckCircle, XCircle, ExternalLink, Calendar, MessageSquare, AlertCircle, RefreshCw
} from 'lucide-react';
import { motion } from 'motion/react';

interface EntriesTableProps {
  entries: LogEntry[];
  onEdit: (entry: LogEntry) => void;
  onDelete: (id: string) => void;
  onImport: (newEntries: LogEntry[]) => void;
}

type SortField = 'date' | 'title' | 'upvotes' | 'replies' | 'platform';
type SortOrder = 'asc' | 'desc';

export const EntriesTable: React.FC<EntriesTableProps> = ({ entries, onEdit, onDelete, onImport }) => {
  // Filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [platformFilter, setPlatformFilter] = useState<'All' | PlatformType>('All');
  const [promptFilter, setPromptFilter] = useState<string>('All');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  // Sorting state
  const [sortField, setSortField] = useState<SortField>('date');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');

  // File ref for CSV import
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Sorting handler
  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('desc'); // Default to descending on new field
    }
  };

  // Filter & Search Logic
  const filteredEntries = useMemo(() => {
    return entries
      .filter(entry => {
        // Platform filter
        if (platformFilter !== 'All' && entry.platform !== platformFilter) return false;

        // Prompt filter
        if (promptFilter !== 'All' && entry.matchedPrompt !== promptFilter) return false;

        // Date range filter
        if (startDate && entry.date < startDate) return false;
        if (endDate && entry.date > endDate) return false;

        // Search query
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          return (
            entry.title.toLowerCase().includes(q) ||
            entry.matchedPrompt.toLowerCase().includes(q) ||
            entry.notes.toLowerCase().includes(q) ||
            entry.url.toLowerCase().includes(q) ||
            entry.answerUrl.toLowerCase().includes(q)
          );
        }

        return true;
      })
      .sort((a, b) => {
        let valA = a[sortField];
        let valB = b[sortField];

        if (typeof valA === 'string') {
          valA = (valA as string).toLowerCase();
          valB = (valB as string).toLowerCase();
        }

        if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
        if (valA > valB) return sortOrder === 'asc' ? 1 : -1;
        return 0;
      });
  }, [entries, platformFilter, promptFilter, startDate, endDate, searchQuery, sortField, sortOrder]);

  // CSV Export
  const handleExport = () => {
    if (entries.length === 0) {
      alert('No entries to export.');
      return;
    }
    const csvContent = exportToCSV(entries);
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `editoz_community_tracker_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // CSV Import
  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      if (text) {
        try {
          const imported = importFromCSV(text);
          if (imported.length > 0) {
            onImport(imported);
            alert(`Successfully imported ${imported.length} logs!`);
          } else {
            alert('No valid logs found in the CSV. Please ensure you use the correct template headers.');
          }
        } catch (error) {
          alert('Failed to parse CSV. Please verify file integrity.');
        }
      }
    };
    reader.readAsText(file);
    // Reset file input
    e.target.value = '';
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setPlatformFilter('All');
    setPromptFilter('All');
    setStartDate('');
    setEndDate('');
  };

  return (
    <div className="bg-[#0F132A] rounded-2xl border border-gray-850 overflow-hidden shadow-[0_0_20px_rgba(0,240,255,0.01)]">
      {/* Table Header & CSV Controls */}
      <div className="p-6 border-b border-gray-800 flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-[#0A0D1E]/60">
        <div>
          <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest font-bold">Citation Registry</span>
          <h3 className="text-base font-extrabold text-white mt-1">Interaction Log & Archive</h3>
          <p className="text-xs text-gray-400 mt-0.5">
            Displaying {filteredEntries.length} of {entries.length} recorded marketing citations.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* CSV Import */}
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept=".csv"
            className="hidden"
          />
          <button
            onClick={handleImportClick}
            className="px-4 py-2 bg-[#090D1F] border border-gray-800 text-gray-300 hover:text-white hover:border-cyan-500/50 transition-all rounded-xl text-xs font-mono font-bold flex items-center gap-1.5 cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5 text-cyan-400" />
            Import CSV
          </button>

          {/* CSV Export */}
          <button
            onClick={handleExport}
            className="px-4 py-2 bg-[#090D1F] border border-gray-800 text-gray-300 hover:text-white hover:border-cyan-500/50 transition-all rounded-xl text-xs font-mono font-bold flex items-center gap-1.5 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-teal-400" />
            Export CSV
          </button>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="p-6 border-b border-gray-800 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Search Input */}
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-500">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              placeholder="Search title, prompt, notes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3.5 py-2.5 bg-[#090D1F] border border-gray-800 rounded-xl text-xs focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 text-white placeholder-gray-600 font-mono"
            />
          </div>

          {/* Platform Filter */}
          <div>
            <select
              value={platformFilter}
              onChange={(e) => setPlatformFilter(e.target.value as 'All' | PlatformType)}
              className="w-full px-3.5 py-2.5 bg-[#090D1F] border border-gray-800 rounded-xl text-xs text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 font-mono"
            >
              <option value="All" className="bg-[#0A0D1E] text-white">All Platforms</option>
              <option value="Reddit" className="bg-[#0A0D1E] text-white">Reddit</option>
              <option value="Quora" className="bg-[#0A0D1E] text-white">Quora</option>
            </select>
          </div>

          {/* Prompt Filter */}
          <div>
            <select
              value={promptFilter}
              onChange={(e) => setPromptFilter(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#090D1F] border border-gray-800 rounded-xl text-xs text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 font-mono truncate"
            >
              <option value="All" className="bg-[#0A0D1E] text-white">All Prompts</option>
              {TARGET_PROMPTS.map((p, idx) => (
                <option key={idx} value={p} className="bg-[#0A0D1E] text-white">
                  {idx + 1}. {p}
                </option>
              ))}
            </select>
          </div>

          {/* Date Range Inputs */}
          <div className="flex items-center gap-2">
            <input
              type="date"
              placeholder="Start"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full px-2 py-2.5 bg-[#090D1F] border border-gray-800 rounded-xl text-[10px] text-white focus:outline-none focus:border-cyan-500 font-mono"
              title="Start Date"
            />
            <span className="text-gray-600 text-xs font-mono">to</span>
            <input
              type="date"
              placeholder="End"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full px-2 py-2.5 bg-[#090D1F] border border-gray-800 rounded-xl text-[10px] text-white focus:outline-none focus:border-cyan-500 font-mono"
              title="End Date"
            />
          </div>
        </div>

        {/* Clear Filters Button */}
        {(searchQuery || platformFilter !== 'All' || promptFilter !== 'All' || startDate || endDate) && (
          <div className="flex justify-end">
            <button
              onClick={handleResetFilters}
              className="text-xs font-bold text-red-400 hover:text-red-300 transition-all cursor-pointer flex items-center gap-1 font-mono"
            >
              <RefreshCw className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '3s' }} />
              Clear filters
            </button>
          </div>
        )}
      </div>

      {/* Main Table View */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[1100px] font-sans">
          <thead>
            <tr className="bg-[#0A0D1E] border-b border-gray-800/80">
              <th 
                className="p-4 text-[10px] font-bold text-gray-400 uppercase tracking-wider cursor-pointer hover:text-white select-none font-mono"
                onClick={() => handleSort('date')}
              >
                <div className="flex items-center gap-1.5">
                  Date
                  <ArrowUpDown className="w-3.5 h-3.5 text-cyan-400" />
                </div>
              </th>
              <th 
                className="p-4 text-[10px] font-bold text-gray-400 uppercase tracking-wider cursor-pointer hover:text-white select-none font-mono"
                onClick={() => handleSort('platform')}
              >
                <div className="flex items-center gap-1.5">
                  Platform
                  <ArrowUpDown className="w-3.5 h-3.5 text-cyan-400" />
                </div>
              </th>
              <th className="p-4 text-[10px] font-bold text-gray-400 uppercase tracking-wider font-mono">Type</th>
              <th 
                className="p-4 text-[10px] font-bold text-gray-400 uppercase tracking-wider cursor-pointer hover:text-white select-none max-w-xs font-mono"
                onClick={() => handleSort('title')}
              >
                <div className="flex items-center gap-1.5">
                  Thread / Question Details
                  <ArrowUpDown className="w-3.5 h-3.5 text-cyan-400" />
                </div>
              </th>
              <th className="p-4 text-[10px] font-bold text-gray-400 uppercase tracking-wider max-w-xs font-mono">Matched Google Prompt</th>
              <th className="p-4 text-[10px] font-bold text-gray-400 uppercase tracking-wider text-center font-mono">Ranks</th>
              <th className="p-4 text-[10px] font-bold text-gray-400 uppercase tracking-wider text-center font-mono">Quality</th>
              <th className="p-4 text-[10px] font-bold text-gray-400 uppercase tracking-wider text-center font-mono">Mention</th>
              <th 
                className="p-4 text-[10px] font-bold text-gray-400 uppercase tracking-wider cursor-pointer hover:text-white select-none text-center font-mono"
                onClick={() => handleSort('upvotes')}
              >
                <div className="flex items-center justify-center gap-1.5">
                  Upvotes
                  <ArrowUpDown className="w-3.5 h-3.5 text-cyan-400" />
                </div>
              </th>
              <th 
                className="p-4 text-[10px] font-bold text-gray-400 uppercase tracking-wider cursor-pointer hover:text-white select-none text-center font-mono"
                onClick={() => handleSort('replies')}
              >
                <div className="flex items-center justify-center gap-1.5">
                  Replies
                  <ArrowUpDown className="w-3.5 h-3.5 text-cyan-400" />
                </div>
              </th>
              <th className="p-4 text-[10px] font-bold text-gray-400 uppercase tracking-wider text-right font-mono">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-850">
            {filteredEntries.length === 0 ? (
              <tr>
                <td colSpan={11} className="p-10 text-center text-gray-500 text-xs font-mono">
                  <AlertCircle className="w-7 h-7 text-gray-600 mx-auto mb-2 animate-bounce" />
                  No matching entries found. Adjust filters or log a new interaction.
                </td>
              </tr>
            ) : (
              filteredEntries.map(entry => (
                <tr key={entry.id} className="hover:bg-[#121836]/60 transition-colors">
                  {/* Date */}
                  <td className="p-4 text-xs font-medium text-gray-300 whitespace-nowrap font-mono">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-gray-500" />
                      {entry.date}
                    </div>
                  </td>

                  {/* Platform */}
                  <td className="p-4 whitespace-nowrap">
                    {entry.platform === 'Reddit' ? (
                      <span className="px-2.5 py-1 bg-red-950/60 text-red-400 rounded text-[9px] font-extrabold uppercase border border-red-900/30">
                        Reddit
                      </span>
                    ) : (
                      <span className="px-2.5 py-1 bg-indigo-950/60 text-indigo-400 rounded text-[9px] font-extrabold uppercase border border-indigo-900/30">
                        Quora
                      </span>
                    )}
                  </td>

                  {/* Type */}
                  <td className="p-4 whitespace-nowrap">
                    {entry.type === 'Reply' ? (
                      <span className="px-2 py-0.5 bg-gray-900 text-gray-400 rounded text-[9px] font-mono border border-gray-800">
                        Reply
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 bg-purple-950/60 text-purple-400 rounded text-[9px] font-mono border border-purple-900/30">
                        Thread
                      </span>
                    )}
                  </td>

                  {/* Title & URLs */}
                  <td className="p-4 max-w-xs">
                    <div className="flex flex-col gap-1.5">
                      <a 
                        href={entry.url} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="text-xs font-bold text-white hover:text-cyan-400 hover:underline flex items-start gap-1 leading-normal"
                      >
                        <span className="truncate max-w-[200px]">{entry.title}</span>
                        <ExternalLink className="w-3 h-3 flex-shrink-0 text-gray-500 mt-0.5" />
                      </a>
                      <a 
                        href={entry.answerUrl} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="text-[10px] text-[#00F0FF] font-mono font-medium hover:underline flex items-center gap-0.5"
                      >
                        Our Live Post
                        <ExternalLink className="w-2.5 h-2.5" />
                      </a>
                      {entry.notes && (
                        <p className="text-[10px] text-gray-500 italic truncate max-w-[220px]" title={entry.notes}>
                          "{entry.notes}"
                        </p>
                      )}
                    </div>
                  </td>

                  {/* Matched Google Prompt */}
                  <td className="p-4 max-w-xs">
                    <p className="text-xs text-gray-300 font-mono truncate max-w-[200px]" title={entry.matchedPrompt}>
                      {entry.matchedPrompt}
                    </p>
                  </td>

                  {/* Ranks in Google */}
                  <td className="p-4 text-center">
                    {entry.ranksInGoogle ? (
                      <span className="inline-flex items-center text-teal-400 shadow-[0_0_10px_rgba(20,184,166,0.3)]" title="Ranks on Google">
                        <CheckCircle className="w-4 h-4" />
                      </span>
                    ) : (
                      <span className="inline-flex items-center text-gray-700" title="Does not rank yet">
                        <XCircle className="w-4 h-4" />
                      </span>
                    )}
                  </td>

                  {/* Passed Test */}
                  <td className="p-4 text-center">
                    {entry.passedQualityTest ? (
                      <span className="inline-flex items-center text-fuchsia-400 shadow-[0_0_10px_rgba(217,70,239,0.3)]" title="Standalone quality approved">
                        <CheckCircle className="w-4 h-4" />
                      </span>
                    ) : (
                      <span className="inline-flex items-center text-red-500" title="Failed quality threshold">
                        <XCircle className="w-4 h-4" />
                      </span>
                    )}
                  </td>

                  {/* Included Mention */}
                  <td className="p-4 text-center">
                    {entry.includedMention ? (
                      <span className="inline-flex items-center text-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.3)]" title="Includes brand link">
                        <CheckCircle className="w-4 h-4" />
                      </span>
                    ) : (
                      <span className="inline-flex items-center text-amber-500" title="No brand link found">
                        <XCircle className="w-4 h-4" />
                      </span>
                    )}
                  </td>

                  {/* Upvotes */}
                  <td className="p-4 text-center text-xs font-extrabold text-teal-400 font-mono">
                    {entry.upvotes}
                  </td>

                  {/* Replies */}
                  <td className="p-4 text-center text-xs font-extrabold text-purple-400 font-mono">
                    {entry.replies}
                  </td>

                  {/* Actions */}
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => onEdit(entry)}
                        className="p-1.5 text-gray-500 hover:text-amber-400 hover:bg-[#1E190D] border border-transparent hover:border-amber-500/30 rounded-lg transition-all cursor-pointer"
                        title="Edit Entry"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => {
                          if (confirm('Are you sure you want to delete this interaction entry? This cannot be undone.')) {
                            onDelete(entry.id);
                          }
                        }}
                        className="p-1.5 text-gray-500 hover:text-red-400 hover:bg-[#160E16] border border-transparent hover:border-red-500/30 rounded-lg transition-all cursor-pointer"
                        title="Delete Entry"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
