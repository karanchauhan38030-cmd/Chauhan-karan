export interface RealProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  link?: string;
}

export interface CreativeVideoItem {
  id: string;
  title: string;
  videoSrc: string;
  posterSrc?: string;
}

export interface SkillItem {
  name: string;
  focus: string;
  iconName:
    | 'TrendingUp'
    | 'Monitor'
    | 'Share2'
    | 'Palette'
    | 'Film'
    | 'Sparkles'
    | 'Cpu'
    | 'MapPin'
    | 'Search'
    | 'Megaphone'
    | 'Instagram'
    | 'MessageCircle'
    | 'MessageSquare'
    | 'Mail'
    | 'LayoutGrid'
    | 'Globe';
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
}

export interface ToolItem {
  id:
    | 'canva'
    | 'google-flow'
    | 'google-ai-studio'
    | 'meta-business-suite'
    | 'google-business-profile'
    | 'chatgpt'
    | 'gemini'
    | 'lovable-ai';
  name: string;
  role: string;
  description: string;
}

/**
 * Editable Personal & Portfolio Configuration
 * Update any personal text, links, skills, tools, real projects, or uploaded videos here.
 */
export const PERSONAL_INFO = {
  brandName: 'CHAUHAN KARAN',
  subtitle: 'Digital Marketing Portfolio',
  heroLabel: "Hello, I'm Chauhan Karan",
  heroHeadline: 'Building Digital Experiences That Make Brands Stand Out.',
  heroDescription:
    'I am a passionate Digital Marketing fresher interested in social media marketing, creative content, AI video creation and digital growth.',
  heroRoles: ['Digital Marketer', 'Social Media Enthusiast', 'AI Content Creator'],
  heroBgUrl: '/src/assets/images/hero_abstract_tech_bg_1797401328904.jpg',
  aboutParagraphs: [
    'My name is Chauhan Karan. I am from Ahmedabad, Gujarat. I am an enthusiastic Digital Marketing fresher currently developing my knowledge and practical skills in digital marketing, social media management, AI-powered content creation and online branding.',
    'My goal is to help businesses build their online presence through creative content and effective digital strategies.',
  ],
  infoCard: [
    {label: 'Name', value: 'Chauhan Karan'},
    {label: 'Location', value: 'Ahmedabad, Gujarat'},
    {label: 'Profession', value: 'Digital Marketing Fresher'},
    {label: 'Experience', value: 'Fresher'},
    {label: 'Training', value: 'CM Classes (14 Modules)'},
  ],
  contact: {
    name: 'Chauhan Karan',
    location: 'Ahmedabad, Gujarat',
    phoneDisplay: '+91 9586362033',
    phoneRaw: '919586362033',
    email: 'karanchauhan38030@gmail.com',
    whatsappUrl: 'https://wa.me/919586362033',
    instagramHandle: '@chauhankaran.digital',
    instagramUrl: 'https://www.instagram.com/',
    linkedinHandle: 'linkedin.com/in/chauhan-karan',
    linkedinUrl: 'https://www.linkedin.com/',
  },
} as const;

export const SKILLS_DATA: SkillItem[] = [
  {
    name: 'Digital Marketing Fundamentals',
    focus: 'Core online channels, customer funnels, and campaign planning.',
    iconName: 'TrendingUp',
  },
  {
    name: 'Computer Fundamentals',
    focus: 'Digital workspace productivity, file workflows, and web tools.',
    iconName: 'Monitor',
  },
  {
    name: 'Social Media Management',
    focus: 'Content calendars, consistent posting, and audience engagement.',
    iconName: 'Share2',
  },
  {
    name: 'Canva Designing',
    focus: 'Clean social carousels, posters, banners, and brand templates.',
    iconName: 'Palette',
  },
  {
    name: 'AI Video Creation',
    focus: 'Short-form promotional clips, visual storytelling, and reels.',
    iconName: 'Film',
  },
  {
    name: 'Google Flow',
    focus: 'AI-assisted video scene generation and creative concepting.',
    iconName: 'Sparkles',
  },
  {
    name: 'Google AI Studio',
    focus: 'Prompt workflows for campaign copy, ideas, and web prototypes.',
    iconName: 'Cpu',
  },
  {
    name: 'Google Business Profile',
    focus: 'Local business listing setup, updates, and visibility basics.',
    iconName: 'MapPin',
  },
  {
    name: 'Keyword Research',
    focus: 'Discovering search terms and topic ideas for organic reach.',
    iconName: 'Search',
  },
  {
    name: 'Facebook Marketing',
    focus: 'Page growth creatives, post formatting, and campaign structure.',
    iconName: 'Megaphone',
  },
  {
    name: 'Instagram Marketing',
    focus: 'Visual feed curation, carousels, and engaging reel concepts.',
    iconName: 'Instagram',
  },
  {
    name: 'WhatsApp Marketing',
    focus: 'Direct broadcast messaging, catalog sharing, and inquiries.',
    iconName: 'MessageCircle',
  },
  {
    name: 'SMS Marketing',
    focus: 'Concise promotional alerts and direct customer reminders.',
    iconName: 'MessageSquare',
  },
  {
    name: 'Email Marketing',
    focus: 'Structured newsletters, subject lines, and clean campaign layouts.',
    iconName: 'Mail',
  },
  {
    name: 'Meta Business Suite',
    focus: 'Scheduling posts, managing inboxes, and tracking page insights.',
    iconName: 'LayoutGrid',
  },
  {
    name: 'Domain Setup',
    focus: 'Connecting custom domains and configuring basic web presence.',
    iconName: 'Globe',
  },
];

export const TOOLS_DATA: ToolItem[] = [
  {
    id: 'canva',
    name: 'Canva',
    role: 'Visual Design',
    description: 'Social media posts, carousels, brand kits, and clean marketing visuals.',
  },
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    role: 'Copy & Ideation',
    description: 'Drafting marketing copy, content calendars, campaign hooks, and scripts.',
  },
  {
    id: 'gemini',
    name: 'Gemini',
    role: 'Research & Content',
    description: 'Keyword ideation, competitor research summaries, and structured writing.',
  },
  {
    id: 'google-flow',
    name: 'Google Flow',
    role: 'AI Video Creation',
    description: 'Generating creative video scenes and visual storytelling sequences.',
  },
  {
    id: 'google-ai-studio',
    name: 'Google AI Studio',
    role: 'AI Prototyping',
    description: 'Structured prompting, campaign copy workflows, and rapid digital concepts.',
  },
  {
    id: 'lovable-ai',
    name: 'Lovable AI',
    role: 'Web Building',
    description: 'Rapid UI/UX prototyping and landing page concepts from structured prompts.',
  },
  {
    id: 'meta-business-suite',
    name: 'Meta Business Suite',
    role: 'Campaign Management',
    description: 'Scheduling Facebook & Instagram posts and organizing campaign setups.',
  },
  {
    id: 'google-business-profile',
    name: 'Google Business Profile',
    role: 'Local Presence',
    description: 'Optimizing local business listings, updates, and customer visibility.',
  },
];

/**
 * Add verified real projects here as you complete them.
 * Fake, demo, or placeholder projects have been removed.
 */
export const REAL_PROJECTS: RealProjectItem[] = [];

/**
 * Add ONLY your 5 original uploaded video files here (placed in /public/videos/).
 * Example:
 * { id: 'video-1', title: 'Project Video 1', videoSrc: '/videos/video-1.mp4' }
 */
export const CREATIVE_VIDEOS: CreativeVideoItem[] = [];

export const LEARNING_JOURNEY = {
  training: {
    program: 'Advanced Digital Marketing Training',
    institute: 'CM Classes',
    summary:
      'Hands-on practical training covering 14 foundational and modern AI-enabled digital marketing modules—from business planning and UI/UX web workflows to Meta campaigns, WhatsApp/SMS outreach, Canva design, and video content creation.',
    topics: [
      'Digital Marketing Basics',
      'Computer Fundamentals',
      'Social Media Creation',
      'AI Video Creation',
      'Canva',
      'Google Flow',
      'Google AI Studio',
      'Email Marketing',
      'WhatsApp Marketing',
      'SMS Marketing',
      'Keyword Research',
      'Domain Setup',
      'Meta Business Suite',
      'Portfolio Creation',
    ],
  },
  education: {
    qualification: '12th Standard – Commerce',
    board: 'Gujarat Secondary and Higher Secondary Education Board (GSEB)',
    location: 'Gujarat, India',
  },
} as const;
