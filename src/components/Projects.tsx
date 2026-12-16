import {useEffect, useMemo, useState} from 'react';
import {ArrowUpRight, Image as ImageIcon, Layers, X} from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  PROJECTS_DATA,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';

function SocialGridMockupPreview() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#F5F9FF] to-[#EBF2FF] p-5 sm:p-6">
      <div className="grid w-full max-w-md grid-cols-3 gap-3">
        <div className="col-span-2 flex flex-col justify-between rounded-xl border border-blue-100 bg-white/90 p-4 shadow-[0_2px_12px_rgba(37,99,235,0.05)]">
          <span className="text-[10px] font-semibold tracking-wider text-[#2563EB] uppercase">
            Launch Series
          </span>
          <div className="mt-4">
            <p className="font-[var(--font-display)] text-sm font-bold leading-snug text-[#171717]">
              Clean Visual Storytelling for Modern Brands
            </p>
            <p className="mt-1 text-[11px] text-neutral-500">Campaign Kit 01</p>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center rounded-xl bg-[#2563EB] p-3 text-center text-white">
          <span className="font-[var(--font-display)] text-lg font-bold leading-none">04</span>
          <span className="mt-1 text-[10px] text-white/85">Slide Format</span>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-blue-100 bg-white/90 p-3">
          <div className="h-6 w-6 rounded-md bg-[#2563EB]/10" />
          <p className="mt-4 text-[11px] font-medium text-[#171717]">Brand Grid</p>
        </div>

        <div className="col-span-2 flex items-center justify-between rounded-xl border border-blue-100 bg-white/90 px-4 py-3">
          <div>
            <p className="text-xs font-semibold text-[#171717]">Consistent Color &amp; Type</p>
            <p className="text-[11px] text-neutral-500">Square · Carousel · Story</p>
          </div>
          <Layers className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}

function ProjectPreviewMedia({project}: {project: ProjectItem}) {
  const [imgError, setImgError] = useState(false);

  if (project.customPreviewType === 'social-grid') {
    return <SocialGridMockupPreview />;
  }

  if (!project.imageUrl || imgError) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#F8FAFF] p-6 text-center">
        <ImageIcon className="h-7 w-7 text-neutral-400" aria-hidden="true" />
        <p className="text-sm font-medium text-neutral-700">{project.title}</p>
        <p className="text-xs text-neutral-500">{project.category}</p>
      </div>
    );
  }

  return (
    <img
      src={project.imageUrl}
      alt={`${project.title} — ${project.category} sample preview`}
      referrerPolicy="no-referrer"
      onError={() => setImgError(true)}
      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
    />
  );
}

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS_DATA;
    return PROJECTS_DATA.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    if (selectedProject) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="border-b border-blue-100/70 bg-gradient-to-b from-white via-[#F7FAFF] to-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#2563EB] uppercase">
            Hands-On Exercises
          </p>
          <h2 className="mt-3 text-balance font-[var(--font-display)] text-2xl font-bold tracking-tight text-[#171717] sm:text-3xl">
            Practical Projects
          </h2>
          <p className="mt-3 text-base text-neutral-600">
            Editable sample practice projects demonstrating social media layouts, ad creatives, AI video workflows, branding, and website design.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter practical projects by category"
          className="mt-8 flex flex-wrap items-center gap-2"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-medium transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                  isActive
                    ? 'bg-[#2563EB] text-white shadow-[0_4px_14px_rgba(37,99,235,0.22)]'
                    : 'border border-blue-100 bg-white/80 text-neutral-600 hover:border-blue-200 hover:text-[#171717]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-blue-100/90 bg-white/80 backdrop-blur-md shadow-[0_8px_28px_rgba(37,99,235,0.05)] transition-all duration-150 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-[0_12px_32px_rgba(37,99,235,0.09)]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden border-b border-blue-100/70 bg-neutral-50">
                <ProjectPreviewMedia project={project} />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="text-xs font-medium text-neutral-500">
                    <span>{project.category}</span>
                    <span className="mx-1.5" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-[#2563EB]">Sample Concept</span>
                  </p>

                  <h3 className="mt-2 font-[var(--font-display)] text-lg font-semibold leading-snug text-[#171717]">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-neutral-600">
                    {project.shortDescription}
                  </p>
                </div>

                <div className="mt-6 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-blue-100 bg-white px-4 py-2 text-xs font-medium text-[#171717] transition-colors duration-150 hover:border-[#2563EB] hover:text-[#2563EB] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                  >
                    View Project
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 p-4 backdrop-blur-xs"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-blue-100 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-blue-100/80 bg-[#F8FAFF] px-6 py-4">
              <p className="text-xs font-medium text-neutral-500">
                {selectedProject.category}
                <span className="mx-1.5" aria-hidden="true">
                  ·
                </span>
                <span className="text-[#2563EB]">{selectedProject.aspectNote}</span>
              </p>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project preview"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-blue-100 bg-white text-neutral-500 transition-colors hover:bg-blue-50 hover:text-[#171717] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="aspect-[16/10] w-full overflow-hidden border-b border-blue-100/70 bg-neutral-50">
              <ProjectPreviewMedia project={selectedProject} />
            </div>

            <div className="p-6 sm:p-8">
              <h3
                id="project-modal-title"
                className="font-[var(--font-display)] text-2xl font-bold text-[#171717]"
              >
                {selectedProject.title}
              </h3>

              <p className="mt-3 text-base leading-relaxed text-neutral-600">
                {selectedProject.fullDescription}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-6 border-t border-blue-100/70 pt-6 sm:grid-cols-2">
                <div>
                  <h4 className="text-xs font-semibold tracking-wider text-neutral-500 uppercase">
                    Tools &amp; Workflow
                  </h4>
                  <p className="mt-2 text-sm font-medium text-[#171717]">
                    {selectedProject.toolsUsed.join(' · ')}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-semibold tracking-wider text-neutral-500 uppercase">
                    Sample Deliverables
                  </h4>
                  <ul className="mt-2 space-y-1 text-sm text-neutral-600">
                    {selectedProject.deliverables.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 rounded-xl border border-blue-100/80 bg-[#F8FAFF] px-4 py-3 text-xs text-neutral-600">
                Note: This is an editable sample practice placeholder created to showcase campaign layout and design skills rather than client work.
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
