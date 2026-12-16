import {
  Cpu,
  Film,
  Globe,
  Instagram,
  LayoutGrid,
  Mail,
  MapPin,
  Megaphone,
  MessageCircle,
  MessageSquare,
  Monitor,
  Palette,
  Search,
  Share2,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import {SKILLS_DATA, TOOLS_DATA, type SkillItem, type ToolItem} from '../data/portfolioData';

const ICON_MAP: Record<SkillItem['iconName'], typeof TrendingUp> = {
  TrendingUp,
  Monitor,
  Share2,
  Palette,
  Film,
  Sparkles,
  Cpu,
  MapPin,
  Search,
  Megaphone,
  Instagram,
  MessageCircle,
  MessageSquare,
  Mail,
  LayoutGrid,
  Globe,
};

function ToolLogo({id}: {id: ToolItem['id']}) {
  switch (id) {
    case 'canva':
      return (
        <svg viewBox="0 0 36 36" className="h-9 w-9" aria-hidden="true">
          <circle cx="18" cy="18" r="18" fill="#00C4CC" fillOpacity="0.12" />
          <circle cx="18" cy="18" r="13" fill="#00C4CC" />
          <path
            d="M22.2 21.4c-.9 1.2-2.2 1.9-3.8 1.9-2.8 0-4.8-2.2-4.8-5.3 0-3.1 2-5.3 4.8-5.3 1.5 0 2.8.6 3.6 1.7l-1.5 1.1c-.5-.7-1.2-1.1-2.1-1.1-1.7 0-2.8 1.4-2.8 3.6s1.1 3.6 2.8 3.6c1 0 1.8-.4 2.3-1.2l1.5 1Z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case 'chatgpt':
      return (
        <svg viewBox="0 0 36 36" className="h-9 w-9" aria-hidden="true">
          <rect width="36" height="36" rx="10" fill="#10A37F" fillOpacity="0.12" />
          <circle cx="18" cy="18" r="7.5" stroke="#10A37F" strokeWidth="2" fill="none" />
          <path d="M18 10.5v15M11.5 14.2l13 7.6M24.5 14.2l-13 7.6" stroke="#10A37F" strokeWidth="1.6" />
        </svg>
      );
    case 'gemini':
      return (
        <svg viewBox="0 0 36 36" className="h-9 w-9" aria-hidden="true">
          <rect width="36" height="36" rx="10" fill="#2563EB" fillOpacity="0.12" />
          <path
            d="M18 8.5c.8 5 4.5 8.7 9.5 9.5-5 .8-8.7 4.5-9.5 9.5-.8-5-4.5-8.7-9.5-9.5 5-.8 8.7-4.5 9.5-9.5Z"
            fill="#2563EB"
          />
        </svg>
      );
    case 'google-flow':
      return (
        <svg viewBox="0 0 36 36" className="h-9 w-9" aria-hidden="true">
          <rect width="36" height="36" rx="10" fill="#2563EB" fillOpacity="0.1" />
          <path
            d="M11 13.5C11 12.1 12.1 11 13.5 11h9c1.4 0 2.5 1.1 2.5 2.5v9c0 1.4-1.1 2.5-2.5 2.5h-9c-1.4 0-2.5-1.1-2.5-2.5v-9Z"
            stroke="#2563EB"
            strokeWidth="2"
            fill="none"
          />
          <path d="M16 15.2 21.5 18 16 20.8v-5.6Z" fill="#2563EB" />
        </svg>
      );
    case 'google-ai-studio':
      return (
        <svg viewBox="0 0 36 36" className="h-9 w-9" aria-hidden="true">
          <rect width="36" height="36" rx="10" fill="#2563EB" fillOpacity="0.12" />
          <rect x="11" y="11" width="14" height="14" rx="4" stroke="#2563EB" strokeWidth="2" fill="none" />
          <circle cx="18" cy="18" r="2.8" fill="#2563EB" />
        </svg>
      );
    case 'lovable-ai':
      return (
        <svg viewBox="0 0 36 36" className="h-9 w-9" aria-hidden="true">
          <rect width="36" height="36" rx="10" fill="#3B82F6" fillOpacity="0.12" />
          <path
            d="M18 25.5s-6.8-4.4-6.8-9.3a4 4 0 0 1 6.8-2.8 4 4 0 0 1 6.8 2.8c0 4.9-6.8 9.3-6.8 9.3Z"
            stroke="#2563EB"
            strokeWidth="2"
            fill="none"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'meta-business-suite':
      return (
        <svg viewBox="0 0 36 36" className="h-9 w-9" aria-hidden="true">
          <rect width="36" height="36" rx="10" fill="#0668E1" fillOpacity="0.1" />
          <path
            d="M10.2 20.8c0-3.2 2-6 4.4-6 1.5 0 2.5 1 3.4 2.5.9-1.5 1.9-2.5 3.4-2.5 2.4 0 4.4 2.8 4.4 6 0 2.2-1.2 3.5-2.8 3.5-1.4 0-2.4-1-3.5-2.9l-1.5-2.5-1.5 2.5c-1.1 1.9-2.1 2.9-3.5 2.9-1.6 0-2.8-1.3-2.8-3.5Z"
            stroke="#0668E1"
            strokeWidth="2"
            fill="none"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'google-business-profile':
      return (
        <svg viewBox="0 0 36 36" className="h-9 w-9" aria-hidden="true">
          <rect width="36" height="36" rx="10" fill="#1A73E8" fillOpacity="0.1" />
          <path
            d="M11.5 15.5 13 11h10l1.5 4.5a2.3 2.3 0 0 1-4.3 1.1 2.3 2.3 0 0 1-4.4 0 2.3 2.3 0 0 1-4.3-1.1Z"
            stroke="#1A73E8"
            strokeWidth="1.8"
            fill="none"
            strokeLinejoin="round"
          />
          <path
            d="M12.5 18.2V24.5h11v-6.3"
            stroke="#1A73E8"
            strokeWidth="1.8"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export function SkillsAndTools() {
  return (
    <section
      id="skills"
      className="border-b border-blue-100/70 bg-gradient-to-b from-white via-[#F5F9FF]/60 to-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#2563EB] uppercase">
            Capabilities &amp; Stack
          </p>
          <h2 className="mt-3 text-balance font-[var(--font-display)] text-2xl font-bold tracking-tight text-[#171717] sm:text-3xl">
            Skills &amp; Tools
          </h2>
          <p className="mt-3 text-base text-neutral-600">
            Foundational digital marketing skills paired with modern AI, creative design, and campaign management platforms.
          </p>
        </div>

        <div className="mt-12">
          <h3 className="font-[var(--font-display)] text-sm font-semibold tracking-wider text-neutral-500 uppercase">
            Core Skills
          </h3>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SKILLS_DATA.map((skill) => {
              const Icon = ICON_MAP[skill.iconName];
              return (
                <div
                  key={skill.name}
                  className="group rounded-xl border border-blue-100/80 bg-white/80 p-5 backdrop-blur-md shadow-[0_4px_20px_rgba(37,99,235,0.04)] transition-all duration-150 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-[0_10px_28px_rgba(37,99,235,0.08)]"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#2563EB]/[0.08] text-[#2563EB] transition-colors duration-150 group-hover:bg-[#2563EB] group-hover:text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h4 className="mt-4 font-[var(--font-display)] text-base font-semibold text-[#171717]">
                    {skill.name}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">{skill.focus}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-16">
          <h3 className="font-[var(--font-display)] text-sm font-semibold tracking-wider text-neutral-500 uppercase">
            Platforms &amp; AI Tools
          </h3>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TOOLS_DATA.map((tool) => (
              <div
                key={tool.id}
                className="flex flex-col rounded-xl border border-blue-100/80 bg-white/80 p-5 backdrop-blur-md shadow-[0_4px_20px_rgba(37,99,235,0.04)] transition-all duration-150 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-[0_10px_28px_rgba(37,99,235,0.08)]"
              >
                <ToolLogo id={tool.id} />
                <p className="mt-4 text-xs font-medium text-[#2563EB]">{tool.role}</p>
                <h4 className="mt-1 font-[var(--font-display)] text-base font-semibold text-[#171717]">
                  {tool.name}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">{tool.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
