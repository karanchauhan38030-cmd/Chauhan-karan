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
import {SKILLS_DATA, type SkillItem} from '../data/portfolioData';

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

export function Skills() {
  return (
    <section id="skills" className="border-b border-neutral-100 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#356AE6] uppercase">
            Capabilities
          </p>
          <h2 className="mt-3 text-balance font-[var(--font-display)] text-2xl font-bold tracking-tight text-[#171717] sm:text-3xl">
            My Skills
          </h2>
          <p className="mt-3 text-base text-neutral-600">
            Practical foundational skills across social media channels, creative design, AI content workflows, and digital setup.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SKILLS_DATA.map((skill) => {
            const Icon = ICON_MAP[skill.iconName];
            return (
              <div
                key={skill.name}
                className="group rounded-xl border border-neutral-200/80 bg-white p-5 transition-all duration-150 hover:border-neutral-300 hover:shadow-[0_4px_20px_rgba(0,0,0,0.03)]"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#356AE6]/[0.07] text-[#356AE6] transition-colors duration-150 group-hover:bg-[#356AE6] group-hover:text-white">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-[var(--font-display)] text-base font-semibold text-[#171717]">
                  {skill.name}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-neutral-500">{skill.focus}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
