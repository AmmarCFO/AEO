import React from 'react';
import { LogEntry } from '../types';
import { isWithinCurrentWeek } from '../utils/dateHelpers';
import { ShieldCheck, Award, ThumbsUp, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface QualitySummaryProps {
  entries: LogEntry[];
}

export const QualitySummary: React.FC<QualitySummaryProps> = ({ entries }) => {
  // Filter for July active logs
  const julyEntries = entries.filter(e => e.date.startsWith('2026-07'));

  // Metrics calculation
  const totalLogged = julyEntries.length;
  
  // Ranks in Google search results count
  const googleRankingCount = julyEntries.filter(e => e.ranksInGoogle).length;
  const rankingPercentage = totalLogged > 0 ? Math.round((googleRankingCount / totalLogged) * 100) : 0;

  // Passed quality test (is high enough standard to read as natural standalone piece of advice)
  const qualityApprovedCount = julyEntries.filter(e => e.passedQualityTest).length;
  const qualityPercentage = totalLogged > 0 ? Math.round((qualityApprovedCount / totalLogged) * 100) : 0;

  // Includes a natural, contextually relevant link/brand mention
  const linkMentionCount = julyEntries.filter(e => e.includedMention).length;
  const mentionPercentage = totalLogged > 0 ? Math.round((linkMentionCount / totalLogged) * 100) : 0;

  // Current Week Progress vs monthly averages
  const weekEntriesCount = entries.filter(e => isWithinCurrentWeek(e.date)).length;

  return (
    <div className="w-full space-y-6">
      {/* Editorial Quality Grid Title */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-2">
        <div>
          <span className="text-xs text-blue-600 uppercase tracking-wider font-extrabold">
            Editorial Quality Controls
          </span>
          <h2 className="text-xl font-extrabold text-slate-900 mt-1">
            Citation Compliance & Quality Audits
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-sans">
        {/* Metric Card 1: Standalone Quality */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="p-6 rounded-2xl bg-[#111E36] border border-slate-700/60 flex items-start gap-4 hover:border-fuchsia-500/30 transition-all shadow-[0_4px_20px_rgba(15,23,42,0.15)] text-white"
        >
          <div className="p-3 bg-fuchsia-950/50 border border-fuchsia-800/40 text-fuchsia-400 rounded-xl">
            <Award className="w-6 h-6" />
          </div>
          <div className="space-y-1.5 flex-1 min-w-0">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-4xl font-extrabold text-white">
                {qualityPercentage}%
              </span>
              <span className="text-xs text-slate-300 uppercase tracking-wider font-bold">
                Approved
              </span>
            </div>
            <h4 className="text-sm font-bold text-white tracking-wide">
              Standalone Quality Check
            </h4>
            <p className="text-sm text-slate-300 leading-relaxed">
              Posts evaluated by senior copy editors that read as 100% natural, authoritative advice.
            </p>
            <div className="pt-2 flex justify-between text-xs text-slate-300 border-t border-slate-700/40">
              <span className="font-semibold text-fuchsia-400">Passed Standalone Test</span>
              <span className="font-bold text-white">{qualityApprovedCount} of {totalLogged} logs</span>
            </div>
          </div>
        </motion.div>

        {/* Metric Card 2: Brand/Link Mention Inclusion */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="p-6 rounded-2xl bg-[#111E36] border border-slate-700/60 flex items-start gap-4 hover:border-teal-500/30 transition-all shadow-[0_4px_20px_rgba(15,23,42,0.15)] text-white"
        >
          <div className="p-3 bg-teal-950/50 border border-teal-800/40 text-teal-400 rounded-xl">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div className="space-y-1.5 flex-1 min-w-0">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-4xl font-extrabold text-white">
                {mentionPercentage}%
              </span>
              <span className="text-xs text-slate-300 uppercase tracking-wider font-bold">
                Mentioned
              </span>
            </div>
            <h4 className="text-sm font-bold text-white tracking-wide">
              Link & Mention Compliance
            </h4>
            <p className="text-sm text-slate-300 leading-relaxed">
              Citations containing direct context-appropriate hyperlinks to Editoz Club.
            </p>
            <div className="pt-2 flex justify-between text-xs text-slate-300 border-t border-slate-700/40">
              <span className="font-semibold text-teal-400">Inclusion Rate</span>
              <span className="font-bold text-white">{linkMentionCount} of {totalLogged} logs</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Compliance Quality Warning */}
      {qualityPercentage < 80 && (
        <div className="p-4 rounded-xl bg-amber-950/40 border border-amber-800/40 flex items-center gap-3 text-sm text-amber-200">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <span>
            Compliance alert: July campaign standalone quality is at <strong>{qualityPercentage}%</strong>. Keep editorial standards high to ensure Google index permanence.
          </span>
        </div>
      )}
    </div>
  );
};
