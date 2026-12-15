import {ArrowRight} from 'lucide-react';
import {PERSONAL_INFO} from '../data/portfolioData';

export function Hero() {
  return (
    <section id="home" className="border-b border-neutral-100 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="max-w-4xl">
          <p className="font-[var(--font-display)] text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
            <span className="text-[#171717]">Hello, I&apos;m </span>
            <span className="text-[#356AE6]">Chauhan Karan</span>
          </p>

          <h1 className="mt-5 max-w-3xl text-balance font-[var(--font-display)] text-3xl font-bold tracking-tight text-[#171717] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.12]">
            {PERSONAL_INFO.heroHeadline}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-neutral-600 sm:text-lg">
            {PERSONAL_INFO.heroDescription}
          </p>

          <p className="mt-5 text-sm font-medium text-neutral-500">
            {PERSONAL_INFO.heroRoles.join(' | ')}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#356AE6] px-6 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#2957C7] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#356AE6]"
            >
              Explore My Work
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-neutral-200 bg-white px-6 py-3 text-sm font-medium text-[#171717] transition-colors duration-150 hover:border-neutral-300 hover:bg-neutral-50 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#356AE6]"
            >
              Contact Me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
