import React, { useState } from 'react';
import { LogEntry, SeoBlogEntry, OutreachEntry } from '../types';
import { JULY_WEEKS } from '../utils/julyData';
import { motion } from 'motion/react';
import { 
  Calendar, MessageSquare, CheckCircle, Flame, ArrowRight, 
  CornerDownRight, Zap, ExternalLink, BookOpen, Send, Mail, Link2, AlertCircle, FileText, Users, MessageCircle
} from 'lucide-react';

interface WeeklyTargetsProps {
  entries: LogEntry[];
  seoEntries: SeoBlogEntry[];
  outreachEntries: OutreachEntry[];
}

export const WeeklyTargets: React.FC<WeeklyTargetsProps> = ({ entries, seoEntries, outreachEntries }) => {
  const [selectedWeekId, setSelectedWeekId] = useState<number>(2); // Default to July Week 2
  const [selectedDetailTab, setSelectedDetailTab] = useState<'community' | 'seo' | 'outreach'>('community');

  return (
    <div className="w-full space-y-10">
      
      {/* Target Strategy Board Header */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-8 p-8 sm:p-10 rounded-3xl bg-[#111E36] border border-cyan-500/20 shadow-[0_8px_30px_rgba(15,23,42,0.15)]">
        <div className="space-y-1.5">
          <span className="text-xs sm:text-sm text-cyan-400 uppercase tracking-widest font-black block">Unified Organic Pipeline</span>
          <h2 className="text-2xl sm:text-3xl font-black text-white leading-tight">
            July 2026 Integrated Organic Progress
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-xl leading-relaxed">
            A single consolidated reporting model tracking forum citations, search visitors, and listicle backlink dialogue.
          </p>
        </div>

        {/* Goals Telemetry Panel */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 text-sm w-full xl:w-auto">
          <div className="px-6 py-4 rounded-2xl bg-[#0A1428] border border-slate-700/60 flex flex-col justify-center space-y-1">
            <span className="text-slate-400 text-xs uppercase font-extrabold flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-red-400" />
              Community Citation
            </span>
            <span className="text-white font-extrabold text-base">17 forum posts / wk</span>
          </div>
          <div className="px-6 py-4 rounded-2xl bg-[#0A1428] border border-slate-700/60 flex flex-col justify-center space-y-1">
            <span className="text-slate-400 text-xs uppercase font-extrabold flex items-center gap-2">
              <Users className="w-4 h-4 text-emerald-400" />
              SEO Blog Sourced
            </span>
            <span className="text-white font-extrabold text-base">1,000 visitors / wk</span>
          </div>
          <div className="px-6 py-4 rounded-2xl bg-[#0A1428] border border-slate-700/60 flex flex-col justify-center space-y-1">
            <span className="text-slate-400 text-xs uppercase font-extrabold flex items-center gap-2">
              <Mail className="w-4 h-4 text-cyan-400" />
              Listicle Outreach
            </span>
            <span className="text-white font-extrabold text-base">5 replies / wk</span>
          </div>
        </div>
      </div>

      {/* Step by Step Progression Grid (July Week 1 to 5) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
        {JULY_WEEKS.map((week, index) => {
          // Track 1: Community (Reddit/Quora replies)
          const weekEntries = entries.filter(e => e.date >= week.start && e.date <= week.end);
          const commCount = weekEntries.filter(e => e.type === 'Reply').length;
          const commProgress = Math.min(commCount / 17, 1);

          // Track 2: SEO blogs (Website visitors generated)
          const weekSeo = seoEntries.filter(e => e.date >= week.start && e.date <= week.end && e.status === 'Published');
          const seoVisitors = weekSeo.reduce((acc, curr) => acc + (curr.visitors || 0), 0);
          const seoProgress = Math.min(seoVisitors / 1000, 1);

          // Track 3: Outreach (Replies received: Replied or Link Secured)
          const weekOutreach = outreachEntries.filter(e => e.date >= week.start && e.date <= week.end);
          const outreachReplies = weekOutreach.filter(e => e.status === 'Replied' || e.status === 'Link Secured').length;
          const outrProgress = Math.min(outreachReplies / 5, 1);

          // Combined Weekly Progress Score (Average of the three channels)
          const combinedPercent = Math.min(
            Math.round(((commProgress + seoProgress + outrProgress) / 3) * 100),
            100
          );

          // Styling based on state
          let cardStyle = 'border-slate-700/60 bg-[#111E36] text-white hover:border-cyan-500/50 hover:shadow-[0_8px_25px_rgba(6,182,212,0.12)]';
          let ringColor = '#6366F1'; // Indigo

          if (selectedWeekId === week.id) {
            cardStyle = 'border-cyan-500 bg-[#1E2E4F] ring-2 ring-cyan-500/30 text-white shadow-[0_8px_25px_rgba(6,182,212,0.22)]';
            if (combinedPercent >= 100) {
              ringColor = '#14B8A6'; // Teal
            } else if (combinedPercent >= 50) {
              ringColor = '#F59E0B'; // Amber
            } else {
              ringColor = '#38BDF8'; // Sky
            }
          } else {
            if (combinedPercent >= 100) {
              cardStyle = 'border-teal-500/50 bg-[#111E36] text-white hover:border-teal-400 hover:shadow-[0_8px_25px_rgba(20,184,166,0.12)]';
              ringColor = '#0D9488';
            } else if (combinedPercent >= 50) {
              cardStyle = 'border-amber-500/50 bg-[#111E36] text-white hover:border-amber-400 hover:shadow-[0_8px_25px_rgba(245,158,11,0.12)]';
              ringColor = '#D97706';
            }
          }

          return (
            <motion.div
              key={week.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              onClick={() => setSelectedWeekId(week.id)}
              className={`p-6 rounded-2xl border transition-all duration-300 cursor-pointer relative group flex flex-col justify-between h-64 ${cardStyle}`}
            >
              {/* Top Meta info */}
              <div className="flex justify-between items-start font-sans">
                <div>
                  <span className="text-[10px] sm:text-xs text-slate-300 block tracking-widest font-black uppercase">{week.range}</span>
                  <h4 className="text-base sm:text-lg font-black tracking-tight mt-1">{week.name}</h4>
                </div>
                <div className="text-[10px] sm:text-xs uppercase tracking-wider text-slate-300 font-extrabold bg-[#0A1428] px-2.5 py-1 rounded-md border border-slate-800">
                  W{week.id}
                </div>
              </div>

              {/* Combined Progress Ring */}
              <div className="flex justify-center my-2 relative">
                <div className="w-16 h-16 flex items-center justify-center relative">
                  <svg className="w-16 h-16 transform -rotate-90">
                    <circle
                      cx="32"
                      cy="32"
                      r={26}
                      stroke="#1E293B"
                      strokeWidth="4.5"
                      fill="transparent"
                    />
                    <motion.circle
                      cx="32"
                      cy="32"
                      r={26}
                      stroke={ringColor}
                      strokeWidth="4.5"
                      fill="transparent"
                      strokeDasharray={2 * Math.PI * 26}
                      initial={{ strokeDashoffset: 2 * Math.PI * 26 }}
                      animate={{ strokeDashoffset: 2 * Math.PI * 26 - (combinedPercent / 100) * (2 * Math.PI * 26) }}
                      transition={{ duration: 0.8, ease: 'easeOut' }}
                      style={{
                        filter: selectedWeekId === week.id ? `drop-shadow(0 0 4px ${ringColor})` : 'none',
                        strokeLinecap: 'round'
                      }}
                    />
                  </svg>
                  <span className="absolute text-xs sm:text-sm font-black text-white">
                    {combinedPercent}%
                  </span>
                </div>
              </div>

              {/* Status Breakdown (Primary Requested Signals mapped) */}
              <div className="pt-3 border-t border-slate-700/40 space-y-1.5 text-xs font-sans">
                <div className="flex justify-between font-bold text-red-300">
                  <span>Citations:</span>
                  <span>{commCount}/17</span>
                </div>
                <div className="flex justify-between font-bold text-emerald-300">
                  <span>SEO Traffic:</span>
                  <span>{seoVisitors} visitors</span>
                </div>
                <div className="flex justify-between font-bold text-cyan-300">
                  <span>Replies:</span>
                  <span>{outreachReplies}/5</span>
                </div>
              </div>

              {/* Active neon highlight bar */}
              {selectedWeekId === week.id && (
                <div 
                  className="absolute top-0 left-6 right-6 h-[3px] rounded-full" 
                  style={{ 
                    backgroundColor: ringColor,
                    boxShadow: `0 0 10px ${ringColor}` 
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
        
        // Community filter
        const weekEntries = entries.filter(e => e.date >= selectedWeek.start && e.date <= selectedWeek.end);
        const redditReplies = weekEntries.filter(e => e.platform === 'Reddit' && e.type === 'Reply');
        const quoraReplies = weekEntries.filter(e => e.platform === 'Quora' && e.type === 'Reply');
        const totalReplies = redditReplies.length + quoraReplies.length;

        // SEO filter
        const weekSeo = seoEntries.filter(e => e.date >= selectedWeek.start && e.date <= selectedWeek.end);
        const publishedBlogs = weekSeo.filter(e => e.status === 'Published');
        const seoVisitors = publishedBlogs.reduce((acc, curr) => acc + (curr.visitors || 0), 0);

        // Outreach filter
        const weekOutreach = outreachEntries.filter(e => e.date >= selectedWeek.start && e.date <= selectedWeek.end);
        const totalOutreachPitches = weekOutreach.length;
        const outreachRepliesReceived = weekOutreach.filter(e => e.status === 'Replied' || e.status === 'Link Secured').length;

        // Multi-progress rings calculation
        const commPercent = Math.min(Math.round((totalReplies / 17) * 100), 100);
        const seoPercent = Math.min(Math.round((seoVisitors / 1000) * 100), 100);
        const outrPercent = Math.min(Math.round((outreachRepliesReceived / 5) * 100), 100);

        return (
          <motion.div
            layout
            key={selectedWeekId}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-8 sm:p-10 rounded-3xl bg-[#111E36] border border-cyan-500/30 shadow-[0_8px_30px_rgba(15,23,42,0.15)] font-sans space-y-8"
          >
            {/* Header of Detail Panel */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-6 border-b border-slate-700/60">
              <div className="space-y-1">
                <span className="text-xs sm:text-sm text-cyan-400 uppercase tracking-widest font-black flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  Detailed Progression Tracker • {selectedWeek.range}
                </span>
                <h3 className="text-2xl font-black text-white">
                  {selectedWeek.name} Campaign Performance
                </h3>
              </div>
              <div className="flex flex-wrap gap-3">
                <span className="px-4 py-2 rounded-full text-xs sm:text-sm font-extrabold border bg-slate-900 border-slate-700 text-slate-300">
                  Week Status: <strong className="text-cyan-400 uppercase">{selectedWeek.status}</strong>
                </span>
              </div>
            </div>

            {/* Combined Goals Cards Grid (Signals highlighted neatly and spacious) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-2">
              
              {/* Card 1: Community Outreach */}
              <div className="p-6 rounded-2xl bg-[#0A1428] border border-slate-700/60 flex flex-col justify-between space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-extrabold text-white flex items-center gap-2 uppercase tracking-wider">
                    <MessageCircle className="w-5 h-5 text-red-400" />
                    Community replies
                  </span>
                  <span className="text-sm font-extrabold text-slate-300">
                    {totalReplies} / 17
                  </span>
                </div>
                <div className="w-full bg-[#111E36] rounded-full h-3 overflow-hidden">
                  <div 
                    className="bg-red-500 h-3 rounded-full transition-all duration-500" 
                    style={{ width: `${commPercent}%` }}
                  />
                </div>
                <div className="pt-2 border-t border-slate-800/60 flex flex-col gap-1 text-xs text-slate-400">
                  <div className="flex justify-between font-bold">
                    <span>Reddit vs Quora Ratio:</span>
                    <span className="text-red-400 font-black">{redditReplies.length} R : {quoraReplies.length} Q</span>
                  </div>
                  <div className="flex justify-between font-semibold mt-1">
                    <span>Goal: 17 forum citations</span>
                    <span className={commPercent >= 100 ? 'text-teal-400 font-black' : 'text-slate-300'}>
                      {commPercent}% Met
                    </span>
                  </div>
                </div>
              </div>

              {/* Card 2: SEO Sourced Visitors (PRIMARY SIGNAL) */}
              <div className="p-6 rounded-2xl bg-[#0A1428] border border-slate-700/60 flex flex-col justify-between space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-extrabold text-white flex items-center gap-2 uppercase tracking-wider">
                    <Users className="w-5 h-5 text-emerald-400" />
                    SEO Website Visitors
                  </span>
                  <span className="text-sm font-extrabold text-slate-300">
                    {seoVisitors} / 1,000
                  </span>
                </div>
                <div className="w-full bg-[#111E36] rounded-full h-3 overflow-hidden">
                  <div 
                    className="bg-emerald-500 h-3 rounded-full transition-all duration-500" 
                    style={{ width: `${seoPercent}%` }}
                  />
                </div>
                <div className="pt-2 border-t border-slate-800/60 flex flex-col gap-1 text-xs text-slate-400">
                  <div className="flex justify-between font-semibold mt-1">
                    <span>Goal: 1,000 visitors</span>
                    <span className={seoPercent >= 100 ? 'text-teal-400 font-black' : 'text-slate-300'}>
                      {seoPercent}% Met
                    </span>
                  </div>
                </div>
              </div>

              {/* Card 3: Outreach Replies Received (PRIMARY SIGNAL) */}
              <div className="p-6 rounded-2xl bg-[#0A1428] border border-slate-700/60 flex flex-col justify-between space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-extrabold text-white flex items-center gap-2 uppercase tracking-wider">
                    <Mail className="w-5 h-5 text-cyan-400" />
                    Outreach Replies
                  </span>
                  <span className="text-sm font-extrabold text-slate-300">
                    {outreachRepliesReceived} / 5
                  </span>
                </div>
                <div className="w-full bg-[#111E36] rounded-full h-3 overflow-hidden">
                  <div 
                    className="bg-cyan-500 h-3 rounded-full transition-all duration-500" 
                    style={{ width: `${outrPercent}%` }}
                  />
                </div>
                <div className="pt-2 border-t border-slate-800/60 flex flex-col gap-1 text-xs text-slate-400">
                  <div className="flex justify-between font-bold">
                    <span>Outreach Emails Sent:</span>
                    <span className="text-cyan-400 font-black">{totalOutreachPitches} {totalOutreachPitches === 1 ? 'email' : 'emails'}</span>
                  </div>
                  <div className="flex justify-between font-semibold mt-1">
                    <span>Goal: 5 replies received</span>
                    <span className={outrPercent >= 100 ? 'text-teal-400 font-black' : 'text-slate-300'}>
                      {outrPercent}% Met
                    </span>
                  </div>
                </div>
              </div>
            </div>


          </motion.div>
        );
      })()}
    </div>
  );
};
