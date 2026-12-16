export interface CourseTopic {
  id: string;
  number: string;
  title: string;
  category: 'Strategy & Foundations' | 'Web & Local Presence' | 'AI Tools & Video' | 'Campaigns & Outreach' | 'Design & Content';
  introduction: string;
  definition: string;
  detailedExplanation: string;
  importantFeatures: string[];
  toolsUsed: string[];
  practicalExamples: string[];
  galleryPlaceholder: {
    label: string;
    title: string;
    description: string;
    previewStyle: 'funnel' | 'web' | 'ai' | 'campaign' | 'design' | 'content';
  };
  keyLearnings: string[];
}

/**
 * Editable 14 Digital Marketing Course Topics
 * Every topic includes Introduction, Definition, Detailed Explanation,
 * Important Features, Tools Used, Practical Examples, Gallery Placeholder, and Key Learnings.
 */
export const COURSE_TOPICS_DATA: CourseTopic[] = [
  {
    id: 'foundation-of-digital-marketing',
    number: '01',
    title: 'Foundation of Digital Marketing',
    category: 'Strategy & Foundations',
    introduction:
      'Understanding how modern brands connect with audiences online across search, social platforms, messaging apps, and websites.',
    definition:
      'Digital marketing is the practice of promoting products, services, or brands through internet-connected channels and digital devices to reach measurable audiences.',
    detailedExplanation:
      'Unlike traditional print or broadcast advertising, digital marketing enables two-way communication, precise audience targeting, and real-time performance tracking. It connects organic channels (search visibility, social posts, helpful content) with paid campaigns and direct messaging to guide people from first discovery to inquiry or purchase.',
    importantFeatures: [
      'Measurable campaign reach, clicks, and audience engagement',
      'Targeted delivery by location, interests, and customer intent',
      'Multi-channel integration across web, social, search, and messaging',
      'Cost-effective testing and iterative creative improvement',
    ],
    toolsUsed: ['Google Search', 'Meta Business Suite', 'Canva', 'Google Analytics Concepts'],
    practicalExamples: [
      'Mapping a simple 3-stage Awareness → Interest → Inquiry funnel for a local Ahmedabad retail shop.',
      'Comparing organic Instagram Reels reach against paid local awareness posts.',
    ],
    galleryPlaceholder: {
      label: 'Module 01 · Visual Placeholder',
      title: 'Digital Funnel & Channel Map',
      description: 'Editable placeholder illustrating how Discovery, Engagement, and Direct Inquiry channels work together.',
      previewStyle: 'funnel',
    },
    keyLearnings: [
      'Every campaign needs one clear goal—awareness, traffic, or lead inquiry.',
      'Consistent messaging across platforms builds faster trust than isolated posts.',
      'Tracking basic metrics helps decide what content to repeat or refine.',
    ],
  },
  {
    id: 'business-and-startup',
    number: '02',
    title: 'Business & Startup',
    category: 'Strategy & Foundations',
    introduction:
      'Exploring how new businesses position their offer, define ideal customers, and build an initial digital presence from day one.',
    definition:
      'Business and startup digital planning aligns a company’s value proposition, target audience, and revenue model with practical online marketing channels.',
    detailedExplanation:
      'Before running ads or designing posts, a startup must clarify who it serves, what problem it solves, and why customers should choose it. Studying commerce fundamentals alongside digital strategy helps bridge pricing, customer trust, local visibility, and simple lead capture.',
    importantFeatures: [
      'Clear ideal customer profile (ICP) and problem-solution fit',
      'Brand positioning and concise value proposition messaging',
      'Low-budget digital launch checklist (Profile, WhatsApp, Landing Page)',
      'Customer feedback loops for early product or service refinement',
    ],
    toolsUsed: ['ChatGPT', 'Gemini', 'Canva', 'Google Business Profile'],
    practicalExamples: [
      'Creating a digital launch checklist for a fictional local service startup in Gujarat.',
      'Drafting a one-sentence brand positioning statement and customer persona sheet.',
    ],
    galleryPlaceholder: {
      label: 'Module 02 · Visual Placeholder',
      title: 'Startup Launch Canvas Preview',
      description: 'Editable placeholder summarizing audience, offer clarity, and initial digital touchpoints.',
      previewStyle: 'funnel',
    },
    keyLearnings: [
      'Marketing amplifies clarity—unclear offers struggle even with great visuals.',
      'Startups benefit most from focused local visibility and fast WhatsApp/web inquiry paths.',
      'Commerce fundamentals help evaluate margins alongside customer acquisition.',
    ],
  },
  {
    id: 'website-ecommerce-marketplace',
    number: '03',
    title: 'Website / E-commerce / Marketplace',
    category: 'Web & Local Presence',
    introduction:
      'Learning the differences between owned business websites, online e-commerce stores, and third-party marketplaces.',
    definition:
      'A website serves as a brand’s owned digital home, an e-commerce store enables direct online checkout, and a marketplace connects multiple sellers with ready-to-buy shoppers.',
    detailedExplanation:
      'Businesses choose between building an owned website (full brand control, custom domain, direct leads), launching an e-commerce storefront (product catalog, cart, payment gateway), or listing on established marketplaces (built-in traffic with platform commissions). Understanding domain setup, hosting basics, and product page structure helps marketers send traffic to the right destination.',
    importantFeatures: [
      'Custom domain setup and clean URL structure',
      'Mobile-responsive product and service landing pages',
      'Clear navigation, product descriptions, and trust signals',
      'Direct lead forms vs. online cart checkout vs. marketplace listings',
    ],
    toolsUsed: ['Domain Setup Tools', 'UI/UX Wireframes', 'Lovable AI', 'Google AI Studio'],
    practicalExamples: [
      'Structuring a 5-section service business landing page with hero, services, gallery, and WhatsApp CTA.',
      'Outlining product title, pricing, and image checklist for a sample online store listing.',
    ],
    galleryPlaceholder: {
      label: 'Module 03 · Visual Placeholder',
      title: 'Website & Storefront Layout Concept',
      description: 'Editable placeholder showcasing clean hero framing, product grid, and checkout/inquiry flow.',
      previewStyle: 'web',
    },
    keyLearnings: [
      'An owned website protects long-term brand identity while marketplaces offer faster discovery.',
      'Fast page loading and mobile readability directly impact visitor inquiries.',
      'Every product or service page needs a clear next step for the visitor.',
    ],
  },
  {
    id: 'google-business-page',
    number: '04',
    title: 'Google Business Page',
    category: 'Web & Local Presence',
    introduction:
      'Setting up and optimizing a local business presence so nearby customers can find accurate details on Google Search and Maps.',
    definition:
      'Google Business Profile is a free listing tool from Google that lets businesses manage how their address, hours, photos, updates, and reviews appear in local search results.',
    detailedExplanation:
      'For local shops, clinics, coaching institutes, and service providers, Google Business Profile is often the very first impression customers see. Keeping categories accurate, uploading crisp photos, posting regular updates, and responding professionally to reviews builds local trust and drives direct calls and map direction clicks.',
    importantFeatures: [
      'Accurate business name, primary category, address, and opening hours',
      'Direct call, website, and Google Maps direction actions',
      'Photo gallery updates, service listings, and local posts',
      'Customer review visibility and professional owner responses',
    ],
    toolsUsed: ['Google Business Profile', 'Canva', 'Keyword Research'],
    practicalExamples: [
      'Preparing a complete optimization checklist for a local café or training institute profile.',
      'Designing clean 4:3 showcase photos and writing keyword-friendly business descriptions.',
    ],
    galleryPlaceholder: {
      label: 'Module 04 · Visual Placeholder',
      title: 'Local Business Listing Mockup',
      description: 'Editable placeholder showing business hours, local keywords, photo slots, and call/map buttons.',
      previewStyle: 'web',
    },
    keyLearnings: [
      'Complete, accurate profile information improves local search relevance.',
      'Fresh photos and regular updates signal an active, trustworthy business.',
      'Thoughtful responses to customer reviews reinforce credibility.',
    ],
  },
  {
    id: 'chatgpt',
    number: '05',
    title: 'ChatGPT',
    category: 'AI Tools & Video',
    introduction:
      'Using conversational AI as a structured brainstorming and copywriting assistant for everyday marketing tasks.',
    definition:
      'ChatGPT is a conversational AI model capable of drafting text, brainstorming campaign angles, summarizing information, and structuring marketing workflows from natural-language prompts.',
    detailedExplanation:
      'In digital marketing, the quality of AI output depends on the clarity of the prompt—specifying the target audience, brand tone, platform format, and call to action. Rather than copying generic text, marketers use ChatGPT to generate headline variations, reel scripts, email outlines, and content calendars, then refine every line with human judgment.',
    importantFeatures: [
      'Role-based prompting for social captions, ad hooks, and email drafts',
      'Content calendar ideation and weekly topic clustering',
      'Tone adaptation (professional, friendly, concise, persuasive)',
      'Fast summarization of product features into customer benefits',
    ],
    toolsUsed: ['ChatGPT', 'Google Docs / Notes', 'Canva'],
    practicalExamples: [
      'Writing a structured prompt to generate 10 Instagram caption hooks for a skincare brand.',
      'Drafting a 3-step welcome email sequence and editing it for natural human readability.',
    ],
    galleryPlaceholder: {
      label: 'Module 05 · Visual Placeholder',
      title: 'Prompt-to-Campaign Copy Workflow',
      description: 'Editable placeholder showing structured prompt inputs turning into social captions and ad headlines.',
      previewStyle: 'ai',
    },
    keyLearnings: [
      'Specific context (audience + goal + tone) produces dramatically better AI drafts.',
      'AI accelerates first drafts, while human editing ensures accuracy and authenticity.',
      'Reusable prompt templates save hours across weekly social media planning.',
    ],
  },
  {
    id: 'gemini',
    number: '06',
    title: 'Gemini',
    category: 'AI Tools & Video',
    introduction:
      'Leveraging Google’s multimodal AI assistant for marketing research, keyword planning, and content structuring.',
    definition:
      'Gemini is Google’s AI assistant designed to assist with research synthesis, creative ideation, writing, and multimodal understanding across text and visual concepts.',
    detailedExplanation:
      'Marketers use Gemini to explore customer questions, organize topic clusters, outline blog or YouTube scripts, and compare messaging angles. Its ability to work smoothly alongside Google-centric workflows makes it especially helpful for keyword exploration, content briefs, and structured campaign planning.',
    importantFeatures: [
      'Fast topic research and audience question discovery',
      'Structured tables for content calendars and keyword themes',
      'Script outlining for YouTube explainers and short videos',
      'Iterative refinement of headlines and landing page copy',
    ],
    toolsUsed: ['Gemini', 'Keyword Research', 'Google AI Studio'],
    practicalExamples: [
      'Generating a structured 4-week content calendar table for a digital service brand.',
      'Brainstorming long-tail search questions for local Gujarat business categories.',
    ],
    galleryPlaceholder: {
      label: 'Module 06 · Visual Placeholder',
      title: 'AI Research & Content Matrix',
      description: 'Editable placeholder displaying topic clusters, search intents, and content outline cards.',
      previewStyle: 'ai',
    },
    keyLearnings: [
      'Combining keyword thinking with AI brainstorming reveals practical content gaps.',
      'Structured prompts (tables, bullet points, constraints) keep outputs actionable.',
      'Fact-checking and tailoring to local context remain essential.',
    ],
  },
  {
    id: 'google-flow',
    number: '07',
    title: 'Google Flow',
    category: 'AI Tools & Video',
    introduction:
      'Creating engaging short-form AI video scenes and visual storytelling sequences for modern social feeds.',
    definition:
      'Google Flow is an AI-powered creative video tool used to generate, direct, and sequence visual clips from descriptive scene prompts.',
    detailedExplanation:
      'Short-form video dominates social attention across Instagram Reels, YouTube Shorts, and Facebook feeds. With Google Flow, creators learn how to write cinematic scene descriptions—specifying lighting, camera motion, subject action, and mood—to turn marketing concepts into polished visual clips ready for social storytelling.',
    importantFeatures: [
      'Text-to-video scene generation with descriptive visual prompting',
      'Camera movement, lighting, and atmosphere control',
      'Consistent storytelling flow across multi-scene short reels',
      'Rapid concept visualization without full studio shoots',
    ],
    toolsUsed: ['Google Flow', 'Canva', 'ChatGPT / Gemini (Scripts)'],
    practicalExamples: [
      'Writing 3 sequential scene prompts for a 15-second vertical product showcase reel.',
      'Pairing AI-generated visual scenes with crisp promotional headlines and captions.',
    ],
    galleryPlaceholder: {
      label: 'Module 07 · Visual Placeholder',
      title: 'AI Video Storyboard & Scene Flow',
      description: 'Editable placeholder showing a 3-scene vertical reel storyboard and prompt direction.',
      previewStyle: 'ai',
    },
    keyLearnings: [
      'Strong video prompts describe subject, environment, lighting, and camera motion clearly.',
      'Hook viewers in the first 2 seconds with clear visual contrast.',
      'Storyboarding before generating scenes keeps short videos focused and coherent.',
    ],
  },
  {
    id: 'facebook-campaign',
    number: '08',
    title: 'Facebook Campaign',
    category: 'Campaigns & Outreach',
    introduction:
      'Structuring paid social campaigns, targeting audiences, and designing clean creatives inside Meta’s ecosystem.',
    definition:
      'A Facebook Campaign is a structured paid advertising setup inside Meta Business Suite / Ads Manager organized around Campaign Objective, Ad Set targeting, and Ad Creatives.',
    detailedExplanation:
      'Understanding the 3-level Meta campaign hierarchy (Campaign → Ad Set → Ad) helps marketers match business goals with the right objective—such as Awareness, Traffic, Engagement, or Leads. Success depends on clean creative visuals, readable primary text, accurate local or interest targeting, and responsible budget pacing.',
    importantFeatures: [
      '3-level structure: Campaign Objective, Ad Set (Audience/Budget), and Ad Creative',
      'Location, age, gender, and interest-based audience targeting',
      'Feed, Story, and Reel placement formatting',
      'Clear headline, primary text, and Call-To-Action (CTA) pairing',
    ],
    toolsUsed: ['Meta Business Suite', 'Canva', 'Facebook Marketing'],
    practicalExamples: [
      'Planning a mock local awareness ad set targeting Ahmedabad with 1:1 and 4:5 creatives.',
      'Writing two primary text variations (short hook vs. benefit list) for A/B creative testing.',
    ],
    galleryPlaceholder: {
      label: 'Module 08 · Visual Placeholder',
      title: 'Meta Ad Creative & Hierarchy Preview',
      description: 'Editable placeholder illustrating Campaign → Ad Set → Ad layout and CTA placement.',
      previewStyle: 'campaign',
    },
    keyLearnings: [
      'Choosing the right campaign objective matters before adjusting any targeting filter.',
      'Clean visual hierarchy in the ad image stops scrolling faster than dense text.',
      'Testing 2–3 creative variations reveals which message resonates best.',
    ],
  },
  {
    id: 'sms-marketing',
    number: '09',
    title: 'SMS Marketing',
    category: 'Campaigns & Outreach',
    introduction:
      'Delivering concise, high-readability promotional alerts and customer reminders directly to mobile inboxes.',
    definition:
      'SMS marketing is a permission-based direct messaging channel that sends short text updates, offers, appointment reminders, or links to opted-in subscribers.',
    detailedExplanation:
      'Because SMS messages have a strict character limit and appear directly on lock screens, clarity and relevance are critical. Effective SMS campaigns respect customer consent, identify the sender clearly, highlight one clear offer or reminder, and include a concise call to action or short link.',
    importantFeatures: [
      'High open visibility for time-sensitive offers and reminders',
      'Strict 160-character discipline requiring sharp copywriting',
      'Permission-based opt-in lists and clear opt-out etiquette',
      'Short links and clear action prompts (Call, Visit, Claim)',
    ],
    toolsUsed: ['SMS Campaign Templates', 'Link Shorteners', 'ChatGPT'],
    practicalExamples: [
      'Writing a 145-character seasonal sale alert with sender name and store link.',
      'Drafting an appointment/webinar confirmation and 1-hour reminder SMS.',
    ],
    galleryPlaceholder: {
      label: 'Module 09 · Visual Placeholder',
      title: 'Mobile SMS Template Preview',
      description: 'Editable placeholder displaying concise promotional and reminder SMS copy formats.',
      previewStyle: 'campaign',
    },
    keyLearnings: [
      'Every word counts in SMS—lead with value in the first 5 words.',
      'Sending only relevant, opted-in messages protects brand goodwill.',
      'Timing messages during polite daytime hours improves response rates.',
    ],
  },
  {
    id: 'whatsapp-app-marketing',
    number: '10',
    title: 'WhatsApp App Marketing',
    category: 'Campaigns & Outreach',
    introduction:
      'Using WhatsApp Business tools for direct customer conversations, catalog sharing, and structured inquiry handling.',
    definition:
      'WhatsApp marketing uses WhatsApp Business profiles, product catalogs, quick replies, and broadcast lists to communicate personally with leads and existing customers.',
    detailedExplanation:
      'In India and especially among local businesses in Gujarat, WhatsApp is often the fastest bridge from an ad or portfolio click to a real conversation. Setting up a verified-looking Business Profile with greeting messages, away messages, labels, and a clean product/service catalog turns casual inquiries into organized follow-ups.',
    importantFeatures: [
      'Business Profile with hours, location, and website link',
      'Quick Replies, Greeting Messages, and Away auto-responses',
      'In-app Product / Service Catalog sharing',
      'Broadcast lists and chat labels for lead organization',
    ],
    toolsUsed: ['WhatsApp Business', 'Canva (Catalog Graphics)', 'Direct Click-to-Chat Links'],
    practicalExamples: [
      'Creating a click-to-chat WhatsApp link (`wa.me`) with a pre-filled inquiry message.',
      'Structuring a 3-item service catalog and friendly greeting auto-reply template.',
    ],
    galleryPlaceholder: {
      label: 'Module 10 · Visual Placeholder',
      title: 'WhatsApp Business Flow Mockup',
      description: 'Editable placeholder showing Greeting Message, Catalog Card, and Quick Reply structure.',
      previewStyle: 'campaign',
    },
    keyLearnings: [
      'Fast, polite replies make WhatsApp one of the highest-trust inquiry channels.',
      'Labels (New Lead, Follow-Up, Completed) prevent inquiries from slipping away.',
      'Concise visual flyers paired with short text outperform long wall-of-text broadcasts.',
    ],
  },
  {
    id: 'canva-designing',
    number: '11',
    title: 'Canva Designing',
    category: 'Design & Content',
    introduction:
      'Designing clean, brand-consistent social posts, carousels, posters, and presentations using structured layout principles.',
    definition:
      'Canva is an accessible online graphic design platform used to create social media graphics, marketing flyers, carousels, presentations, and brand templates.',
    detailedExplanation:
      'Great Canva design is not about adding more decorations—it is about alignment, white space, typography pairing, and consistent brand colors. Learning grid margins, visual hierarchy (headline → subtext → CTA), and reusable brand kits enables fast creation of agency-quality creatives for Instagram, Facebook, and print.',
    importantFeatures: [
      'Brand Kit setup (consistent fonts, primary/accent colors, logo placement)',
      'Platform-accurate sizing (1080×1080, 1080×1350, 1080×1920 Reels/Stories)',
      'Clean alignment, contrast, and breathable white space',
      'Multi-slide Instagram carousel and presentation workflows',
    ],
    toolsUsed: ['Canva', 'Color Palette & Typography Guides'],
    practicalExamples: [
      'Designing a 5-slide educational Instagram carousel using a 2-font + 1-accent-color system.',
      'Building reusable promotional post templates for consistent weekly branding.',
    ],
    galleryPlaceholder: {
      label: 'Module 11 · Visual Placeholder',
      title: 'Canva Carousel & Brand Kit Preview',
      description: 'Editable placeholder displaying clean alignment grids, font hierarchy, and social sizes.',
      previewStyle: 'design',
    },
    keyLearnings: [
      'Limit designs to 2 fonts and 1–2 focal colors for an instant premium look.',
      'Generous margins make social posts easier to read on small mobile screens.',
      'Reusable templates keep brand feeds visually cohesive.',
    ],
  },
  {
    id: 'ui-ux-web-plan-process',
    number: '12',
    title: 'UI/UX & Web Plan Process',
    category: 'Design & Content',
    introduction:
      'Planning user-friendly website layouts from initial goal definition and wireframe structure to visual polish.',
    definition:
      'UI/UX and web planning is the step-by-step process of organizing information architecture (UX) and visual interface design (UI) so visitors achieve their goal effortlessly.',
    detailedExplanation:
      'Before building any website or landing page, planning the user journey prevents clutter and confusion. A structured web plan starts with defining the primary user goal, sketching section order (Hero → Value/About → Proof/Work → Contact), designing clear visual hierarchy, and testing responsiveness across mobile, tablet, and desktop screens.',
    importantFeatures: [
      'Information architecture and logical section-by-section page flow',
      'Clear visual hierarchy, readable line lengths, and accessible contrast',
      'Consistent spacing, responsive grid breakpoints, and touch targets',
      'Conversion-focused navigation and distraction-free contact paths',
    ],
    toolsUsed: ['Wireframing Sketches', 'Canva', 'Google AI Studio', 'Lovable AI'],
    practicalExamples: [
      'Mapping an 8-section personal portfolio sitemap before writing code.',
      'Checking mobile navigation readability and CTA button clarity across screen widths.',
    ],
    galleryPlaceholder: {
      label: 'Module 12 · Visual Placeholder',
      title: 'Website Wireframe & User Flow',
      description: 'Editable placeholder showing desktop and mobile layout grid planning.',
      previewStyle: 'web',
    },
    keyLearnings: [
      'Good UX removes friction—users should always know where they are and what to click next.',
      'Planning structure on paper or wireframes saves time during build.',
      'Clean spacing and typography are the foundation of modern web UI.',
    ],
  },
  {
    id: 'google-ai-studio-lovable-ai',
    number: '13',
    title: 'Google AI Studio / Lovable AI',
    category: 'AI Tools & Video',
    introduction:
      'Using modern AI builder platforms to turn structured product ideas and design briefs into live web prototypes.',
    definition:
      'Google AI Studio and Lovable AI are AI-powered development and prototyping environments that convert natural-language specifications into functional web interfaces and workflows.',
    detailedExplanation:
      'Modern digital marketers gain a major advantage when they can prototype landing pages, interactive portfolios, and campaign microsites directly. By writing clear requirements—covering design style, section order, responsive behavior, and content structure—marketers can rapidly iterate on live previews and connect custom domains.',
    importantFeatures: [
      'Prompt-to-prototype web application and portfolio creation',
      'Iterative visual and layout refinement through clear design specs',
      'Rapid testing of landing page structure before full campaigns',
      'Deployment readiness and custom domain integration workflows',
    ],
    toolsUsed: ['Google AI Studio', 'Lovable AI', 'GitHub / Vercel Deployment Concepts'],
    practicalExamples: [
      'Drafting a structured portfolio design specification and iterating on hero & topic layouts.',
      'Prototyping a clean campaign landing page with a validated inquiry form.',
    ],
    galleryPlaceholder: {
      label: 'Module 13 · Visual Placeholder',
      title: 'AI Web Builder Workflow Preview',
      description: 'Editable placeholder illustrating prompt specification → live responsive web preview.',
      previewStyle: 'ai',
    },
    keyLearnings: [
      'Clear, organized specifications lead to clean, maintainable web interfaces.',
      'Marketers who understand web prototyping collaborate faster with designers and developers.',
      'Always verify mobile responsiveness, contrast, and working links before sharing.',
    ],
  },
  {
    id: 'content-youtube-affiliate-marketing',
    number: '14',
    title: 'Content / YouTube / Affiliate Marketing',
    category: 'Design & Content',
    introduction:
      'Building long-term organic trust through helpful content, video storytelling on YouTube, and ethical affiliate recommendations.',
    definition:
      'Content and YouTube marketing attract audiences with valuable educational or entertaining media, while affiliate marketing earns commissions by recommending relevant products through tracked links.',
    detailedExplanation:
      'Content marketing focuses on answering real audience questions consistently through videos, guides, and tutorials. On YouTube, searchable titles, compelling thumbnails, clear audio/visual pacing, and structured descriptions help videos grow organically over time. Affiliate marketing integrates naturally into honest reviews, tutorials, and resource lists where recommendations genuinely solve a viewer’s need.',
    importantFeatures: [
      'Value-first storytelling (Hook → Value/Tutorial → Call to Action)',
      'YouTube title, keyword tag, and high-contrast thumbnail planning',
      'Long-form YouTube videos paired with Shorts for channel discovery',
      'Transparent affiliate link placement in tutorials and comparisons',
    ],
    toolsUsed: ['YouTube Studio Concepts', 'Canva (Thumbnails)', 'Keyword Research', 'ChatGPT / Gemini'],
    practicalExamples: [
      'Outlining a 5-minute beginner tutorial video with title, thumbnail concept, and description.',
      'Designing a clean 16:9 YouTube thumbnail with 3-word bold focal text.',
    ],
    galleryPlaceholder: {
      label: 'Module 14 · Visual Placeholder',
      title: 'YouTube Thumbnail & Content Plan',
      description: 'Editable placeholder showcasing a high-clarity thumbnail layout and video outline.',
      previewStyle: 'content',
    },
    keyLearnings: [
      'Thumbnails and titles earn the click; clear structure earns watch time.',
      'Consistent helpful content compounds organic reach far beyond single posts.',
      'Trust is everything in affiliate marketing—only recommend relevant tools and products.',
    ],
  },
];
