export type ProjectCategory =
  | 'All'
  | 'Social Media Designs'
  | 'Instagram Post Designs'
  | 'Facebook Creatives'
  | 'AI Generated Videos'
  | 'Business Branding'
  | 'Website Design';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  shortDescription: string;
  fullDescription: string;
  imageUrl?: string;
  customPreviewType?: 'social-grid';
  toolsUsed: string[];
  deliverables: string[];
  isSamplePlaceholder: true;
  aspectNote: string;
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
  id: 'canva' | 'google-flow' | 'google-ai-studio' | 'meta-business-suite' | 'google-business-profile';
  name: string;
  role: string;
  description: string;
}

/**
 * Editable Personal & Portfolio Configuration
 * Update any text, contact links, or sample project entries here.
 */
export const PERSONAL_INFO = {
  brandName: 'CHAUHAN KARAN',
  subtitle: 'Digital Marketing Portfolio',
  heroLabel: "Hello, I'm Chauhan Karan",
  heroHeadline: 'Building Digital Experiences That Make Brands Stand Out.',
  heroDescription:
    'I am a passionate Digital Marketing fresher interested in social media marketing, creative content, AI video creation and digital growth.',
  heroRoles: ['Digital Marketer', 'Social Media Enthusiast', 'AI Content Creator'],
  portraitUrl: '/src/assets/images/hero_karan_portrait_1797316465447.jpg',
  portraitCaption: 'Portfolio Portrait · Ahmedabad, Gujarat',
  aboutParagraphs: [
    'My name is Chauhan Karan. I am from Ahmedabad, Gujarat. I am an enthusiastic Digital Marketing fresher currently developing my knowledge and practical skills in digital marketing, social media management, AI-powered content creation and online branding.',
    'My goal is to help businesses build their online presence through creative content and effective digital strategies.',
  ],
  infoCard: [
    {label: 'Name', value: 'Chauhan Karan'},
    {label: 'Location', value: 'Ahmedabad, Gujarat'},
    {label: 'Profession', value: 'Digital Marketing Fresher'},
    {label: 'Experience', value: 'Fresher'},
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
    focus: 'Prompt workflows for campaign copy, ideas, and digital content.',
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

export const SERVICES_DATA: ServiceItem[] = [
  {
    number: '01',
    title: 'Social Media Management',
    description:
      'Organizing content schedules, publishing consistent updates, and keeping brand pages active and cohesive.',
  },
  {
    number: '02',
    title: 'Social Media Post Designing',
    description:
      'Crafting clean, scroll-stopping posts, carousels, and promotional banners tailored to brand guidelines.',
  },
  {
    number: '03',
    title: 'AI Video Creation',
    description:
      'Producing engaging short-form promotional videos and concept reels using modern AI video workflows.',
  },
  {
    number: '04',
    title: 'Content Creation',
    description:
      'Writing clear captions, campaign hooks, and structured visual ideas that communicate brand value.',
  },
  {
    number: '05',
    title: 'Google Business Profile Management',
    description:
      'Setting up and refreshing business profiles with accurate details, photos, and local updates.',
  },
  {
    number: '06',
    title: 'Basic Keyword Research',
    description:
      'Identifying practical search phrases and customer questions to guide content and page topics.',
  },
  {
    number: '07',
    title: 'WhatsApp Marketing',
    description:
      'Designing clean broadcast announcements and quick-response message templates for direct outreach.',
  },
  {
    number: '08',
    title: 'Email Marketing',
    description:
      'Structuring readable promotional emails and welcome sequences with clear calls to action.',
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Social Media Designs',
  'Instagram Post Designs',
  'Facebook Creatives',
  'AI Generated Videos',
  'Business Branding',
  'Website Design',
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'sample-social-media-designs',
    title: 'Minimalist Brand Launch Social Kit',
    category: 'Social Media Designs',
    shortDescription:
      'A coordinated multi-platform social post kit designed for consistent brand storytelling and clean visual hierarchy.',
    fullDescription:
      'Sample concept project demonstrating a structured social media campaign kit. Includes announcement posts, product feature slides, and typography-driven quote templates created for cross-channel consistency.',
    customPreviewType: 'social-grid',
    toolsUsed: ['Canva', 'Meta Business Suite'],
    deliverables: ['Square Feed Templates', 'Announcement Carousel', 'Content Calendar Concept'],
    isSamplePlaceholder: true,
    aspectNote: 'Sample Concept · Editable Placeholder',
  },
  {
    id: 'sample-instagram-post-designs',
    title: 'Editorial Instagram Carousel Series',
    category: 'Instagram Post Designs',
    shortDescription:
      'Cohesive Instagram grid aesthetics and educational carousel slides built with crisp whitespace and subtle blue accents.',
    fullDescription:
      'Sample concept project showcasing an editorial Instagram feed layout. Focused on balanced typography, clean product framing, and swipeable educational slides tailored for high visual clarity.',
    imageUrl: '/src/assets/images/project_instagram_campaign_1797316465532.jpg',
    toolsUsed: ['Canva', 'Instagram Marketing'],
    deliverables: ['9-Grid Feed Preview', 'Carousel Post Series', 'Story Frame Templates'],
    isSamplePlaceholder: true,
    aspectNote: 'Sample Concept · Editable Placeholder',
  },
  {
    id: 'sample-facebook-creatives',
    title: 'Lifestyle Seasonal Ad Creative Suite',
    category: 'Facebook Creatives',
    shortDescription:
      'Clean promotional ad banners and campaign visuals formatted for desktop and mobile Facebook placements.',
    fullDescription:
      'Sample concept project illustrating digital ad creative variations for a lifestyle collection. Designed with clear headlines, clean product imagery, and focused call-to-action placement.',
    imageUrl: '/src/assets/images/project_facebook_creative_1797316466188.jpg',
    toolsUsed: ['Canva', 'Meta Business Suite', 'Facebook Marketing'],
    deliverables: ['Feed Ad Banner', 'Multi-Device Preview', 'Primary Text & Headline Copy'],
    isSamplePlaceholder: true,
    aspectNote: 'Sample Concept · Editable Placeholder',
  },
  {
    id: 'sample-ai-generated-videos',
    title: 'Short-Form AI Promo Reel Concept',
    category: 'AI Generated Videos',
    shortDescription:
      'Storyboarded vertical promotional reel combining AI-assisted scene generation with crisp pacing and captions.',
    fullDescription:
      'Sample concept project exploring AI-assisted video workflows for short-form social reels. Covers scene prompt planning in Google Flow, storyboard sequencing, and clean promotional messaging.',
    imageUrl: '/src/assets/images/project_ai_video_reel_1797316466810.jpg',
    toolsUsed: ['Google Flow', 'Google AI Studio', 'AI Video Creation'],
    deliverables: ['9:16 Reel Storyboard', 'AI Scene Prompts', 'Caption Script'],
    isSamplePlaceholder: true,
    aspectNote: 'Sample Concept · Editable Placeholder',
  },
  {
    id: 'sample-business-branding',
    title: 'Modern Corporate Identity Mockup',
    category: 'Business Branding',
    shortDescription:
      'Clean visual identity system featuring minimalist stationery, brand colors, and structured presentation guidelines.',
    fullDescription:
      'Sample concept project presenting a cohesive brand identity direction. Demonstrates how typography, restrained blue color accents, and clean layout grids translate across business stationery and digital touchpoints.',
    imageUrl: '/src/assets/images/project_business_branding_1797316466703.jpg',
    toolsUsed: ['Canva', 'Google Business Profile'],
    deliverables: ['Business Card Concept', 'Letterhead Layout', 'Visual Direction Sheet'],
    isSamplePlaceholder: true,
    aspectNote: 'Sample Concept · Editable Placeholder',
  },
  {
    id: 'sample-website-design',
    title: 'Minimalist Service Showcase Website',
    category: 'Website Design',
    shortDescription:
      'Responsive pure-white web layout concept focused on clean typography, clear service framing, and contact conversion.',
    fullDescription:
      'Sample concept project demonstrating a modern minimalist website structure. Prioritizes generous white space, intuitive section flow, custom domain readiness, and accessible navigation across devices.',
    imageUrl: '/src/assets/images/project_website_design_1797316467068.jpg',
    toolsUsed: ['Domain Setup', 'Keyword Research', 'Google AI Studio'],
    deliverables: ['Landing Page Layout', 'Responsive Grid Concept', 'SEO Metadata Structure'],
    isSamplePlaceholder: true,
    aspectNote: 'Sample Concept · Editable Placeholder',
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
    id: 'google-flow',
    name: 'Google Flow',
    role: 'AI Video Creation',
    description: 'Generating creative video scenes and visual storytelling sequences.',
  },
  {
    id: 'google-ai-studio',
    name: 'Google AI Studio',
    role: 'Content & Strategy',
    description: 'Structured prompting for campaign copy, content ideas, and research.',
  },
  {
    id: 'meta-business-suite',
    name: 'Meta Business Suite',
    role: 'Campaign Management',
    description: 'Scheduling Facebook & Instagram posts and organizing page insights.',
  },
  {
    id: 'google-business-profile',
    name: 'Google Business Profile',
    role: 'Local Presence',
    description: 'Optimizing local business listings, updates, and customer visibility.',
  },
];

export const LEARNING_JOURNEY = {
  training: {
    program: 'Advanced Digital Marketing Training',
    institute: 'CM Classes',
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
