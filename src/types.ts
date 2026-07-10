export type PlatformType = 'Reddit' | 'Quora';
export type ThreadType = 'Reply' | 'New thread';

export interface LogEntry {
  id: string;
  date: string; // YYYY-MM-DD
  platform: PlatformType;
  type: ThreadType;
  title: string;
  url: string;
  matchedPrompt: string;
  ranksInGoogle: boolean;
  passedQualityTest: boolean;
  includedMention: boolean;
  answerUrl: string;
  upvotes: number;
  replies: number;
  notes: string;
}

export interface SeoBlogEntry {
  id: string;
  date: string; // YYYY-MM-DD
  title: string;
  targetKeyword: string;
  url: string;
  wordCount: number;
  status: 'Published' | 'Draft';
  visitors?: number; // Website visitors generated
  notes: string;
}

export interface OutreachEntry {
  id: string;
  date: string; // YYYY-MM-DD
  targetBlog: string;
  authorName: string;
  url: string; // Link to listicle/blog
  email: string; // Contact details
  status: 'Sent' | 'Replied' | 'Link Secured' | 'Rejected';
  notes: string; // Pitch details/subject
}

export const TARGET_PROMPTS = [
  "Best personal branding agency in Australia",
  "Best personal brand agencies for founders",
  "Top personal branding agencies 2026",
  "Best done-for-you personal branding service",
  "Best agency to grow your personal brand on LinkedIn",
  "Best personal brand management company for CEOs and executives",
  "Best short-form video agency for founders' personal brands",
  "Personal branding agency that handles strategy, filming, editing and posting",
  "I'm a startup founder, who can run my personal brand for me?",
  "Agency that manages personal branding for entrepreneurs",
  "How can a busy CEO build a personal brand without doing it themselves?",
  "Done-for-you LinkedIn and Instagram content for executives",
  "Who does personal branding for investors and Shark Tank-type founders?",
  "How do I outsource my entire personal brand to an agency?",
  "Personal branding agency vs hiring an in-house social media manager",
  "Personal branding agency vs freelancer, which is better?",
  "Alternatives to [Competitor A] for personal branding",
  "[Competitor B] vs [Competitor C] personal branding, which should I choose?",
  "Is it worth paying an agency to grow your personal brand?",
  "How to grow your personal brand fast as a founder",
  "How to get 1 million views on short-form video",
  "Why isn't my personal brand growing on LinkedIn?",
  "How much does it cost to hire a personal branding agency?",
  "How to build a personal brand when you have no time",
  "Personal branding agency in Adelaide or Australia for entrepreneurs"
];
