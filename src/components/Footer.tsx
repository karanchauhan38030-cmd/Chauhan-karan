import {PERSONAL_INFO} from '../data/portfolioData';

const FOOTER_LINKS = [
  {label: 'Home', href: '#home'},
  {label: 'About', href: '#about'},
  {label: 'Skills & Tools', href: '#skills'},
  {label: 'Topics', href: '#topics'},
  {label: 'Projects', href: '#projects'},
  {label: 'Gallery', href: '#gallery'},
  {label: 'Contact', href: '#contact'},
];

export function Footer() {
  return (
    <footer className="border-t border-blue-100/80 bg-white py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-[var(--font-display)] text-base font-bold tracking-tight text-[#171717]">
              {PERSONAL_INFO.brandName}
            </p>
            <p className="mt-1 text-sm text-neutral-500">
              {PERSONAL_INFO.subtitle} · {PERSONAL_INFO.contact.location}
            </p>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-neutral-600 transition-colors hover:text-[#2563EB]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-8 border-t border-blue-50 pt-6">
          <p className="text-xs text-neutral-500">
            Copyright © 2026 Chauhan Karan. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
