import {ArrowUpRight} from 'lucide-react';
import {REAL_PROJECTS} from '../data/portfolioData';

export function Projects() {
  return (
    <section id="projects" className="border-b border-slate-200/70 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#2563EB] uppercase">
            Projects
          </p>
          <h2 className="mt-3 text-balance font-[var(--font-display)] text-2xl font-bold tracking-tight text-[#20242B] sm:text-3xl">
            Projects
          </h2>
        </div>

        {REAL_PROJECTS.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {REAL_PROJECTS.map((project) => (
              <article
                key={project.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-6 transition-all duration-150 hover:-translate-y-0.5 hover:border-[#2563EB]/30 hover:shadow-[0_10px_28px_rgba(37,99,235,0.06)]"
              >
                <div>
                  <p className="text-xs font-medium text-[#2563EB]">{project.category}</p>
                  <h3 className="mt-2 font-[var(--font-display)] text-lg font-semibold text-[#20242B]">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-neutral-600">
                    {project.description}
                  </p>
                </div>

                {project.link && (
                  <div className="mt-6">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold text-[#2563EB] hover:underline"
                    >
                      View Project
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-6 sm:p-8">
            <p className="max-w-2xl text-sm leading-relaxed text-[#20242B]/80">
              No placeholder or demo projects are displayed here. Verified client and real-world projects will be added directly in{' '}
              <span className="font-medium text-[#20242B]">src/data/portfolioData.ts</span> as completed.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
