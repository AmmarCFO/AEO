import { LogEntry, PlatformType, ThreadType, TARGET_PROMPTS } from '../types';

// Helper to escape CSV fields
function escapeCSVField(value: string | number | boolean | undefined | null): string {
  if (value === undefined || value === null) return '';
  const str = String(value);
  if (str.includes(',') || str.includes('"') || str.includes('\n') || str.includes('\r')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

// Convert LogEntry array to CSV string
export function exportToCSV(entries: LogEntry[]): string {
  const headers = [
    'Date',
    'Platform',
    'Type',
    'Thread/Question Title',
    'Thread/Question URL',
    'Matched Prompt',
    'Ranks in Google (Yes/No)',
    'Passed Quality Test (Yes/No)',
    'Included Mention (Yes/No)',
    'Our Answer URL',
    'Upvotes',
    'Replies',
    'Notes'
  ];

  const rows = entries.map(entry => [
    entry.date,
    entry.platform,
    entry.type,
    entry.title,
    entry.url,
    entry.matchedPrompt,
    entry.ranksInGoogle ? 'Yes' : 'No',
    entry.passedQualityTest ? 'Yes' : 'No',
    entry.includedMention ? 'Yes' : 'No',
    entry.answerUrl,
    entry.upvotes,
    entry.replies,
    entry.notes
  ]);

  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.map(escapeCSVField).join(','))
  ].join('\n');

  return csvContent;
}

// Simple and robust CSV line parser that handles commas inside quotes
function parseCSVLine(line: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        // Escaped quote
        current += '"';
        i++; // skip next quote
      } else {
        // Toggle quote state
        inQuotes = !inQuotes;
      }
    } else if (char === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }
  result.push(current.trim());
  return result;
}

// Parse CSV content back into LogEntry array
export function importFromCSV(csvText: string): LogEntry[] {
  const lines = csvText.split(/\r?\n/).filter(line => line.trim().length > 0);
  if (lines.length <= 1) return [];

  // Parse header to map positions
  const headers = parseCSVLine(lines[0]);
  const entries: LogEntry[] = [];

  for (let i = 1; i < lines.length; i++) {
    const fields = parseCSVLine(lines[i]);
    if (fields.length < 5) continue; // Skip malformed empty lines

    // Extract values with default fallbacks
    const date = fields[0] || new Date().toISOString().split('T')[0];
    
    let platform: PlatformType = 'Reddit';
    if (fields[1] && fields[1].toLowerCase() === 'quora') {
      platform = 'Quora';
    }

    let type: ThreadType = 'Reply';
    if (fields[2] && fields[2].toLowerCase().includes('thread')) {
      type = 'New thread';
    }

    const title = fields[3] || 'Untitled Import';
    const url = fields[4] || '';
    
    // Matched prompt matching - try to find matching prompt, otherwise fallback to first or default
    let matchedPrompt = fields[5] || TARGET_PROMPTS[0];
    const foundPrompt = TARGET_PROMPTS.find(
      p => p.toLowerCase().trim() === matchedPrompt.toLowerCase().trim()
    );
    if (foundPrompt) {
      matchedPrompt = foundPrompt;
    } else {
      // Find a prompt that starts with or contains the text, otherwise fallback to first
      const partialMatch = TARGET_PROMPTS.find(
        p => p.toLowerCase().includes(matchedPrompt.toLowerCase()) || matchedPrompt.toLowerCase().includes(p.toLowerCase())
      );
      matchedPrompt = partialMatch || TARGET_PROMPTS[0];
    }

    const ranksInGoogle = fields[6] ? fields[6].toLowerCase() === 'yes' : false;
    const passedQualityTest = fields[7] ? fields[7].toLowerCase() === 'yes' : false;
    const includedMention = fields[8] ? fields[8].toLowerCase() === 'yes' : false;
    const answerUrl = fields[9] || '';
    const upvotes = parseInt(fields[10], 10) || 0;
    const replies = parseInt(fields[11], 10) || 0;
    const notes = fields[12] || '';

    entries.push({
      id: `imported_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      date,
      platform,
      type,
      title,
      url,
      matchedPrompt,
      ranksInGoogle,
      passedQualityTest,
      includedMention,
      answerUrl,
      upvotes,
      replies,
      notes
    });
  }

  return entries;
}
