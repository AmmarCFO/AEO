import React, { useState } from 'react';
import { LogEntry } from '../types';
import { JULY_WEEKS } from '../utils/julyData';
import { motion } from 'motion/react';
import { Calendar, MessageSquare, PlusCircle, CheckCircle, Flame, ArrowRight, CornerDownRight, Zap, ExternalLink } from 'lucide-react';

interface WeeklyTargetsProps {
  entries: LogEntry[];
}

export const WeeklyTargets: React.FC<WeeklyTargetsProps> = ({ entries }) => {
  const [selectedWeekId, setSelectedWeekId] = useState<number>(2); // Default to July Week 2

  // Total Reddit threads for the whole month
  const totalMonthThreads = entries.filter(
    e => e.platform === 'Reddit' && e.type === 'New thread' && e.date.startsWith('2026-07')
  ).length;

  return (
    <div className="w-full space-y-6">
      {/* Target Strategy Board Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 rounded-2xl bg-[#111E36] border border-cyan-500/20 shadow-[0_4px_20px_rgba(15,23,42,0.15)]">
        <div>
          <h2 className="text-xl font-extrabold text-white">
            July 2026 progress
          </h2>
        </div>
        <div className="flex flex-wrap gap-4 text-sm font-sans">
          <div className="px-4 py-2 rounded-xl bg-[#0A1428] border border-slate-700/60">
            <span className="text-slate-400 block text-xs uppercase font-semibold">Reddit Reply Target</span>
            <span className="text-white font-bold text-sm">7–10 / Week</span>
          </div>
          <div className="px-4 py-2 rounded-xl bg-[#0A1428] border border-slate-700/60">
            <span className="text-slate-400 block text-xs uppercase font-semibold">Quora Reply Target</span>
            <span className="text-white font-bold text-sm">10–15 / Week</span>
          </div>
          <div className="px-4 py-2 rounded-xl bg-[#0A1428] border border-slate-700/60">
            <span className="text-slate-400 block text-xs uppercase font-semibold">Monthly Thread Target</span>
            <span className="text-cyan-400 font-bold text-sm">{totalMonthThreads} / 1–2 (Reddit)</span>
          </div>
        </div>
      </div>

      {/* Step by Step Progression Grid (July Week 1 to 5) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {JULY_WEEKS.map((week, index) => {
          // Get entries for this specific week
          const weekEntries = entries.filter(e => e.date >= week.start && e.date <= week.end);
          const redditCount = weekEntries.filter(e => e.platform === 'Reddit' && e.type === 'Reply').length;
          const quoraCount = weekEntries.filter(e => e.platform === 'Quora' && e.type === 'Reply').length;
          const threadsCount = weekEntries.filter(e => e.platform === 'Reddit' && e.type === 'New thread').length;

          // Weekly target combined reply count is 17 (7 Reddit, 10 Quora)
          const targetTotal = 17;
          const currentTotal = redditCount + quoraCount;
          const percent = Math.min(Math.round((currentTotal / targetTotal) * 100), 100);

          // Solid blue card styles for clean contrast on white background
          let glowClass = 'border-slate-700/60 bg-[#111E36] text-white hover:border-cyan-500/40 hover:shadow-[0_4px_15px_rgba(6,182,212,0.15)]';
          let ringColor = '#475569'; // Slate-600

          if (selectedWeekId === week.id) {
            glowClass = 'border-cyan-500 bg-[#1E2E4F] ring-2 ring-cyan-500/30 text-white shadow-[0_4px_20px_rgba(6,182,212,0.25)]';
            if (percent >= 100) {
              ringColor = '#14B8A6'; // teal
            } else if (percent > 0) {
              ringColor = '#F59E0B'; // amber
            } else {
              ringColor = '#6366F1'; // indigo
            }
          } else {
            if (percent >= 100) {
              glowClass = 'border-teal-500/50 bg-[#111E36] text-white hover:border-teal-400 hover:shadow-[0_4px_15px_rgba(20,184,166,0.15)]';
              ringColor = '#0D9488';
            } else if (percent > 0) {
              glowClass = 'border-amber-500/50 bg-[#111E36] text-white hover:border-amber-400 hover:shadow-[0_4px_15px_rgba(245,158,11,0.15)]';
              ringColor = '#D97706';
            }
          }

          // SVG Ring Math
          const radius = 32;
          const circumference = 2 * Math.PI * radius;
          const strokeDashoffset = circumference - (percent / 100) * circumference;

          return (
            <motion.div
              key={week.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              onClick={() => setSelectedWeekId(week.id)}
              className={`p-4 rounded-2xl border transition-all duration-300 cursor-pointer relative group flex flex-col justify-between h-48 ${glowClass}`}
            >
              {/* Top part */}
              <div className="flex justify-between items-start font-sans">
                <div>
                  <span className="text-xs text-slate-300 block tracking-wider font-semibold">{week.range}</span>
                  <h4 className="text-base font-bold tracking-tight mt-1">{week.name}</h4>
                </div>
                <div className="text-xs uppercase tracking-wider text-slate-300 font-bold">
                  {week.id === 1 ? 'W1' : week.id === 2 ? 'W2' : week.id === 3 ? 'W3' : week.id === 4 ? 'W4' : 'W5'}
                </div>
              </div>

              {/* Progress Ring in the middle */}
              <div className="flex justify-center my-2 relative">
                <div className="w-16 h-16 flex items-center justify-center relative">
                  <svg className="w-16 h-16 transform -rotate-90">
                    {/* Background Circle */}
                    <circle
                      cx="32"
                      cy="32"
                      r={radius}
                      stroke="#1E293B"
                      strokeWidth="5"
                      fill="transparent"
                    />
                    {/* Foreground Glowing Arc */}
                    <motion.circle
                      cx="32"
                      cy="32"
                      r={radius}
                      stroke={ringColor}
                      strokeWidth="5"
                      fill="transparent"
                      strokeDasharray={circumference}
                      initial={{ strokeDashoffset: circumference }}
                      animate={{ strokeDashoffset }}
                      transition={{ duration: 0.8, ease: 'easeOut' }}
                      style={{
                        filter: selectedWeekId === week.id ? `drop-shadow(0 0 4px ${ringColor})` : 'none',
                        strokeLinecap: 'round'
                      }}
                    />
                  </svg>
                  <span className="absolute text-sm font-bold text-white">
                    {percent}%
                  </span>
                </div>
              </div>

              {/* Stats & Progress indicators on bottom font-sans */}
              <div className="flex items-center justify-between pt-2 border-t border-slate-700/40 text-xs font-sans">
                <div className="flex flex-col">
                  <span className="text-red-400 font-bold">Reddit: {redditCount}/7</span>
                  <span className="text-indigo-400 font-bold">Quora: {quoraCount}/10</span>
                </div>
                <div className="text-right flex flex-col justify-end">
                  <span className="text-slate-300 font-medium">Posts: {weekEntries.length}</span>
                  {threadsCount > 0 && <span className="text-purple-400 font-bold">Threads: {threadsCount}</span>}
                </div>
              </div>

              {/* Subtle top indicator bar */}
              {selectedWeekId === week.id && (
                <div 
                  className="absolute top-0 left-4 right-4 h-[2px] rounded-full" 
                  style={{ 
                    backgroundColor: ringColor,
                    boxShadow: `0 0 8px ${ringColor}` 
                  }}
                />
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Selected Week Detail Expand Panel */}
      {(() => {
        const selectedWeek = JULY_WEEKS.find(w => w.id === selectedWeekId) || JULY_WEEKS[1];
        const weekEntries = entries.filter(e => e.date >= selectedWeek.start && e.date <= selectedWeek.end);
        const redditReplies = weekEntries.filter(e => e.platform === 'Reddit' && e.type === 'Reply');
        const quoraReplies = weekEntries.filter(e => e.platform === 'Quora' && e.type === 'Reply');
        const redditThreads = weekEntries.filter(e => e.platform === 'Reddit' && e.type === 'New thread');

        const totalReplies = redditReplies.length + quoraReplies.length;
        const totalTarget = 17;
        const totalPercent = Math.min(Math.round((totalReplies / totalTarget) * 100), 100);

        return (
          <motion.div
            layout
            key={selectedWeekId}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-6 rounded-2xl bg-[#111E36] border border-cyan-500/30 shadow-[0_4px_20px_rgba(15,23,42,0.15)] font-sans"
          >
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-4 border-b border-slate-700/60">
              <div>
                <span className="text-xs text-cyan-400 uppercase tracking-wider font-bold flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" />
                  Detailed Progression Tracker • {selectedWeek.range}
                </span>
                <h3 className="text-lg font-extrabold text-white mt-1.5">
                  {selectedWeek.name} Outreach Dashboard
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <span className={`px-3 py-1.5 rounded-full text-xs font-bold border ${
                  totalPercent >= 100 
                    ? 'bg-teal-950/80 border-teal-500 text-teal-400' 
                    : totalPercent > 0 
                    ? 'bg-amber-950/80 border-amber-500 text-amber-400' 
                    : 'bg-slate-900 border-slate-700 text-slate-400'
                }`}>
                  {selectedWeek.status} ({totalPercent}% Target)
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-5">
              {/* Reddit Replies Progression Status */}
              <div className="p-4 rounded-xl bg-[#0A1428] border border-slate-700/60 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-bold text-white flex items-center gap-1.5">
                    <MessageSquare className="w-4 h-4 text-red-400" />
                    Reddit Replies
                  </span>
                  <span className="text-sm font-bold text-slate-300">
                    {redditReplies.length} / 7
                  </span>
                </div>
                <div className="w-full bg-[#111E36] rounded-full h-1.5 overflow-hidden">
                  <div 
                    className="bg-red-500 h-1.5 rounded-full transition-all duration-500" 
                    style={{ width: `${Math.min((redditReplies.length / 7) * 100, 100)}%` }}
                  />
                </div>
                <div className="flex justify-between items-center text-xs text-slate-400">
                  <span>Weekly Goal: 7 replies</span>
                  <span className={redditReplies.length >= 7 ? 'text-teal-400 font-bold' : 'text-amber-500 font-semibold'}>
                    {redditReplies.length >= 7 ? 'Goal Met!' : `${7 - redditReplies.length} remaining`}
                  </span>
                </div>
              </div>

              {/* Quora Replies Progression Status */}
              <div className="p-4 rounded-xl bg-[#0A1428] border border-slate-700/60 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-bold text-white flex items-center gap-1.5">
                    <MessageSquare className="w-4 h-4 text-indigo-400" />
                    Quora Replies
                  </span>
                  <span className="text-sm font-bold text-slate-300">
                    {quoraReplies.length} / 10
                  </span>
                </div>
                <div className="w-full bg-[#111E36] rounded-full h-1.5 overflow-hidden">
                  <div 
                    className="bg-indigo-500 h-1.5 rounded-full transition-all duration-500" 
                    style={{ width: `${Math.min((quoraReplies.length / 10) * 100, 100)}%` }}
                  />
                </div>
                <div className="flex justify-between items-center text-xs text-slate-400">
                  <span>Weekly Goal: 10 replies</span>
                  <span className={quoraReplies.length >= 10 ? 'text-teal-400 font-bold' : 'text-amber-500 font-semibold'}>
                    {quoraReplies.length >= 10 ? 'Goal Met!' : `${10 - quoraReplies.length} remaining`}
                  </span>
                </div>
              </div>

              {/* Reddit Threads & Context Notes */}
              <div className="p-4 rounded-xl bg-[#0A1428] border border-slate-700/60 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-bold text-white flex items-center gap-1.5">
                    <PlusCircle className="w-4 h-4 text-purple-400" />
                    New Threads
                  </span>
                  <span className="text-sm font-bold text-slate-300">
                    {redditThreads.length} / 1–2 (Mo.)
                  </span>
                </div>
                {selectedWeek.notes ? (
                  <p className="text-xs text-slate-300 leading-relaxed italic">
                    "{selectedWeek.notes}"
                  </p>
                ) : (
                  <p className="text-xs text-slate-400 leading-relaxed italic">
                    No special context notes specified for this period.
                  </p>
                )}
              </div>
            </div>

            {/* List of links active in this week */}
            {weekEntries.length > 0 && (
              <div className="mt-6 pt-5 border-t border-slate-700/60">
                <h4 className="text-sm font-bold text-white mb-3 uppercase tracking-wider">
                  Weekly Content Citations Posted ({weekEntries.length})
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {weekEntries.map(entry => (
                    <div 
                      key={entry.id} 
                      className="p-4 bg-[#0A1428] border border-slate-700/60 rounded-xl hover:border-slate-600 transition-all flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
                    >
                      <div className="space-y-1.5 flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className={`px-2.5 py-0.5 rounded text-[10px] font-extrabold uppercase ${
                            entry.platform === 'Reddit' ? 'bg-red-950/60 text-red-400 border border-red-900/30' : 'bg-indigo-950/60 text-indigo-400 border border-indigo-900/30'
                          }`}>
                            {entry.platform}
                          </span>
                        </div>
                        <span className="text-sm font-semibold text-white block leading-relaxed whitespace-normal break-words w-full">
                          {entry.title}
                        </span>
                        <span className="text-xs text-teal-300 flex items-center gap-1 font-medium">
                          <CornerDownRight className="w-3.5 h-3.5 text-slate-400" />
                          Prompt: {entry.matchedPrompt}
                        </span>
                      </div>
                      
                      {/* Clean, easy to read, solid high contrast button */}
                      <a 
                        href={entry.answerUrl} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="px-4 py-2 bg-cyan-400 hover:bg-cyan-300 text-[#091021] rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap self-stretch sm:self-auto shadow-xs cursor-pointer"
                        title="Open Answer Link"
                      >
                        View Post
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        );
      })()}
    </div>
  );
};
