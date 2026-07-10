import { useState, useEffect } from 'react';
import { LogEntry, SeoBlogEntry, OutreachEntry } from './types';
import { WeeklyTargets } from './components/WeeklyTargets';
import { QualitySummary } from './components/QualitySummary';
import { DashboardCharts } from './components/DashboardCharts';
import { 
  INITIAL_PRE_POPULATED_ENTRIES, 
  INITIAL_PRE_POPULATED_SEO_ENTRIES, 
  INITIAL_PRE_POPULATED_OUTREACH_ENTRIES 
} from './utils/julyData';
import { Terminal, Database } from 'lucide-react';

export default function App() {
  // 1. State for Community Outreach logs
  const [entries, setEntries] = useState<LogEntry[]>(() => {
    try {
      const stored = localStorage.getItem('editoz_community_logs');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          // Sync pre-populated entries to guarantee consistent parameters
          const validPrePopulatedIds = new Set(INITIAL_PRE_POPULATED_ENTRIES.map(e => e.id));
          const filteredParsed = parsed.filter(entry => {
            if (entry.id.startsWith('reddit_') || entry.id.startsWith('quora_')) {
              return validPrePopulatedIds.has(entry.id);
            }
            return true;
          });
          const parsedIds = new Set(filteredParsed.map(p => p.id));
          const missingPrePopulated = INITIAL_PRE_POPULATED_ENTRIES.filter(e => !parsedIds.has(e.id));
          const synced = filteredParsed.map(entry => {
            const defaultEntry = INITIAL_PRE_POPULATED_ENTRIES.find(d => d.id === entry.id);
            if (defaultEntry) {
              return {
                ...entry,
                platform: defaultEntry.platform,
                type: defaultEntry.type,
                date: defaultEntry.date,
                title: defaultEntry.title,
                url: defaultEntry.url,
                matchedPrompt: defaultEntry.matchedPrompt,
                ranksInGoogle: defaultEntry.ranksInGoogle,
                passedQualityTest: defaultEntry.passedQualityTest,
                includedMention: defaultEntry.includedMention,
                upvotes: defaultEntry.upvotes,
                replies: defaultEntry.replies,
                notes: defaultEntry.notes
              };
            }
            return entry;
          });
          return [...synced, ...missingPrePopulated];
        }
      }
      return INITIAL_PRE_POPULATED_ENTRIES;
    } catch (e) {
      console.error('Failed to parse logs from localStorage:', e);
      return INITIAL_PRE_POPULATED_ENTRIES;
    }
  });

  // 2. State for SEO blogs pipeline
  const [seoEntries, setSeoEntries] = useState<SeoBlogEntry[]>(() => {
    try {
      const stored = localStorage.getItem('editoz_seo_logs');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const validPrePopulatedIds = new Set(INITIAL_PRE_POPULATED_SEO_ENTRIES.map(e => e.id));
          const filteredParsed = parsed.filter(entry => {
            if (entry.id.startsWith('seo_blog_')) {
              return validPrePopulatedIds.has(entry.id);
            }
            return true;
          });
          const parsedIds = new Set(filteredParsed.map(p => p.id));
          const missingPrePopulated = INITIAL_PRE_POPULATED_SEO_ENTRIES.filter(e => !parsedIds.has(e.id));
          const synced = filteredParsed.map(entry => {
            const defaultEntry = INITIAL_PRE_POPULATED_SEO_ENTRIES.find(d => d.id === entry.id);
            if (defaultEntry) {
              return {
                ...entry,
                visitors: defaultEntry.visitors,
                wordCount: defaultEntry.wordCount,
                notes: defaultEntry.notes,
                status: defaultEntry.status,
                title: defaultEntry.title,
                targetKeyword: defaultEntry.targetKeyword,
                url: defaultEntry.url,
                date: defaultEntry.date
              };
            }
            return entry;
          });
          return [...synced, ...missingPrePopulated];
        }
      }
      return INITIAL_PRE_POPULATED_SEO_ENTRIES;
    } catch (e) {
      console.error('Failed to parse SEO logs:', e);
      return INITIAL_PRE_POPULATED_SEO_ENTRIES;
    }
  });

  // 3. State for Listicle Outreach pitches
  const [outreachEntries, setOutreachEntries] = useState<OutreachEntry[]>(() => {
    try {
      const stored = localStorage.getItem('editoz_outreach_logs');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const validPrePopulatedIds = new Set(INITIAL_PRE_POPULATED_OUTREACH_ENTRIES.map(e => e.id));
          const filteredParsed = parsed.filter(entry => {
            if (entry.id.startsWith('outreach_')) {
              return validPrePopulatedIds.has(entry.id);
            }
            return true;
          });
          const parsedIds = new Set(filteredParsed.map(p => p.id));
          const missingPrePopulated = INITIAL_PRE_POPULATED_OUTREACH_ENTRIES.filter(e => !parsedIds.has(e.id));
          const synced = filteredParsed.map(entry => {
            const defaultEntry = INITIAL_PRE_POPULATED_OUTREACH_ENTRIES.find(d => d.id === entry.id);
            if (defaultEntry) {
              return {
                ...entry,
                status: defaultEntry.status,
                notes: defaultEntry.notes,
                date: defaultEntry.date,
                targetBlog: defaultEntry.targetBlog,
                authorName: defaultEntry.authorName,
                url: defaultEntry.url,
                email: defaultEntry.email
              };
            }
            return entry;
          });
          return [...synced, ...missingPrePopulated];
        }
      }
      return INITIAL_PRE_POPULATED_OUTREACH_ENTRIES;
    } catch (e) {
      console.error('Failed to parse Outreach logs:', e);
      return INITIAL_PRE_POPULATED_OUTREACH_ENTRIES;
    }
  });

  // Sync state to local storage to persist the starting state cleanly
  useEffect(() => {
    try {
      localStorage.setItem('editoz_community_logs', JSON.stringify(entries));
    } catch (e) {
      console.error('Failed to write logs to localStorage:', e);
    }
  }, [entries]);

  useEffect(() => {
    try {
      localStorage.setItem('editoz_seo_logs', JSON.stringify(seoEntries));
    } catch (e) {
      console.error('Failed to write SEO logs to localStorage:', e);
    }
  }, [seoEntries]);

  useEffect(() => {
    try {
      localStorage.setItem('editoz_outreach_logs', JSON.stringify(outreachEntries));
    } catch (e) {
      console.error('Failed to write Outreach logs to localStorage:', e);
    }
  }, [outreachEntries]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 antialiased font-sans flex flex-col selection:bg-cyan-500 selection:text-black">
      
      {/* Pristine, Generous Header */}
      <header className="sticky top-0 z-40 bg-white/95 border-b border-slate-200/80 backdrop-blur-md shadow-[0_2px_10px_rgba(0,0,0,0.03)] py-6 px-4 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Logo Brand Mark */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="flex items-center">
              {/* Editoz Club Wave Logo SVG */}
              <svg className="h-11 w-auto text-slate-900" viewBox="0 0 320 80" fill="currentColor">
                <g transform="translate(10, 5)">
                  <path d="M5 45C15 25, 35 15, 60 25C72 30, 80 40, 85 45C75 35, 60 25, 45 25C25 25, 12 35, 5 45Z" fill="currentColor" />
                  <path d="M5 58C18 38, 38 28, 63 38C75 43, 83 53, 88 58C78 48, 63 38, 48 38C28 38, 15 48, 5 58Z" fill="currentColor" />
                  <path d="M5 71C21 51, 41 41, 66 51C78 56, 86 66, 91 71C81 61, 66 51, 51 51C31 51, 18 61, 5 71Z" fill="currentColor" />
                </g>
                <text x="110" y="53" className="font-sans font-extrabold text-[32px] tracking-tight" fill="currentColor">Editoz Club</text>
              </svg>
            </div>
            <div className="h-6 w-px bg-slate-200 hidden sm:block mx-1" />
            <div>
              <p className="text-sm sm:text-base text-slate-500 font-bold mt-1 sm:mt-0 flex items-center gap-2">
                <Terminal className="w-4 h-4 text-cyan-600" />
                Organic Marketing Operations
              </p>
            </div>
          </div>

          {/* Clean Status Telemetry (Slightly larger, high contrast) */}
          <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-700 bg-slate-100 px-5 py-2.5 rounded-full border border-slate-200/80 font-semibold shadow-sm">
            <span className="w-3 h-3 rounded-full bg-teal-500 animate-pulse" />
            <span>Console Status: <strong className="text-teal-600 uppercase font-black">Live Unified</strong></span>
          </div>
        </div>
      </header>

      {/* Main Content Stage with Substantial Margins and Breathing Room */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 sm:px-8 lg:px-12 py-16 sm:py-20 space-y-20 sm:space-y-28 relative z-10">
        
        {/* Section 1: Weekly step progression & Editorial quality controls */}
        <section className="space-y-16 sm:space-y-24">
          <WeeklyTargets 
            entries={entries} 
            seoEntries={seoEntries} 
            outreachEntries={outreachEntries} 
          />
          
          <div className="pt-12 border-t border-slate-200/80">
            <QualitySummary entries={entries} />
          </div>
        </section>

        {/* Section 2: Interactive Charts & Prompt Gap Analyzer */}
        <section className="pt-16 border-t border-slate-200/80">
          <DashboardCharts 
            entries={entries} 
            seoEntries={seoEntries} 
            outreachEntries={outreachEntries} 
          />
        </section>

      </main>

      {/* Clean, Spacious Footer */}
      <footer className="bg-white border-t border-slate-200/80 py-12 mt-28 text-center text-sm sm:text-base text-slate-500">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-slate-500 font-bold tracking-tight">© {new Date().getFullYear()} Editoz Club. Organic Marketing Platform.</p>
        </div>
      </footer>
    </div>
  );
}
