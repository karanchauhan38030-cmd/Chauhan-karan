import {useState} from 'react';
import {ArrowRight, BookOpen} from 'lucide-react';
import {PERSONAL_INFO} from '../data/portfolioData';

const HERO_HIGHLIGHTS = [
  {label: 'Location', value: 'Ahmedabad, Gujarat'},
  {label: 'Training', value: 'CM Classes · 14 Modules'},
  {label: 'Core Focus', value: 'Social Media & AI Content'},
  {label: 'Status', value: 'Fresher · Open to Opportunities'},
];

export function Hero() {
  const [bgError, setBgError] = useState(false);

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-blue-100/80 bg-gradient-to-br from-white via-[#F5F9FF] to-[#EBF2FF]"
    >
      {!bgError && (
        <img
          src={PERSONAL_INFO.heroBgUrl}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          onError={() => setBgError(true)}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right opacity-90"
        />
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-white/35"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="max-w-4xl">
          <p className="font-[var(--font-display)] text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
            <span className="text-[#171717]">Hello, I&apos;m </span>
            <span className="text-[#2563EB]">Chauhan Karan</span>
          </p>

          <h1 className="mt-5 max-w-3xl text-balance font-[var(--font-display)] text-3xl font-bold tracking-tight text-[#171717] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.12]">
            {PERSONAL_INFO.heroHeadline}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-neutral-700 sm:text-lg">
            {PERSONAL_INFO.heroDescription}
          </p>

          <p className="mt-5 text-sm font-medium text-neutral-600">
            {PERSONAL_INFO.heroRoles.join(' · ')}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#topics"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-medium text-white shadow-[0_8px_20px_rgba(37,99,235,0.22)] transition-all duration-150 hover:bg-[#1D4ED8] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              Explore 14 Course Topics
            </a>

            <a
              href="#projects"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-blue-200/90 bg-white/80 px-6 py-3 text-sm font-medium text-[#171717] backdrop-blur-md transition-all duration-150 hover:border-blue-300 hover:bg-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
            >
              View Practical Projects
              <ArrowRight className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HERO_HIGHLIGHTS.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-blue-100/90 bg-white/75 p-4 backdrop-blur-md shadow-[0_6px_24px_rgba(37,99,235,0.05)]"
            >
              <p className="text-xs font-medium text-neutral-500">{item.label}</p>
              <p className="mt-1 font-[var(--font-display)] text-sm font-semibold text-[#171717]">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
