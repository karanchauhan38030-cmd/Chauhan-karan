import {Film} from 'lucide-react';
import {CREATIVE_VIDEOS} from '../data/portfolioData';

export function WorkGallery() {
  const approvedVideos = CREATIVE_VIDEOS.slice(0, 5);

  return (
    <section id="gallery" className="border-b border-slate-200/70 bg-[#F8FAFC] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#2563EB] uppercase">
            Work Gallery
          </p>
          <h2 className="mt-3 text-balance font-[var(--font-display)] text-2xl font-bold tracking-tight text-[#20242B] sm:text-3xl">
            My Creative Work
          </h2>
        </div>

        {approvedVideos.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {approvedVideos.map((video) => (
              <article
                key={video.id}
                className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white transition-all duration-150 hover:-translate-y-0.5 hover:border-[#2563EB]/30 hover:shadow-[0_12px_30px_rgba(37,99,235,0.07)]"
              >
                <div className="aspect-video w-full bg-[#20242B]">
                  <video
                    src={video.videoSrc}
                    poster={video.posterSrc}
                    controls
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-[var(--font-display)] text-base font-semibold text-[#20242B]">
                    {video.title}
                  </h3>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-8 flex items-start gap-4 rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#2563EB]/10 text-[#2563EB]">
              <Film className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-[var(--font-display)] text-base font-semibold text-[#20242B]">
                Original Video Projects Ready to Connect
              </h3>
              <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#20242B]/75">
                All placeholder images and mockups have been removed. Upload your 5 original video files into{' '}
                <span className="font-medium text-[#20242B]">public/videos/</span> and list them in{' '}
                <span className="font-medium text-[#20242B]">CREATIVE_VIDEOS</span> inside{' '}
                <span className="font-medium text-[#20242B]">src/data/portfolioData.ts</span> to display only your approved videos here.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
