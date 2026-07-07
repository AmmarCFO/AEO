import React, { useMemo, useState } from 'react';
import { LogEntry, TARGET_PROMPTS } from '../types';
import { getWeekStartString, formatWeekStart } from '../utils/dateHelpers';
import { 
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer 
} from 'recharts';
import { BarChart3, TrendingUp, Inbox, CheckCircle, AlertCircle, Sparkles, Filter, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

interface DashboardChartsProps {
  entries: LogEntry[];
}

export const DashboardCharts: React.FC<DashboardChartsProps> = ({ entries }) => {
  // 1. Group replies per week (Reddit vs Quora)
  const weeklyRepliesData = useMemo(() => {
    const groupMap: { [key: string]: { reddit: number; quora: number } } = {};

    entries.forEach(entry => {
      if (entry.type !== 'Reply') return;
      const weekKey = getWeekStartString(entry.date);
      if (!groupMap[weekKey]) {
        groupMap[weekKey] = { reddit: 0, quora: 0 };
      }
      if (entry.platform === 'Reddit') {
        groupMap[weekKey].reddit += 1;
      } else {
        groupMap[weekKey].quora += 1;
      }
    });

    // Sort weeks chronologically
    return Object.keys(groupMap)
      .sort()
      .map(weekKey => ({
        weekKey,
        displayWeek: formatWeekStart(weekKey),
        Reddit: groupMap[weekKey].reddit,
        Quora: groupMap[weekKey].quora,
      }));
  }, [entries]);

  // 2. Group traction per week (Total Upvotes & Comments Received)
  const weeklyTractionData = useMemo(() => {
    const groupMap: { [key: string]: { upvotes: number; replies: number } } = {};

    entries.forEach(entry => {
      const weekKey = getWeekStartString(entry.date);
      if (!groupMap[weekKey]) {
        groupMap[weekKey] = { upvotes: 0, replies: 0 };
      }
      groupMap[weekKey].upvotes += entry.upvotes;
      groupMap[weekKey].replies += entry.replies;
    });

    return Object.keys(groupMap)
      .sort()
      .map(weekKey => ({
        weekKey,
        displayWeek: formatWeekStart(weekKey),
        Upvotes: groupMap[weekKey].upvotes,
        Replies: groupMap[weekKey].replies,
      }));
  }, [entries]);

  // 3. Prompt Coverage data
  const promptCoverage = useMemo(() => {
    // Count occurrences of each prompt
    const counts: { [key: string]: number } = {};
    TARGET_PROMPTS.forEach(prompt => {
      counts[prompt] = 0;
    });

    entries.forEach(entry => {
      if (counts[entry.matchedPrompt] !== undefined) {
        counts[entry.matchedPrompt] += 1;
      }
    });

    const maxCount = Math.max(...Object.values(counts), 1);

    return TARGET_PROMPTS.map((prompt, index) => {
      const count = counts[prompt];
      return {
        id: index + 1,
        prompt,
        count,
        percentage: (count / maxCount) * 100,
      };
    });
  }, [entries]);

  // Prompt filter states: 'all' | 'gaps' | 'covered'
  const [promptFilter, setPromptFilter] = useState<'all' | 'gaps' | 'covered'>('all');

  const filteredPrompts = useMemo(() => {
    if (promptFilter === 'gaps') {
      return promptCoverage.filter(p => p.count === 0);
    }
    if (promptFilter === 'covered') {
      return promptCoverage.filter(p => p.count > 0);
    }
    return promptCoverage;
  }, [promptCoverage, promptFilter]);

  // Count prompt summary stats
  const totalPromptsCount = TARGET_PROMPTS.length;
  const coveredPromptsCount = promptCoverage.filter(p => p.count > 0).length;
  const gapPromptsCount = totalPromptsCount - coveredPromptsCount;
  const coverageRate = Math.round((coveredPromptsCount / totalPromptsCount) * 100);

  // If empty state
  if (entries.length === 0) {
    return (
      <div className="bg-[#111E36] p-10 rounded-2xl border border-slate-700/60 shadow-md text-center my-4 font-sans">
        <div className="inline-flex p-4 bg-[#0A1428] rounded-full text-cyan-400 mb-4 animate-pulse">
          <Inbox className="w-8 h-8" />
        </div>
        <h3 className="text-lg font-bold text-white">No community citations logged yet</h3>
        <p className="text-sm text-slate-300 mt-2 max-w-md mx-auto leading-relaxed font-sans">
          Start by submitting your first forum responses or new threads. Once logged, interactive charts, progress rings, and citation gap graphs will materialize here automatically.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8 font-sans">
      {/* Chart Section Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Chart 1: Weekly Replies (Reddit vs Quora) */}
        <div className="bg-[#111E36] p-6 rounded-2xl border border-slate-700/60 shadow-[0_4px_20px_rgba(15,23,42,0.15)] flex flex-col justify-between">
          <div className="mb-4">
            <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider">Distribution metrics</span>
            <h3 className="text-lg font-extrabold text-white mt-1 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-cyan-400" />
              Weekly Replies (Reddit vs. Quora)
            </h3>
            <p className="text-sm text-slate-300 mt-1">
              Visualizes actual posts against our weekly targets (7 Reddit, 10 Quora).
            </p>
          </div>

          <div className="h-64 w-full mt-2">
            {weeklyRepliesData.length === 0 ? (
              <div className="h-full flex items-center justify-center text-sm text-slate-400 border border-dashed border-slate-700/60 rounded-xl">
                No replies recorded to plot. Note: Threads are excluded from this chart.
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyRepliesData} margin={{ top: 10, right: 5, left: -25, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1E293B" />
                  <XAxis 
                    dataKey="displayWeek" 
                    tick={{ fill: '#CBD5E1', fontSize: 11, fontFamily: 'Inter, system-ui, sans-serif' }} 
                    axisLine={{ stroke: '#334155' }}
                    tickLine={false}
                  />
                  <YAxis 
                    tick={{ fill: '#CBD5E1', fontSize: 11, fontFamily: 'Inter, system-ui, sans-serif' }} 
                    axisLine={false}
                    tickLine={false}
                    allowDecimals={false}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(17, 30, 54, 0.95)', 
                      border: '1px solid rgba(6, 182, 212, 0.3)', 
                      borderRadius: '12px', 
                      fontSize: '12px',
                      color: '#fff',
                      fontFamily: 'Inter, system-ui, sans-serif'
                    }}
                  />
                  <Legend 
                    wrapperStyle={{ fontSize: '12px', paddingTop: '10px', fontFamily: 'Inter, system-ui, sans-serif' }}
                    iconType="circle"
                  />
                  {/* Neon Red and Neon Indigo */}
                  <Bar dataKey="Reddit" fill="#EF4444" radius={[4, 4, 0, 0]} name="Reddit" />
                  <Bar dataKey="Quora" fill="#6366F1" radius={[4, 4, 0, 0]} name="Quora" />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Chart 2: Weekly Traction (Upvotes & Comments) */}
        <div className="bg-[#111E36] p-6 rounded-2xl border border-slate-700/60 shadow-[0_4px_20px_rgba(15,23,42,0.15)] flex flex-col justify-between">
          <div className="mb-4">
            <span className="text-xs font-bold text-fuchsia-400 uppercase tracking-wider">Engagement analytics</span>
            <h3 className="text-lg font-extrabold text-white mt-1 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-fuchsia-400" />
              Weekly Citation Traction & Feedbacks
            </h3>
            <p className="text-sm text-slate-300 mt-1">
              Accumulated upvotes and follow-up replies on our brand mentions. (Awaiting organic traction; currently all freshly posted citations stand at 0 upvotes and replies).
            </p>
          </div>

          <div className="h-64 w-full mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weeklyTractionData} margin={{ top: 10, right: 15, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1E293B" />
                <XAxis 
                  dataKey="displayWeek" 
                  tick={{ fill: '#CBD5E1', fontSize: 11, fontFamily: 'Inter, system-ui, sans-serif' }} 
                  axisLine={{ stroke: '#334155' }}
                  tickLine={false}
                />
                <YAxis 
                  tick={{ fill: '#CBD5E1', fontSize: 11, fontFamily: 'Inter, system-ui, sans-serif' }} 
                  axisLine={false}
                  tickLine={false}
                  allowDecimals={false}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(17, 30, 54, 0.95)', 
                    border: '1px solid rgba(236, 72, 153, 0.3)', 
                    borderRadius: '12px', 
                    fontSize: '12px',
                    color: '#fff',
                    fontFamily: 'Inter, system-ui, sans-serif'
                  }}
                />
                <Legend 
                  wrapperStyle={{ fontSize: '12px', paddingTop: '10px', fontFamily: 'Inter, system-ui, sans-serif' }}
                  iconType="circle"
                />
                <Line type="monotone" dataKey="Upvotes" stroke="#10B981" strokeWidth={2.5} activeDot={{ r: 6 }} dot={{ r: 4 }} name="Total Upvotes" />
                <Line type="monotone" dataKey="Replies" stroke="#D946EF" strokeWidth={2.5} activeDot={{ r: 6 }} dot={{ r: 4 }} name="Total Replies Received" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Target Prompt Coverage & Gap Analyzer Section */}
      <div className="bg-[#111E36] p-6 rounded-2xl border border-slate-700/60 shadow-[0_4px_20px_rgba(15,23,42,0.15)] font-sans">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <div>
            <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider">Citation Matrix</span>
            <h3 className="text-lg font-extrabold text-white mt-1">
              Target Prompt Coverage & Gap Analyzer
            </h3>
            <p className="text-sm text-slate-300 mt-1">
              Ensures we cover all 25 specific high-priority search triggers to dominate AI Overviews and ChatGPT references.
            </p>
          </div>

          {/* Quick Metrics */}
          <div className="flex gap-4 bg-[#0A1428] p-3.5 rounded-xl border border-slate-700/60">
            <div className="text-center px-3 border-r border-slate-700/60">
              <div className="text-xs text-slate-300 uppercase font-bold">Coverage</div>
              <div className="text-base font-extrabold text-teal-400 mt-0.5">{coverageRate}%</div>
            </div>
            <div className="text-center px-3 border-r border-slate-700/60">
              <div className="text-xs text-slate-300 uppercase font-bold">Covered</div>
              <div className="text-base font-extrabold text-white mt-0.5">{coveredPromptsCount}/25</div>
            </div>
            <div className="text-center px-3">
              <div className="text-xs text-slate-300 uppercase font-bold">Gaps Left</div>
              <div className="text-base font-extrabold text-red-400 mt-0.5">{gapPromptsCount}/25</div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-5">
          <button
            onClick={() => setPromptFilter('all')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              promptFilter === 'all'
                ? 'bg-indigo-600 text-white shadow-[0_0_10px_rgba(99,102,241,0.3)]'
                : 'bg-[#0A1428] text-slate-300 hover:bg-[#121E36] border border-slate-700/60'
            }`}
          >
            <Filter className="w-4 h-4" />
            All Prompts (25)
          </button>
          <button
            onClick={() => setPromptFilter('gaps')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              promptFilter === 'gaps'
                ? 'bg-red-950 text-red-400 border border-red-500/50 shadow-[0_0_10px_rgba(239,68,68,0.2)]'
                : 'bg-[#0A1428] text-red-400 hover:bg-[#201018] border border-red-950/50'
            }`}
          >
            <AlertCircle className="w-4 h-4" />
            Active Citation Gaps ({gapPromptsCount})
          </button>
          <button
            onClick={() => setPromptFilter('covered')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              promptFilter === 'covered'
                ? 'bg-teal-950 text-teal-400 border border-teal-500/50 shadow-[0_0_10px_rgba(16,185,129,0.2)]'
                : 'bg-[#0A1428] text-teal-400 hover:bg-[#09221C] border border-teal-950/50'
            }`}
          >
            <CheckCircle className="w-4 h-4" />
            Dominated Prompts ({coveredPromptsCount})
          </button>
        </div>

        {/* Prompt List Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[400px] overflow-y-auto pr-1 custom-scrollbar">
          {filteredPrompts.length === 0 ? (
            <div className="col-span-2 py-10 text-center text-sm text-slate-400 bg-[#0A1428] rounded-xl border border-dashed border-slate-700/60">
              No target prompts match this filter.
            </div>
          ) : (
            filteredPrompts.map(p => {
              const isGap = p.count === 0;
              return (
                <div 
                  key={p.id}
                  className={`p-4 rounded-xl border transition-all flex flex-col justify-between ${
                    isGap 
                      ? 'border-red-500/30 bg-[#25121E]/80 hover:bg-[#341828]' 
                      : 'border-teal-500/30 bg-[#0E2C2E]/80 hover:bg-[#123E3E]'
                  }`}
                >
                  <div className="flex justify-between items-start gap-3 mb-2">
                    <div className="flex gap-2">
                      <span className="text-xs text-slate-400 font-bold pt-0.5">#{p.id.toString().padStart(2, '0')}</span>
                      <p className="text-sm font-semibold text-white leading-relaxed">{p.prompt}</p>
                    </div>
                    <div>
                      {isGap ? (
                        <span className="px-2.5 py-0.5 bg-red-900 text-red-200 border border-red-500/30 rounded-lg text-[10px] font-extrabold uppercase whitespace-nowrap">
                          GAP
                        </span>
                      ) : (
                        <span className="px-2.5 py-0.5 bg-teal-900 text-teal-200 border border-teal-500/30 rounded-lg text-[10px] font-extrabold uppercase whitespace-nowrap">
                          {p.count} Mention{p.count > 1 ? 's' : ''}
                        </span>
                      )}
                    </div>
                  </div>

                  {!isGap && (
                    <div className="mt-2 w-full font-sans">
                      <div className="w-full bg-[#0A1428] h-1.5 rounded-full overflow-hidden">
                        <div 
                          className="bg-teal-400 h-1.5 rounded-full transition-all duration-300" 
                          style={{ width: `${p.percentage}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
