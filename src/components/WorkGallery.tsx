import {useEffect, useState} from 'react';
import {ArrowLeft, ArrowRight, Image as ImageIcon, Maximize2, X} from 'lucide-react';
import {WORK_GALLERY_DATA, type GalleryItem} from '../data/portfolioData';

function CampaignWireframeMockup() {
  return (
    <div className="flex h-full w-full flex-col justify-center bg-gradient-to-br from-[#F4F8FF] via-white to-[#EBF2FF] p-5">
      <div className="mx-auto w-full max-w-sm rounded-xl border border-blue-100 bg-white p-4 shadow-sm">
        <div className="flex items-center justify-between border-b border-blue-50 pb-2.5">
          <span className="text-[11px] font-semibold text-[#2563EB]">Funnel Flow Preview</span>
          <span className="text-[10px] text-neutral-400">Sample Map</span>
        </div>
        <div className="mt-3 space-y-2.5">
          <div className="rounded-lg bg-[#2563EB] px-3 py-2 text-xs font-medium text-white">
            1. Social Creative / Search Discovery
          </div>
          <div className="rounded-lg border border-blue-100 bg-blue-50/60 px-3 py-2 text-xs font-medium text-[#171717]">
            2. Landing Page / Portfolio Review
          </div>
          <div className="rounded-lg border border-blue-100 bg-white px-3 py-2 text-xs font-medium text-[#2563EB]">
            3. Direct WhatsApp or Email Inquiry
          </div>
        </div>
      </div>
    </div>
  );
}

function GalleryMedia({item}: {item: GalleryItem}) {
  const [imgError, setImgError] = useState(false);

  if (item.customPreviewType === 'campaign-wireframe') {
    return <CampaignWireframeMockup />;
  }

  if (!item.imageUrl || imgError) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#F8FAFF] p-6 text-center">
        <ImageIcon className="h-7 w-7 text-neutral-400" aria-hidden="true" />
        <p className="text-sm font-medium text-neutral-700">{item.title}</p>
        <p className="text-xs text-neutral-500">{item.category}</p>
      </div>
    );
  }

  return (
    <img
      src={item.imageUrl}
      alt={`${item.title} — ${item.category}`}
      referrerPolicy="no-referrer"
      onError={() => setImgError(true)}
      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
    />
  );
}

export function WorkGallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activeItem = activeIndex !== null ? WORK_GALLERY_DATA[activeIndex] : null;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (activeIndex === null) return;
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight' && activeIndex < WORK_GALLERY_DATA.length - 1) {
        setActiveIndex(activeIndex + 1);
      } else if (e.key === 'ArrowLeft' && activeIndex > 0) {
        setActiveIndex(activeIndex - 1);
      }
    };
    if (activeIndex !== null) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [activeIndex]);

  return (
    <section
      id="gallery"
      className="border-b border-blue-100/70 bg-gradient-to-b from-white via-[#F5F9FF]/60 to-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#2563EB] uppercase">
            Visual Showcase
          </p>
          <h2 className="mt-3 text-balance font-[var(--font-display)] text-2xl font-bold tracking-tight text-[#171717] sm:text-3xl">
            Work Gallery
          </h2>
          <p className="mt-3 text-base text-neutral-600">
            Visual gallery placeholders and creative mockups prepared during training—click any frame to inspect in fullscreen view.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WORK_GALLERY_DATA.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="group flex flex-col overflow-hidden rounded-2xl border border-blue-100/90 bg-white/80 text-left backdrop-blur-md shadow-[0_6px_24px_rgba(37,99,235,0.05)] transition-all duration-150 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-[0_12px_32px_rgba(37,99,235,0.09)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-blue-100/70 bg-neutral-50">
                <GalleryMedia item={item} />
                <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-lg border border-blue-100 bg-white/90 text-[#171717] opacity-0 shadow-sm backdrop-blur-sm transition-opacity duration-150 group-hover:opacity-100">
                  <Maximize2 className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                </div>
              </div>

              <div className="p-5">
                <p className="text-xs font-medium text-[#2563EB]">{item.category}</p>
                <h3 className="mt-1 font-[var(--font-display)] text-base font-semibold text-[#171717]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">{item.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-xs"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-blue-100/80 bg-[#F8FAFF] px-6 py-4">
              <p className="text-xs font-medium text-neutral-500">
                <span className="font-semibold text-[#2563EB]">{activeItem.category}</span>
                <span className="mx-1.5" aria-hidden="true">
                  ·
                </span>
                <span>Sample Gallery Placeholder</span>
              </p>

              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close gallery preview"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-blue-100 bg-white text-neutral-600 transition-colors hover:bg-blue-50 hover:text-[#171717]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="aspect-[16/10] w-full overflow-hidden border-b border-blue-100/70 bg-neutral-50">
              <GalleryMedia item={activeItem} />
            </div>

            <div className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center">
              <div>
                <h3
                  id="gallery-lightbox-title"
                  className="font-[var(--font-display)] text-lg font-semibold text-[#171717]"
                >
                  {activeItem.title}
                </h3>
                <p className="mt-1 text-sm text-neutral-600">{activeItem.caption}</p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  disabled={activeIndex === 0}
                  onClick={() =>
                    setActiveIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : prev))
                  }
                  aria-label="Previous gallery item"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-blue-100 bg-white text-[#171717] transition-colors hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  disabled={activeIndex === WORK_GALLERY_DATA.length - 1}
                  onClick={() =>
                    setActiveIndex((prev) =>
                      prev !== null && prev < WORK_GALLERY_DATA.length - 1 ? prev + 1 : prev,
                    )
                  }
                  aria-label="Next gallery item"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#2563EB] text-white transition-colors hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
