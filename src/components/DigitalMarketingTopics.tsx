import {useEffect, useMemo, useState} from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Image as ImageIcon,
  Layers,
  Lightbulb,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react';
import {COURSE_TOPICS_DATA, type CourseTopic} from '../data/courseTopicsData';

const TOPIC_CATEGORIES: Array<'All' | CourseTopic['category']> = [
  'All',
  'Strategy & Foundations',
  'Web & Local Presence',
  'AI Tools & Video',
  'Campaigns & Outreach',
  'Design & Content',
];

function TopicPlaceholderVisual({topic}: {topic: CourseTopic}) {
  const style = topic.galleryPlaceholder.previewStyle;

  return (
    <div className="overflow-hidden rounded-xl border border-blue-100 bg-gradient-to-br from-[#F7FAFF] via-white to-[#EDF4FF] p-5 sm:p-6">
      <div className="flex items-center justify-between gap-4 border-b border-blue-100/80 pb-3">
        <div className="flex items-center gap-2 text-xs font-medium text-[#2563EB]">
          <ImageIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{topic.galleryPlaceholder.label}</span>
        </div>
        <span className="text-xs text-neutral-500 tabular-nums">Module {topic.number}</span>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-center">
        <div className="sm:col-span-7">
          <h5 className="font-[var(--font-display)] text-base font-semibold text-[#171717]">
            {topic.galleryPlaceholder.title}
          </h5>
          <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
            {topic.galleryPlaceholder.description}
          </p>
        </div>

        <div className="sm:col-span-5">
          {style === 'funnel' && (
            <div className="space-y-2 rounded-lg border border-blue-100 bg-white p-3.5 shadow-sm">
              <div className="rounded bg-[#2563EB] px-3 py-1.5 text-center text-xs font-medium text-white">
                01. Awareness &amp; Discovery
              </div>
              <div className="mx-3 rounded bg-blue-100 px-3 py-1.5 text-center text-xs font-medium text-[#1E40AF]">
                02. Engagement &amp; Trust
              </div>
              <div className="mx-6 rounded bg-blue-50 px-3 py-1.5 text-center text-xs font-medium text-[#2563EB]">
                03. Direct Inquiry
              </div>
            </div>
          )}

          {style === 'web' && (
            <div className="rounded-lg border border-blue-100 bg-white p-3.5 shadow-sm">
              <div className="flex items-center gap-1.5 border-b border-neutral-100 pb-2">
                <span className="h-2 w-2 rounded-full bg-neutral-200" />
                <span className="h-2 w-2 rounded-full bg-neutral-200" />
                <span className="ml-2 h-2 w-24 rounded bg-blue-50" />
              </div>
              <div className="mt-3 space-y-2">
                <div className="h-3 w-3/4 rounded bg-neutral-200" />
                <div className="h-2 w-full rounded bg-neutral-100" />
                <div className="mt-2 grid grid-cols-3 gap-2">
                  <div className="h-10 rounded bg-blue-50" />
                  <div className="h-10 rounded bg-blue-50" />
                  <div className="h-10 rounded bg-blue-50" />
                </div>
              </div>
            </div>
          )}

          {style === 'ai' && (
            <div className="space-y-2 rounded-lg border border-blue-100 bg-white p-3.5 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-medium text-[#2563EB]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Structured Prompt Input</span>
              </div>
              <div className="h-2.5 w-full rounded bg-blue-50" />
              <div className="h-2.5 w-5/6 rounded bg-blue-50" />
              <div className="mt-2 border-t border-neutral-100 pt-2 text-[11px] font-medium text-neutral-600">
                Output → Copy / Visual Scene / Web UI
              </div>
            </div>
          )}

          {style === 'campaign' && (
            <div className="space-y-2 rounded-lg border border-blue-100 bg-white p-3.5 shadow-sm">
              <div className="flex items-center justify-between text-xs font-medium text-[#171717]">
                <span>Campaign Flow</span>
                <span className="text-[#2563EB]">Meta / Direct</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-[11px] text-neutral-600">
                <div className="rounded bg-blue-50/70 p-2">Audience Setup</div>
                <div className="rounded bg-blue-50/70 p-2">Creative &amp; CTA</div>
              </div>
            </div>
          )}

          {(style === 'design' || style === 'content') && (
            <div className="grid grid-cols-2 gap-2 rounded-lg border border-blue-100 bg-white p-3.5 shadow-sm">
              <div className="flex h-16 flex-col justify-between rounded bg-[#2563EB] p-2 text-white">
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="text-[10px] font-medium">Visual Layout</span>
              </div>
              <div className="flex h-16 flex-col justify-between rounded border border-blue-100 bg-blue-50/50 p-2 text-[#171717]">
                <span className="text-[10px] font-semibold text-[#2563EB]">Headline</span>
                <span className="text-[10px] text-neutral-500">Clean Grid</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function DigitalMarketingTopics() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | CourseTopic['category']>('All');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [activeTopicIndex, setActiveTopicIndex] = useState<number | null>(null);

  const filteredTopics = useMemo(() => {
    if (selectedCategory === 'All') return COURSE_TOPICS_DATA;
    return COURSE_TOPICS_DATA.filter((topic) => topic.category === selectedCategory);
  }, [selectedCategory]);

  const activeTopic = activeTopicIndex !== null ? COURSE_TOPICS_DATA[activeTopicIndex] : null;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (activeTopicIndex === null) return;
      if (e.key === 'Escape') {
        setActiveTopicIndex(null);
      } else if (e.key === 'ArrowRight' && activeTopicIndex < COURSE_TOPICS_DATA.length - 1) {
        setActiveTopicIndex(activeTopicIndex + 1);
      } else if (e.key === 'ArrowLeft' && activeTopicIndex > 0) {
        setActiveTopicIndex(activeTopicIndex - 1);
      }
    };
    if (activeTopicIndex !== null) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [activeTopicIndex]);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({...prev, [id]: !prev[id]}));
  };

  const openFullGuide = (topicId: string) => {
    const idx = COURSE_TOPICS_DATA.findIndex((item) => item.id === topicId);
    if (idx !== -1) setActiveTopicIndex(idx);
  };

  return (
    <section
      id="topics"
      className="border-b border-blue-100/70 bg-gradient-to-b from-white via-[#F5F9FF]/70 to-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#2563EB] uppercase">
              Curriculum &amp; Study Notes
            </p>
            <h2 className="mt-3 text-balance font-[var(--font-display)] text-2xl font-bold tracking-tight text-[#171717] sm:text-3xl">
              Digital Marketing Topics (14 Modules)
            </h2>
            <p className="mt-3 text-base text-neutral-600">
              Detailed notes covering every topic studied during my training—expand any card for a quick summary or open the full module guide.
            </p>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Filter digital marketing topics by category"
          className="mt-8 flex flex-wrap items-center gap-2"
        >
          {TOPIC_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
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

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredTopics.map((topic) => {
            const isExpanded = Boolean(expandedIds[topic.id]);
            return (
              <article
                key={topic.id}
                className="flex flex-col justify-between rounded-2xl border border-blue-100/90 bg-white/80 p-6 backdrop-blur-md shadow-[0_6px_26px_rgba(37,99,235,0.05)] transition-all duration-150 hover:border-blue-200 hover:shadow-[0_10px_32px_rgba(37,99,235,0.08)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-xs font-medium text-neutral-500">
                      <span className="font-semibold text-[#2563EB] tabular-nums">
                        Module {topic.number}
                      </span>
                      <span className="mx-1.5" aria-hidden="true">
                        ·
                      </span>
                      <span>{topic.category}</span>
                    </p>
                  </div>

                  <h3 className="mt-2 font-[var(--font-display)] text-xl font-semibold text-[#171717]">
                    {topic.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-neutral-600">
                    {topic.introduction}
                  </p>

                  <p className="mt-3 text-xs text-neutral-500">
                    <span className="font-medium text-neutral-700">Tools: </span>
                    {topic.toolsUsed.join(' · ')}
                  </p>

                  {isExpanded && (
                    <div className="mt-5 space-y-4 border-t border-blue-100/70 pt-5 text-sm">
                      <div>
                        <h4 className="text-xs font-semibold tracking-wider text-[#2563EB] uppercase">
                          Definition
                        </h4>
                        <p className="mt-1 leading-relaxed text-neutral-700">{topic.definition}</p>
                      </div>

                      <div>
                        <h4 className="text-xs font-semibold tracking-wider text-neutral-500 uppercase">
                          Detailed Explanation
                        </h4>
                        <p className="mt-1 leading-relaxed text-neutral-600">
                          {topic.detailedExplanation}
                        </p>
                      </div>

                      <div>
                        <h4 className="text-xs font-semibold tracking-wider text-neutral-500 uppercase">
                          Important Features
                        </h4>
                        <ul className="mt-1.5 space-y-1 text-neutral-600">
                          {topic.importantFeatures.map((feature) => (
                            <li key={feature} className="flex items-start gap-2">
                              <CheckCircle2
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2563EB]"
                                aria-hidden="true"
                              />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="text-xs font-semibold tracking-wider text-neutral-500 uppercase">
                          Practical Examples
                        </h4>
                        <ul className="mt-1.5 list-disc space-y-1 pl-4 text-neutral-600">
                          {topic.practicalExamples.map((example) => (
                            <li key={example}>{example}</li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="text-xs font-semibold tracking-wider text-neutral-500 uppercase">
                          Key Learnings
                        </h4>
                        <ul className="mt-1.5 space-y-1 text-neutral-700">
                          {topic.keyLearnings.map((learning) => (
                            <li key={learning} className="flex items-start gap-2">
                              <Lightbulb
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2563EB]"
                                aria-hidden="true"
                              />
                              <span>{learning}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <TopicPlaceholderVisual topic={topic} />
                    </div>
                  )}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-blue-50 pt-4">
                  <button
                    type="button"
                    onClick={() => openFullGuide(topic.id)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#1D4ED8] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                  >
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    Open Topic Guide
                  </button>

                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => toggleExpand(topic.id)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-blue-100 bg-white px-4 py-2 text-xs font-medium text-[#171717] transition-colors duration-150 hover:border-blue-200 hover:bg-blue-50/50 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                  >
                    {isExpanded ? (
                      <>
                        Collapse Summary
                        <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                      </>
                    ) : (
                      <>
                        Expand Details
                        <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {activeTopic && activeTopicIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="topic-detail-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 p-3 backdrop-blur-xs sm:p-6"
          onClick={() => setActiveTopicIndex(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-blue-100/80 bg-[#F8FAFF] px-6 py-4">
              <div className="min-w-0">
                <p className="text-xs font-medium text-neutral-500">
                  <span className="font-semibold text-[#2563EB] tabular-nums">
                    Module {activeTopic.number} of 14
                  </span>
                  <span className="mx-1.5" aria-hidden="true">
                    ·
                  </span>
                  <span>{activeTopic.category}</span>
                </p>
              </div>

              <button
                type="button"
                onClick={() => setActiveTopicIndex(null)}
                aria-label="Close topic guide"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-blue-100 bg-white text-neutral-600 transition-colors hover:bg-blue-50 hover:text-[#171717] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 sm:p-8">
              <h3
                id="topic-detail-title"
                className="font-[var(--font-display)] text-2xl font-bold tracking-tight text-[#171717] sm:text-3xl"
              >
                {activeTopic.title}
              </h3>

              <div className="mt-6 space-y-6">
                <section className="rounded-xl border border-blue-100/80 bg-[#F8FAFF] p-5">
                  <h4 className="text-xs font-semibold tracking-wider text-[#2563EB] uppercase">
                    Introduction
                  </h4>
                  <p className="mt-2 text-base leading-relaxed text-neutral-700">
                    {activeTopic.introduction}
                  </p>
                </section>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <section className="rounded-xl border border-neutral-200/80 bg-white p-5">
                    <h4 className="text-xs font-semibold tracking-wider text-neutral-500 uppercase">
                      Definition
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-700">
                      {activeTopic.definition}
                    </p>
                  </section>

                  <section className="rounded-xl border border-neutral-200/80 bg-white p-5">
                    <div className="flex items-center gap-2">
                      <Wrench className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                      <h4 className="text-xs font-semibold tracking-wider text-neutral-500 uppercase">
                        Tools Used
                      </h4>
                    </div>
                    <ul className="mt-2.5 space-y-1.5 text-sm font-medium text-[#171717]">
                      {activeTopic.toolsUsed.map((tool) => (
                        <li key={tool}>{tool}</li>
                      ))}
                    </ul>
                  </section>
                </div>

                <section>
                  <h4 className="text-xs font-semibold tracking-wider text-neutral-500 uppercase">
                    Detailed Explanation
                  </h4>
                  <p className="mt-2 text-base leading-relaxed text-neutral-700">
                    {activeTopic.detailedExplanation}
                  </p>
                </section>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <section className="rounded-xl border border-blue-100/80 bg-white p-5">
                    <h4 className="text-xs font-semibold tracking-wider text-neutral-500 uppercase">
                      Important Features
                    </h4>
                    <ul className="mt-3 space-y-2 text-sm text-neutral-700">
                      {activeTopic.importantFeatures.map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
                            aria-hidden="true"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section className="rounded-xl border border-blue-100/80 bg-white p-5">
                    <h4 className="text-xs font-semibold tracking-wider text-neutral-500 uppercase">
                      Practical Examples
                    </h4>
                    <ul className="mt-3 list-disc space-y-2 pl-4 text-sm text-neutral-700">
                      {activeTopic.practicalExamples.map((example) => (
                        <li key={example}>{example}</li>
                      ))}
                    </ul>
                  </section>
                </div>

                <section>
                  <h4 className="mb-3 text-xs font-semibold tracking-wider text-neutral-500 uppercase">
                    Screenshot &amp; Project Gallery Placeholder
                  </h4>
                  <TopicPlaceholderVisual topic={activeTopic} />
                </section>

                <section className="rounded-xl border border-blue-100 bg-[#F8FAFF] p-5">
                  <h4 className="text-xs font-semibold tracking-wider text-[#2563EB] uppercase">
                    Key Learnings
                  </h4>
                  <ul className="mt-3 space-y-2 text-sm text-neutral-700">
                    {activeTopic.keyLearnings.map((learning) => (
                      <li key={learning} className="flex items-start gap-2.5">
                        <Lightbulb
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
                          aria-hidden="true"
                        />
                        <span>{learning}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-blue-100/80 bg-[#F8FAFF] px-6 py-4">
              <button
                type="button"
                disabled={activeTopicIndex === 0}
                onClick={() =>
                  setActiveTopicIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : prev))
                }
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-blue-100 bg-white px-4 py-2 text-xs font-medium text-[#171717] transition-colors hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Previous Topic
              </button>

              <button
                type="button"
                disabled={activeTopicIndex === COURSE_TOPICS_DATA.length - 1}
                onClick={() =>
                  setActiveTopicIndex((prev) =>
                    prev !== null && prev < COURSE_TOPICS_DATA.length - 1 ? prev + 1 : prev,
                  )
                }
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next Topic
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
