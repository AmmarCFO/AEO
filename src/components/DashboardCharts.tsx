import React, { useMemo, useState } from 'react';
import { LogEntry, SeoBlogEntry, OutreachEntry, TARGET_PROMPTS } from '../types';
import { JULY_WEEKS } from '../utils/julyData';
import { 
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer 
} from 'recharts';
import { 
  BarChart3, TrendingUp, Inbox, CheckCircle, AlertCircle, Sparkles, Filter, Users, Mail, Compass
} from 'lucide-react';
import { motion } from 'motion/react';

interface DashboardChartsProps {
  entries: LogEntry[];
  seoEntries: SeoBlogEntry[];
  outreachEntries: OutreachEntry[];
}

export const DashboardCharts: React.FC<DashboardChartsProps> = ({ 
  entries, 
  seoEntries, 
  outreachEntries 
}) => {
  // Aggregate data per July Week
  const weeklyAggregatedData = useMemo(() => {
    return JULY_WEEKS.map(week => {
      // 1. Community replies:
      const weekEntries = entries.filter(e => e.date >= week.start && e.date <= week.end);
      const commReplies = weekEntries.filter(e => e.type === 'Reply').length;
      
      // 2. SEO website visitors:
      const weekSeo = seoEntries.filter(e => e.date >= week.start && e.date <= week.end && e.status === 'Published');
      const seoVisitors = weekSeo.reduce((acc, curr) => acc + (curr.visitors || 0), 0);

      // 3. Outreach replies received (Replied or Link Secured):
      const weekOutreach = outreachEntries.filter(e => e.date >= week.start && e.date <= week.end);
      const outreachReplies = weekOutreach.filter(e => e.status === 'Replied' || e.status === 'Link Secured').length;
      const outreachSent = weekOutreach.length;

      return {
        weekName: week.name,
        range: week.range,
        'Community Replies': commReplies,
        'SEO Website Visitors': seoVisitors,
        'Outreach Replies Received': outreachReplies,
        'Outreach Pitches Sent': outreachSent,
      };
    });
  }, [entries, seoEntries, outreachEntries]);

  // Prompt Coverage data
  const promptCoverage = useMemo(() => {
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
  if (entries.length === 0 && seoEntries.length === 0 && outreachEntries.length === 0) {
    return (
      <div className="bg-[#111E36] p-12 rounded-3xl border border-slate-700/60 text-center my-8 font-sans">
        <div className="inline-flex p-5 bg-[#0A1428] rounded-full text-cyan-400 mb-6 animate-pulse">
          <Inbox className="w-10 h-10" />
        </div>
        <h3 className="text-2xl font-extrabold text-white">No organic signals logged yet</h3>
        <p className="text-base text-slate-300 mt-3 max-w-xl mx-auto leading-relaxed">
          All organic marketing metrics are currently clear. Add entries to populate visual reports, growth trends, and gaps automatically.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-12 font-sans">
      
      {/* SECTION HEADER WITH SUBSTANTIAL NEGATIVE SPACE */}
      <div className="pb-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3">
          <BarChart3 className="w-8 h-8 text-cyan-600 flex-shrink-0" />
          Organic Reporting & Core Signals
        </h2>
        <p className="text-base sm:text-lg text-slate-500 mt-2 leading-relaxed max-w-4xl">
          Tracking the exact primary metrics that prove organic authority. This dashboard is custom tuned to measure the raw output of SEO, outreach conversations, and citation density.
        </p>
      </div>

      {/* Grid of the two new core requested signals + community traffic */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        
        {/* Signal 1: SEO Blog website visitors (PRIMARY SIGNAL) */}
        <div className="bg-[#111E36] p-8 sm:p-10 rounded-3xl border border-slate-700/60 shadow-[0_8px_30px_rgb(0,0,0,0.12)] flex flex-col justify-between space-y-6">
          <div>
            <span className="text-xs sm:text-sm font-extrabold text-emerald-400 uppercase tracking-widest block">Primary SEO Traffic Signal</span>
            <h3 className="text-xl sm:text-2xl font-extrabold text-white mt-1.5 flex items-center gap-2.5">
              <Users className="w-6 h-6 text-emerald-400" />
              Website Visitors via SEO Blogs
            </h3>
            <p className="text-sm sm:text-base text-slate-300 mt-2 leading-relaxed">
              Calculates the raw weekly visitors generated through our published blog authority platform. Target is 1,000 weekly organic visitors.
            </p>
          </div>

          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weeklyAggregatedData} margin={{ top: 15, right: 15, left: -15, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1E293B" />
                <XAxis 
                  dataKey="weekName" 
                  tick={{ fill: '#94A3B8', fontSize: 13, fontWeight: 600, fontFamily: 'Inter, system-ui, sans-serif' }} 
                  axisLine={{ stroke: '#334155' }}
                  tickLine={false}
                />
                <YAxis 
                  tick={{ fill: '#94A3B8', fontSize: 12, fontWeight: 600, fontFamily: 'Inter, system-ui, sans-serif' }} 
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#0F172A', 
                    border: '1px solid rgba(16, 185, 129, 0.4)', 
                    borderRadius: '16px', 
                    fontSize: '14px',
                    color: '#fff',
                    padding: '12px 16px',
                    fontFamily: 'Inter, system-ui, sans-serif'
                  }}
                />
                <Legend 
                  wrapperStyle={{ fontSize: '13px', paddingTop: '15px', fontWeight: 600, fontFamily: 'Inter, system-ui, sans-serif' }}
                  iconType="circle"
                />
                <Line 
                  type="monotone" 
                  dataKey="SEO Website Visitors" 
                  stroke="#10B981" 
                  strokeWidth={4.5} 
                  activeDot={{ r: 8 }} 
                  dot={{ r: 5 }} 
                  name="Website Visitors (Actual)" 
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Signal 2: Outreach Replies Received (PRIMARY SIGNAL) */}
        <div className="bg-[#111E36] p-8 sm:p-10 rounded-3xl border border-slate-700/60 shadow-[0_8px_30px_rgb(0,0,0,0.12)] flex flex-col justify-between space-y-6">
          <div>
            <span className="text-xs sm:text-sm font-extrabold text-cyan-400 uppercase tracking-widest block">Primary Outreach Signal</span>
            <h3 className="text-xl sm:text-2xl font-extrabold text-white mt-1.5 flex items-center gap-2.5">
              <Mail className="w-6 h-6 text-cyan-400" />
              Replies Received from Outreach
            </h3>
            <p className="text-sm sm:text-base text-slate-300 mt-2 leading-relaxed">
              Measures our weekly email interaction health. Shows actual pitch responses (Replied & Link Secured) against total pitches sent. Target is 5 secured responses per week.
            </p>
          </div>

          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyAggregatedData} margin={{ top: 15, right: 15, left: -25, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1E293B" />
                <XAxis 
                  dataKey="weekName" 
                  tick={{ fill: '#94A3B8', fontSize: 13, fontWeight: 600, fontFamily: 'Inter, system-ui, sans-serif' }} 
                  axisLine={{ stroke: '#334155' }}
                  tickLine={false}
                />
                <YAxis 
                  tick={{ fill: '#94A3B8', fontSize: 12, fontWeight: 600, fontFamily: 'Inter, system-ui, sans-serif' }} 
                  axisLine={false}
                  tickLine={false}
                  allowDecimals={false}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#0F172A', 
                    border: '1px solid rgba(6, 182, 212, 0.4)', 
                    borderRadius: '16px', 
                    fontSize: '14px',
                    color: '#fff',
                    padding: '12px 16px',
                    fontFamily: 'Inter, system-ui, sans-serif'
                  }}
                />
                <Legend 
                  wrapperStyle={{ fontSize: '13px', paddingTop: '15px', fontWeight: 600, fontFamily: 'Inter, system-ui, sans-serif' }}
                  iconType="circle"
                />
                <Bar dataKey="Outreach Pitches Sent" fill="#475569" radius={[6, 6, 0, 0]} name="Pitches Sent" />
                <Bar dataKey="Outreach Replies Received" fill="#06B6D4" radius={[6, 6, 0, 0]} name="Replies Received" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Track 3: Community Citation Trends */}
      <div className="bg-[#111E36] p-8 sm:p-10 rounded-3xl border border-slate-700/60 shadow-[0_8px_30px_rgb(0,0,0,0.12)] space-y-6">
        <div>
          <span className="text-xs sm:text-sm font-extrabold text-indigo-400 uppercase tracking-widest block">Community Density Signal</span>
          <h3 className="text-xl sm:text-2xl font-extrabold text-white mt-1.5 flex items-center gap-2.5">
            <Compass className="w-6 h-6 text-indigo-400" />
            Weekly Community Outreach Replies (Reddit vs. Quora)
          </h3>
          <p className="text-sm sm:text-base text-slate-300 mt-2 leading-relaxed">
            Measures our organic product citation frequency on active online advice forums. Helps build the raw contextual reference nodes AI search engines require.
          </p>
        </div>

        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={weeklyAggregatedData} margin={{ top: 15, right: 15, left: -25, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1E293B" />
              <XAxis 
                dataKey="weekName" 
                tick={{ fill: '#94A3B8', fontSize: 13, fontWeight: 600, fontFamily: 'Inter, system-ui, sans-serif' }} 
                axisLine={{ stroke: '#334155' }}
                tickLine={false}
              />
              <YAxis 
                tick={{ fill: '#94A3B8', fontSize: 12, fontWeight: 600, fontFamily: 'Inter, system-ui, sans-serif' }} 
                axisLine={false}
                tickLine={false}
                allowDecimals={false}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#0F172A', 
                  border: '1px solid rgba(99, 102, 241, 0.4)', 
                  borderRadius: '16px', 
                  fontSize: '14px',
                  color: '#fff',
                  padding: '12px 16px',
                  fontFamily: 'Inter, system-ui, sans-serif'
                }}
              />
              <Legend 
                wrapperStyle={{ fontSize: '13px', paddingTop: '15px', fontWeight: 600, fontFamily: 'Inter, system-ui, sans-serif' }}
                iconType="circle"
              />
              <Bar dataKey="Community Replies" fill="#6366F1" radius={[6, 6, 0, 0]} name="Citations Active" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Target Prompt Coverage & Gap Analyzer Section */}
      <div className="bg-[#111E36] p-8 sm:p-10 rounded-3xl border border-slate-700/60 shadow-[0_8px_30px_rgb(0,0,0,0.12)] font-sans space-y-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-1.5">
            <span className="text-xs sm:text-sm font-extrabold text-indigo-400 uppercase tracking-widest block">AI Search Optimization</span>
            <h3 className="text-xl sm:text-2xl font-extrabold text-white">
              Target Prompt Coverage & Gap Analyzer
            </h3>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
              Dominates the 25 specific high-priority search triggers to guarantee Editoz Club appears in search engine AI Overviews (SGE) and ChatGPT advice nodes.
            </p>
          </div>

          {/* Quick Metrics */}
          <div className="flex gap-6 bg-[#0A1428] p-5 sm:p-6 rounded-2xl border border-slate-700/60 w-full md:w-auto justify-around">
            <div className="text-center px-4 border-r border-slate-800">
              <div className="text-xs text-slate-400 uppercase font-extrabold tracking-wider">Coverage</div>
              <div className="text-xl sm:text-2xl font-black text-teal-400 mt-1">{coverageRate}%</div>
            </div>
            <div className="text-center px-4 border-r border-slate-800">
              <div className="text-xs text-slate-400 uppercase font-extrabold tracking-wider">Covered</div>
              <div className="text-xl sm:text-2xl font-black text-white mt-1">{coveredPromptsCount}/25</div>
            </div>
            <div className="text-center px-4">
              <div className="text-xs text-slate-400 uppercase font-extrabold tracking-wider">Gaps</div>
              <div className="text-xl sm:text-2xl font-black text-red-400 mt-1">{gapPromptsCount}/25</div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 pb-2 border-b border-slate-800">
          <button
            onClick={() => setPromptFilter('all')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer flex items-center gap-2 ${
              promptFilter === 'all'
                ? 'bg-indigo-600 text-white shadow-[0_0_15px_rgba(99,102,241,0.4)]'
                : 'bg-[#0A1428] text-slate-300 hover:bg-[#121E36] border border-slate-700/60'
            }`}
          >
            <Filter className="w-4 h-4" />
            All Prompts (25)
          </button>
          <button
            onClick={() => setPromptFilter('gaps')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer flex items-center gap-2 ${
              promptFilter === 'gaps'
                ? 'bg-red-950 text-red-400 border border-red-500/50 shadow-[0_0_15px_rgba(239,68,68,0.3)]'
                : 'bg-[#0A1428] text-red-400 hover:bg-[#201018] border border-red-950/50'
            }`}
          >
            <AlertCircle className="w-4 h-4" />
            Active Citation Gaps ({gapPromptsCount})
          </button>
          <button
            onClick={() => setPromptFilter('covered')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer flex items-center gap-2 ${
              promptFilter === 'covered'
                ? 'bg-teal-950 text-teal-400 border border-teal-500/50 shadow-[0_0_15px_rgba(16,185,129,0.3)]'
                : 'bg-[#0A1428] text-teal-400 hover:bg-[#09221C] border border-teal-950/50'
            }`}
          >
            <CheckCircle className="w-4 h-4" />
            Dominated Prompts ({coveredPromptsCount})
          </button>
        </div>

        {/* Prompt List Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[450px] overflow-y-auto pr-2 custom-scrollbar">
          {filteredPrompts.length === 0 ? (
            <div className="col-span-2 py-12 text-center text-base text-slate-400 bg-[#0A1428] rounded-2xl border border-dashed border-slate-700/60">
              No target prompts match this filter.
            </div>
          ) : (
            filteredPrompts.map(p => {
              const isGap = p.count === 0;
              return (
                <div 
                  key={p.id}
                  className={`p-5 rounded-2xl border transition-all flex flex-col justify-between ${
                    isGap 
                      ? 'border-red-500/20 bg-[#25121E]/60 hover:bg-[#341828]' 
                      : 'border-teal-500/20 bg-[#0E2C2E]/60 hover:bg-[#123E3E]'
                  }`}
                >
                  <div className="flex justify-between items-start gap-4 mb-3">
                    <div className="flex gap-3">
                      <span className="text-xs sm:text-sm text-slate-400 font-extrabold pt-0.5">#{p.id.toString().padStart(2, '0')}</span>
                      <p className="text-sm sm:text-base font-bold text-white leading-relaxed">{p.prompt}</p>
                    </div>
                    <div>
                      {isGap ? (
                        <span className="px-3 py-1 bg-red-950 text-red-400 border border-red-500/30 rounded-lg text-xs font-extrabold uppercase whitespace-nowrap">
                          GAP
                        </span>
                      ) : (
                        <span className="px-3 py-1 bg-teal-950 text-teal-400 border border-teal-500/30 rounded-lg text-xs font-extrabold uppercase whitespace-nowrap">
                          {p.count} Citations
                        </span>
                      )}
                    </div>
                  </div>

                  {!isGap && (
                    <div className="mt-3 w-full">
                      <div className="w-full bg-[#0A1428] h-2 rounded-full overflow-hidden">
                        <div 
                          className="bg-teal-400 h-2 rounded-full transition-all duration-300" 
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
