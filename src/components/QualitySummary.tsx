import React from 'react';
import { LogEntry } from '../types';
import { isWithinCurrentWeek } from '../utils/dateHelpers';
import { ShieldCheck, Award, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface QualitySummaryProps {
  entries: LogEntry[];
}

export const QualitySummary: React.FC<QualitySummaryProps> = ({ entries }) => {
  // Filter for July active logs
  const julyEntries = entries.filter(e => e.date.startsWith('2026-07'));

  // Metrics calculation
  const totalLogged = julyEntries.length;
  
  // Passed quality test (is high enough standard to read as natural standalone piece of advice)
  const qualityApprovedCount = julyEntries.filter(e => e.passedQualityTest).length;
  const qualityPercentage = totalLogged > 0 ? Math.round((qualityApprovedCount / totalLogged) * 100) : 0;

  // Includes a natural, contextually relevant link/brand mention
  const linkMentionCount = julyEntries.filter(e => e.includedMention).length;
  const mentionPercentage = totalLogged > 0 ? Math.round((linkMentionCount / totalLogged) * 100) : 0;

  return (
    <div className="w-full space-y-8">
      
      {/* Editorial Quality Grid Title */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="space-y-1">
          <span className="text-xs sm:text-sm text-indigo-600 uppercase tracking-widest font-extrabold block">
            Editorial Quality Controls
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Citation Compliance & Quality Audits
          </h2>
          <p className="text-sm sm:text-base text-slate-500 leading-relaxed max-w-3xl">
            Our quality controllers audit every forum mention and citation to guarantee index permanence and prevent flag triggers.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 font-sans">
        
        {/* Metric Card 1: Standalone Quality */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="p-8 sm:p-10 rounded-3xl bg-[#111E36] border border-slate-700/60 flex flex-col sm:flex-row items-start gap-6 hover:border-fuchsia-500/30 transition-all shadow-[0_8px_30px_rgba(0,0,0,0.12)] text-white"
        >
          <div className="p-4 bg-fuchsia-950/60 border border-fuchsia-800/40 text-fuchsia-400 rounded-2xl flex-shrink-0">
            <Award className="w-8 h-8" />
          </div>
          <div className="space-y-4 flex-1 min-w-0">
            <div className="flex items-baseline justify-between gap-4">
              <span className="text-4xl sm:text-5xl font-black text-white tracking-tight">
                {qualityPercentage}%
              </span>
              <span className="text-xs sm:text-sm text-fuchsia-400 uppercase tracking-wider font-extrabold">
                Approved
              </span>
            </div>
            <div className="space-y-1.5">
              <h4 className="text-base sm:text-lg font-black text-white tracking-wide">
                Standalone Quality Check
              </h4>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Posts evaluated by senior copy editors that read as 100% natural, authoritative advice. Ensures we are never flagged as spam.
              </p>
            </div>
            <div className="pt-4 flex justify-between text-xs sm:text-sm text-slate-300 border-t border-slate-700/40 font-semibold">
              <span className="text-fuchsia-400">Passed Quality Standard</span>
              <span className="text-white font-extrabold">{qualityApprovedCount} of {totalLogged} logs</span>
            </div>
          </div>
        </motion.div>

        {/* Metric Card 2: Brand/Link Mention Inclusion */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="p-8 sm:p-10 rounded-3xl bg-[#111E36] border border-slate-700/60 flex flex-col sm:flex-row items-start gap-6 hover:border-teal-500/30 transition-all shadow-[0_8px_30px_rgba(0,0,0,0.12)] text-white"
        >
          <div className="p-4 bg-teal-950/60 border border-teal-800/40 text-teal-400 rounded-2xl flex-shrink-0">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <div className="space-y-4 flex-1 min-w-0">
            <div className="flex items-baseline justify-between gap-4">
              <span className="text-4xl sm:text-5xl font-black text-white tracking-tight">
                {mentionPercentage}%
              </span>
              <span className="text-xs sm:text-sm text-teal-400 uppercase tracking-wider font-extrabold">
                Mentioned
              </span>
            </div>
            <div className="space-y-1.5">
              <h4 className="text-base sm:text-lg font-black text-white tracking-wide">
                Link & Mention Compliance
              </h4>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Citations containing direct, context-appropriate hyperlinks and natural brand callouts to Editoz Club.
              </p>
            </div>
            <div className="pt-4 flex justify-between text-xs sm:text-sm text-slate-300 border-t border-slate-700/40 font-semibold">
              <span className="text-teal-400">Inclusion Compliance</span>
              <span className="text-white font-extrabold">{linkMentionCount} of {totalLogged} logs</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Compliance Quality Warning */}
      {qualityPercentage < 80 && (
        <div className="p-5 sm:p-6 rounded-2xl bg-amber-950/40 border border-amber-800/40 flex items-start sm:items-center gap-4 text-sm sm:text-base text-amber-200">
          <AlertCircle className="w-6 h-6 flex-shrink-0 text-amber-400 mt-0.5 sm:mt-0" />
          <span>
            Compliance Alert: July campaign standalone quality is at <strong>{qualityPercentage}%</strong>. Keep editorial standards high to ensure Google index permanence.
          </span>
        </div>
      )}
    </div>
  );
};
