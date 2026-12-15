import {TOOLS_DATA, type ToolItem} from '../data/portfolioData';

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
    case 'google-flow':
      return (
        <svg viewBox="0 0 36 36" className="h-9 w-9" aria-hidden="true">
          <rect width="36" height="36" rx="10" fill="#356AE6" fillOpacity="0.1" />
          <path
            d="M11 13.5C11 12.1 12.1 11 13.5 11h9c1.4 0 2.5 1.1 2.5 2.5v9c0 1.4-1.1 2.5-2.5 2.5h-9c-1.4 0-2.5-1.1-2.5-2.5v-9Z"
            stroke="#356AE6"
            strokeWidth="2"
            fill="none"
          />
          <path d="M16 15.2 21.5 18 16 20.8v-5.6Z" fill="#356AE6" />
        </svg>
      );
    case 'google-ai-studio':
      return (
        <svg viewBox="0 0 36 36" className="h-9 w-9" aria-hidden="true">
          <rect width="36" height="36" rx="10" fill="#356AE6" fillOpacity="0.1" />
          <path
            d="M18 9.5c.6 4.4 4.1 7.9 8.5 8.5-4.4.6-7.9 4.1-8.5 8.5-.6-4.4-4.1-7.9-8.5-8.5 4.4-.6 7.9-4.1 8.5-8.5Z"
            fill="#356AE6"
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

export function Tools() {
  return (
    <section id="tools" className="border-b border-neutral-100 bg-[#FAFAFA]/60 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#356AE6] uppercase">
            Stack & Workflow
          </p>
          <h2 className="mt-3 text-balance font-[var(--font-display)] text-2xl font-bold tracking-tight text-[#171717] sm:text-3xl">
            Tools &amp; Technologies
          </h2>
          <p className="mt-3 text-base text-neutral-600">
            Core platforms I use to design creatives, produce AI videos, schedule campaigns, and improve online visibility.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {TOOLS_DATA.map((tool) => (
            <div
              key={tool.id}
              className="flex flex-col rounded-xl border border-neutral-200/80 bg-white p-5 transition-all duration-150 hover:border-neutral-300 hover:shadow-[0_4px_20px_rgba(0,0,0,0.03)]"
            >
              <ToolLogo id={tool.id} />
              <p className="mt-4 text-xs font-medium text-neutral-500">{tool.role}</p>
              <h3 className="mt-1 font-[var(--font-display)] text-base font-semibold text-[#171717]">
                {tool.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">{tool.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
