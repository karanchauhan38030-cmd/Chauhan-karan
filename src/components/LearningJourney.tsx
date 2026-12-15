import {BookOpen, Check, GraduationCap} from 'lucide-react';
import {LEARNING_JOURNEY} from '../data/portfolioData';

export function LearningJourney() {
  return (
    <section id="learning" className="border-b border-neutral-100 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#356AE6] uppercase">
            My Learning Journey
          </p>
          <h2 className="mt-3 text-balance font-[var(--font-display)] text-2xl font-bold tracking-tight text-[#171717] sm:text-3xl">
            Training &amp; Education
          </h2>
          <p className="mt-3 text-base text-neutral-600">
            Structured hands-on training and academic foundation supporting my work in digital marketing.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-neutral-200/80 bg-white p-6 sm:p-8 lg:col-span-7">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#356AE6]/[0.08] text-[#356AE6]">
                <BookOpen className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-medium text-[#356AE6]">
                  {LEARNING_JOURNEY.training.institute}
                </p>
                <h3 className="mt-1 font-[var(--font-display)] text-xl font-semibold text-[#171717]">
                  {LEARNING_JOURNEY.training.program}
                </h3>
              </div>
            </div>

            <div className="mt-6 border-t border-neutral-100 pt-6">
              <h4 className="text-xs font-semibold tracking-wider text-neutral-500 uppercase">
                Topics Covered
              </h4>

              <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
                {LEARNING_JOURNEY.training.topics.map((topic) => (
                  <li key={topic} className="flex items-center gap-2.5 text-sm text-neutral-700">
                    <Check className="h-4 w-4 shrink-0 text-[#356AE6]" aria-hidden="true" />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-neutral-200/80 bg-[#FAFAFA] p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-neutral-200 bg-white text-[#171717]">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-neutral-500">Academic Education</p>
                  <h3 className="mt-1 font-[var(--font-display)] text-xl font-semibold text-[#171717]">
                    {LEARNING_JOURNEY.education.qualification}
                  </h3>
                </div>
              </div>

              <div className="mt-6 border-t border-neutral-200/70 pt-6">
                <dl className="space-y-4">
                  <div>
                    <dt className="text-xs font-medium text-neutral-500">Board</dt>
                    <dd className="mt-1 text-sm font-medium leading-relaxed text-[#171717]">
                      {LEARNING_JOURNEY.education.board}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-neutral-500">Region</dt>
                    <dd className="mt-1 text-sm font-medium text-[#171717]">
                      {LEARNING_JOURNEY.education.location}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            <p className="mt-8 border-t border-neutral-200/70 pt-5 text-xs leading-relaxed text-neutral-500">
              Focused on building strong marketing execution alongside commerce fundamentals.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
