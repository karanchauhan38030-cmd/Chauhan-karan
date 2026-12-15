import {SERVICES_DATA} from '../data/portfolioData';

export function Services() {
  return (
    <section id="services" className="border-b border-neutral-100 bg-[#FAFAFA]/60 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#356AE6] uppercase">
            Services
          </p>
          <h2 className="mt-3 text-balance font-[var(--font-display)] text-2xl font-bold tracking-tight text-[#171717] sm:text-3xl">
            What I Can Do
          </h2>
          <p className="mt-3 text-base text-neutral-600">
            Focused creative and digital marketing support tailored for growing businesses and personal brands.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES_DATA.map((service) => (
            <article
              key={service.number}
              className="flex flex-col justify-between rounded-xl border border-neutral-200/80 bg-white p-6 transition-all duration-150 hover:border-neutral-300 hover:shadow-[0_4px_20px_rgba(0,0,0,0.03)]"
            >
              <div>
                <span className="font-[var(--font-display)] text-xs font-semibold tracking-wider text-[#356AE6] tabular-nums">
                  {service.number}
                </span>
                <h3 className="mt-3 font-[var(--font-display)] text-lg font-semibold leading-snug text-[#171717]">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-neutral-600">
                  {service.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
