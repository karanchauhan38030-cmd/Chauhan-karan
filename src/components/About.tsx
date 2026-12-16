import {PERSONAL_INFO} from '../data/portfolioData';

export function About() {
  return (
    <section
      id="about"
      className="border-b border-blue-100/70 bg-gradient-to-b from-white via-[#F8FAFF] to-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#2563EB] uppercase">
              Introduction
            </p>
            <h2 className="mt-3 text-balance font-[var(--font-display)] text-2xl font-bold tracking-tight text-[#171717] sm:text-3xl">
              About Me
            </h2>

            <div className="mt-6 space-y-5 text-base leading-relaxed text-neutral-700">
              {PERSONAL_INFO.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-blue-100/90 bg-white/80 p-6 backdrop-blur-md shadow-[0_8px_30px_rgba(37,99,235,0.06)] sm:p-8">
              <h3 className="font-[var(--font-display)] text-base font-semibold text-[#171717]">
                Profile Overview
              </h3>

              <dl className="mt-5 divide-y divide-blue-100/70">
                {PERSONAL_INFO.infoCard.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between gap-4 py-3.5 first:pt-0 last:pb-0"
                  >
                    <dt className="text-sm text-neutral-500">{item.label}</dt>
                    <dd className="text-right text-sm font-medium text-[#171717]">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
