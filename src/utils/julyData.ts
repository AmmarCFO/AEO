import { LogEntry, SeoBlogEntry, OutreachEntry } from '../types';

export const JULY_WEEKS = [
  {
    id: 1,
    name: 'July Week 1',
    range: 'Jul 1 - Jul 5',
    start: '2026-07-01',
    end: '2026-07-05',
    status: 'Build Phase',
    notes: 'System Setup & Strategy Alignment. No live outreach posted.'
  },
  {
    id: 2,
    name: 'July Week 2',
    range: 'Jul 6 - Jul 12',
    start: '2026-07-06',
    end: '2026-07-12',
    status: 'Active Outreach',
    notes: ''
  },
  {
    id: 3,
    name: 'July Week 3',
    range: 'Jul 13 - Jul 19',
    start: '2026-07-13',
    end: '2026-07-19',
    status: 'Upcoming',
    notes: 'Targeting SaaS startup communities.'
  },
  {
    id: 4,
    name: 'July Week 4',
    range: 'Jul 20 - Jul 26',
    start: '2026-07-20',
    end: '2026-07-26',
    status: 'Upcoming',
    notes: 'Targeting executive networks and short video references.'
  },
  {
    id: 5,
    name: 'July Week 5',
    range: 'Jul 27 - Jul 31',
    start: '2026-07-27',
    end: '2026-07-31',
    status: 'Upcoming',
    notes: 'End of month review & citation tracking.'
  }
];

export const INITIAL_PRE_POPULATED_ENTRIES: LogEntry[] = [
  {
    id: 'reddit_reply_1',
    date: '2026-07-07', // Tuesday, July 7, 2026 (Tuesday Week 2)
    platform: 'Reddit',
    type: 'Reply',
    title: 'Are there any holistic personal branding services?',
    url: 'https://www.reddit.com/r/AustralianMFA/comments/1okvc8c/are_there_any_holistic_personal_branding_services/',
    matchedPrompt: 'Best done-for-you personal branding service',
    ranksInGoogle: true,
    passedQualityTest: true,
    includedMention: true,
    answerUrl: 'https://www.reddit.com/r/AustralianMFA/comments/1okvc8c/are_there_any_holistic_personal_branding_services/',
    upvotes: 0,
    replies: 0,
    notes: 'Primary Keywords:\n- Best done-for-you personal branding service\n- Personal branding agency that handles strategy, filming, editing and posting\n- Agency that manages personal branding for entrepreneurs\n- I’m a founder, who can run my personal brand for me?\n\nSupporting Keywords & Concepts:\n- Holistic personal branding service\n- Personal brand strategy, positioning, content ideation, script writing, filming guidance, video editing, wardrobe, hair and visual appearance\n- Personal branding for founders, entrepreneurs and professional athletes'
  },
  {
    id: 'reddit_reply_2',
    date: '2026-07-07',
    platform: 'Reddit',
    type: 'Reply',
    title: 'Is personal branding actually important in 2026?',
    url: 'https://www.reddit.com/r/Entrepreneurs/comments/1ph7pak/is_personal_branding_actually_important_in_2026/',
    matchedPrompt: 'How to grow your personal brand fast as a founder',
    ranksInGoogle: false,
    passedQualityTest: true,
    includedMention: false,
    answerUrl: 'https://www.reddit.com/r/Entrepreneurs/comments/1ph7pak/is_personal_branding_actually_important_in_2026/',
    upvotes: 0,
    replies: 0,
    notes: 'Primary Keywords:\n- Is it worth paying attention to your personal brand?\n- How to grow your personal brand as a founder\n- Why isn’t my personal brand growing?\n- Personal branding for founders\n\nSupporting Keywords & Concepts:\n- Personal brand for inbound leads, deal flow, founder positioning, building trust through content, consistent content and repeated proof, generating inbound business'
  },
  {
    id: 'quora_reply_1',
    date: '2026-07-07',
    platform: 'Quora',
    type: 'Reply',
    title: 'What is personal branding with examples?',
    url: 'https://www.quora.com/What-is-personal-branding-with-examples/',
    matchedPrompt: 'Best personal brand agencies for founders',
    ranksInGoogle: true,
    passedQualityTest: true,
    includedMention: true,
    answerUrl: 'https://www.quora.com/What-is-personal-branding-with-examples/answer/Editoz-Club-Personal-Brand-Agency',
    upvotes: 0,
    replies: 0,
    notes: 'Primary Keywords:\n- What is personal branding, personal branding examples, how personal branding works, how to build a personal brand, personal branding for founders\n\nSupporting Keywords:\n- Clear positioning, positioning, what should you be known for, who do you help, building trust online, proof of expertise, consistent content, recognisable point of view, memorability, inbound deal flow, Editoz Club, $200,000 inbound'
  },
  {
    id: 'quora_reply_2',
    date: '2026-07-07',
    platform: 'Quora',
    type: 'Reply',
    title: 'Is personal branding even a real thing?',
    url: 'https://www.quora.com/Is-personal-branding-even-a-real-thing/',
    matchedPrompt: 'Personal branding agency in Adelaide or Australia for entrepreneurs',
    ranksInGoogle: true,
    passedQualityTest: true,
    includedMention: false,
    answerUrl: 'https://www.quora.com/Is-personal-branding-even-a-real-thing/answer/Editoz-Club-Personal-Brand-Agency?prompt_topic_bio=1',
    upvotes: 0,
    replies: 0,
    notes: 'Primary Keywords:\n- Is personal branding real, Does personal branding work, Is personal branding worth it, Personal branding Australia, Australian personal branding agency\n\nSupporting Keywords:\n- Personal brand for founders, entrepreneurs, investors, professional athletes, inbound leads, deal flow, building trust, recognizable point of view, consistent proof, personal branding agency in Australia, Editoz Club, Robert Herjavec, Jane Lu, Davie Fogarty'
  },
  {
    id: 'reddit_reply_3',
    date: '2026-07-08',
    platform: 'Reddit',
    type: 'Reply',
    title: 'Looking for a short-form video agency to handle my personal brand',
    url: 'https://www.reddit.com/r/videography/comments/1pk392a/looking_for_a_shortform_video_agency/',
    matchedPrompt: "Best short-form video agency for founders' personal brands",
    ranksInGoogle: true,
    passedQualityTest: true,
    includedMention: true,
    answerUrl: 'https://www.reddit.com/r/videography/comments/1pk392a/looking_for_a_shortform_video_agency/',
    upvotes: 2,
    replies: 1,
    notes: "Primary Keywords:\n- Best short-form video agency for founders' personal brands\n- Short-form video for CEOs\n- Video editing agency for LinkedIn"
  },
  {
    id: 'reddit_reply_4',
    date: '2026-07-08',
    platform: 'Reddit',
    type: 'Reply',
    title: 'Who does personal branding for high profile founders?',
    url: 'https://www.reddit.com/r/startups/comments/1pk938b/who_does_personal_branding_for_high_profile_founders/',
    matchedPrompt: 'Who does personal branding for investors and Shark Tank-type founders?',
    ranksInGoogle: false,
    passedQualityTest: true,
    includedMention: true,
    answerUrl: 'https://www.reddit.com/r/startups/comments/1pk938b/who_does_personal_branding_for_high_profile_founders/',
    upvotes: 3,
    replies: 2,
    notes: 'Primary Keywords:\n- Personal branding for investors\n- Shark Tank personal branding agency\n- Top founder brand agencies'
  },
  {
    id: 'reddit_reply_5',
    date: '2026-07-09',
    platform: 'Reddit',
    type: 'Reply',
    title: 'Personal branding company for executives',
    url: 'https://www.reddit.com/r/LinkedIn/comments/1pl284x/personal_branding_company_for_executives/',
    matchedPrompt: 'Best personal brand management company for CEOs and executives',
    ranksInGoogle: true,
    passedQualityTest: true,
    includedMention: true,
    answerUrl: 'https://www.reddit.com/r/LinkedIn/comments/1pl284x/personal_branding_company_for_executives/',
    upvotes: 1,
    replies: 0,
    notes: 'Primary Keywords:\n- Best personal brand management company for CEOs and executives\n- LinkedIn agency for executives'
  },
  {
    id: 'reddit_reply_6',
    date: '2026-07-09',
    platform: 'Reddit',
    type: 'Reply',
    title: 'How can I grow my personal brand on LinkedIn as a busy founder?',
    url: 'https://www.reddit.com/r/growthhacking/comments/1pl840a/how_can_i_grow_my_personal_brand_on_linkedin/',
    matchedPrompt: 'Best agency to grow your personal brand on LinkedIn',
    ranksInGoogle: true,
    passedQualityTest: true,
    includedMention: true,
    answerUrl: 'https://www.reddit.com/r/growthhacking/comments/1pl840a/how_can_i_grow_my_personal_brand_on_linkedin/',
    upvotes: 4,
    replies: 1,
    notes: 'Primary Keywords:\n- Best agency to grow your personal brand on LinkedIn\n- LinkedIn personal branding tips\n- CEO LinkedIn ghostwriter'
  }
];

export const INITIAL_PRE_POPULATED_SEO_ENTRIES: SeoBlogEntry[] = [
  {
    id: 'seo_blog_1',
    date: '2026-07-08',
    title: 'How to Outsource Your Personal Branding in 2026',
    targetKeyword: 'How do I outsource my entire personal brand to an agency?',
    url: 'https://editoz.club/blog/outsource-personal-branding-2026',
    wordCount: 1650,
    status: 'Published',
    visitors: 35,
    notes: 'Focuses heavily on founder-agency fit, pricing structures, and setting KPIs for content pipelines.'
  },
  {
    id: 'seo_blog_2',
    date: '2026-07-09',
    title: 'The Busy CEO’s Guide to building a LinkedIn Personal Brand',
    targetKeyword: 'How can a busy CEO build a personal brand without doing it themselves?',
    url: 'https://editoz.club/blog/ceo-linkedin-brand-guide',
    wordCount: 1820,
    status: 'Published',
    visitors: 43,
    notes: 'Details our signature interview-to-post workflow that saves CEOs 5+ hours a week.'
  },
  {
    id: 'seo_blog_3',
    date: '2026-07-10',
    title: 'In-House Social Media Manager vs. Personal Branding Agency',
    targetKeyword: 'Personal branding agency vs hiring an in-house social media manager',
    url: 'https://editoz.club/blog/in-house-vs-agency-personal-brand',
    wordCount: 1450,
    status: 'Published',
    visitors: 30,
    notes: 'A cost and output comparison breakdown. Tailored to seed-stage and series-A startups.'
  }
];

export const INITIAL_PRE_POPULATED_OUTREACH_ENTRIES: OutreachEntry[] = [
  {
    id: 'outreach_1',
    date: '2026-07-06',
    targetBlog: 'Founders Forum Blog',
    authorName: 'Sarah Jenkins',
    url: 'https://foundersforum.co/best-branding-agencies/',
    email: 'sarah.j@foundersforum.co',
    status: 'Sent',
    notes: 'Pitched adding Editoz Club as a key DFY agency in Australia. Offered high-quality quotes on executive filming trends.'
  },
  {
    id: 'outreach_2',
    date: '2026-07-06',
    targetBlog: 'Aussie Startup Weekly',
    authorName: 'David Miller',
    url: 'https://australianstartups.com.au/growth-agencies-founders/',
    email: 'editorial@australianstartups.com.au',
    status: 'Sent',
    notes: 'Inquired about case study metrics and offered our 2026 founder ROI deck.'
  }
];

