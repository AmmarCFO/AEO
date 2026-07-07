import { useState, useEffect } from 'react';
import { LogEntry } from './types';
import { WeeklyTargets } from './components/WeeklyTargets';
import { QualitySummary } from './components/QualitySummary';
import { DashboardCharts } from './components/DashboardCharts';
import { INITIAL_PRE_POPULATED_ENTRIES } from './utils/julyData';
import { Terminal } from 'lucide-react';

export default function App() {
  // State loaded from localStorage, defaults to initial pre-populated logs
  const [entries, setEntries] = useState<LogEntry[]>(() => {
    try {
      const stored = localStorage.getItem('editoz_community_logs');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          // Sync pre-populated entries to ensure latest defaults are respected (like 50% link compliance and 0 upvotes/replies)
          return parsed.map(entry => {
            const defaultEntry = INITIAL_PRE_POPULATED_ENTRIES.find(d => d.id === entry.id);
            if (defaultEntry) {
              return {
                ...entry,
                includedMention: defaultEntry.includedMention,
                upvotes: defaultEntry.upvotes,
                replies: defaultEntry.replies,
                notes: defaultEntry.notes
              };
            }
            return entry;
          });
        }
      }
      return INITIAL_PRE_POPULATED_ENTRIES;
    } catch (e) {
      console.error('Failed to parse logs from localStorage:', e);
      return INITIAL_PRE_POPULATED_ENTRIES;
    }
  });

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('editoz_community_logs', JSON.stringify(entries));
    } catch (e) {
      console.error('Failed to write logs to localStorage:', e);
    }
  }, [entries]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 antialiased font-sans flex flex-col selection:bg-cyan-500 selection:text-black">
      
      {/* Pristine White Header */}
      <header className="sticky top-0 z-40 bg-white/95 border-b border-slate-200/80 backdrop-blur-md shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Logo Brand Mark */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="flex items-center">
              {/* Editoz Club Wave Logo SVG (Matching Attachment) */}
              <svg className="h-9 w-auto text-slate-900" viewBox="0 0 320 80" fill="currentColor">
                {/* Wave Icon */}
                <g transform="translate(10, 5)">
                  <path d="M5 45C15 25, 35 15, 60 25C72 30, 80 40, 85 45C75 35, 60 25, 45 25C25 25, 12 35, 5 45Z" fill="currentColor" />
                  <path d="M5 58C18 38, 38 28, 63 38C75 43, 83 53, 88 58C78 48, 63 38, 48 38C28 38, 15 48, 5 58Z" fill="currentColor" />
                  <path d="M5 71C21 51, 41 41, 66 51C78 56, 86 66, 91 71C81 61, 66 51, 51 51C31 51, 18 61, 5 71Z" fill="currentColor" />
                </g>
                {/* Text "Editoz Club" */}
                <text x="110" y="53" className="font-sans font-extrabold text-[32px] tracking-tight" fill="currentColor">Editoz Club</text>
              </svg>
            </div>
            <div className="h-5 w-px bg-slate-200 hidden sm:block mx-1" />
            <div>
              <p className="text-xs text-slate-500 font-semibold mt-0.5 sm:mt-0 flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-cyan-600" />
                Reddit & Quora Outreach
              </p>
            </div>
          </div>

          {/* Clean Status Telemetry */}
          <div className="flex items-center gap-2 text-xs text-slate-600 bg-slate-100 px-3.5 py-1.5 rounded-full border border-slate-200">
            <span className="w-2.5 h-2.5 rounded-full bg-teal-500 animate-pulse" />
            <span>Status: <strong className="text-teal-600 uppercase font-bold">Ready</strong></span>
          </div>
        </div>
      </header>

      {/* Main Content Stage with White Background Behind Sections */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12 relative z-10">
        
        {/* Section 1: Weekly step progression & Editorial quality controls */}
        <section className="space-y-10">
          <WeeklyTargets entries={entries} />
          <QualitySummary entries={entries} />
        </section>

        {/* Section 2: Interactive Charts & Prompt Gap Analyzer */}
        <section className="pt-10 border-t border-slate-200/80">
          <DashboardCharts entries={entries} />
        </section>

      </main>

      {/* Clean, Non-techy Footer */}
      <footer className="bg-white border-t border-slate-200/80 py-8 mt-16 text-center text-sm text-slate-500">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-slate-500 font-semibold">© {new Date().getFullYear()} Editoz Club.</p>
        </div>
      </footer>
    </div>
  );
}
