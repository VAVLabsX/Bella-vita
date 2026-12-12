import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/restaurantData';
import { ResilientImage } from './ResilientImage';

export const GallerySection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const activeItem: GalleryItem | null =
    activeIndex !== null ? GALLERY_ITEMS[activeIndex] ?? null : null;

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveIndex(null);
      } else if (event.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % GALLERY_ITEMS.length));
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? 0 : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex]);

  const showPrevious = () => {
    setActiveIndex((prev) =>
      prev === null ? 0 : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  };

  const showNext = () => {
    setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % GALLERY_ITEMS.length));
  };

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="border-b border-[#1F1A17]/8 bg-[#FAF6F0] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#1F1A17]/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#4A5D3F]">
              Visual Journal
            </p>
            <h2
              id="gallery-heading"
              className="mt-2 font-serif font-medium leading-[1.12] text-[#1F1A17]"
              style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}
            >
              Inside Bella Vita
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#5B5149]">
            Select any photograph to inspect moments from our dining room, wood-fired hearth, pasta
            bench, and espresso bar.
          </p>
        </div>

        {/* Masonry-style grid */}
        <div className="mt-12 columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Expand gallery photograph: ${item.title}`}
              className="group relative block w-full break-inside-avoid overflow-hidden rounded-sm border border-[#1F1A17]/10 bg-[#EAE0D0] text-left transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className={`relative w-full overflow-hidden ${item.aspectClass}`}>
                <ResilientImage
                  src={item.image}
                  alt={`${item.title} — ${item.caption}`}
                  fallbackTitle={item.title}
                  className={`h-full w-full object-cover ${
                    item.objectPosition || 'object-center'
                  } transition-transform duration-500 ease-out group-hover:scale-[1.04]`}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#17120E]/82 via-[#17120E]/20 to-transparent opacity-80 transition-opacity duration-200 group-hover:opacity-95"
                />

                <div className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-sm bg-[#FAF6F0]/90 text-[#1F1A17] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </div>

                <div className="absolute inset-x-0 bottom-0 p-5 text-[#FAF6F0]">
                  <p className="text-[11px] tracking-[0.14em] uppercase text-[#E8DFD1]">
                    {item.category}
                  </p>
                  <h3 className="mt-1 font-serif text-xl font-medium text-[#FAF6F0]">
                    {item.title}
                  </h3>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Image Preview Modal */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Image preview: ${activeItem.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#17120E]/90 p-4 backdrop-blur-xs sm:p-8"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-sm border border-[#FAF6F0]/15 bg-[#1F1A17] text-[#FAF6F0]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#FAF6F0]/12 px-5 py-3.5">
              <div>
                <p className="text-xs tracking-[0.14em] uppercase text-[#C7B8A5]">
                  {activeItem.category} ·{' '}
                  <span className="tabular-nums">
                    {activeIndex + 1} / {GALLERY_ITEMS.length}
                  </span>
                </p>
                <h3 className="font-serif text-xl font-medium text-[#FAF6F0]">
                  {activeItem.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close image preview"
                className="flex h-10 w-10 items-center justify-center rounded-sm border border-[#FAF6F0]/20 text-[#FAF6F0] transition-colors hover:bg-[#FAF6F0]/10"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full bg-[#17120E]">
              <ResilientImage
                src={activeItem.image}
                alt={activeItem.title}
                fallbackTitle={activeItem.title}
                className="h-full w-full object-contain"
              />

              <button
                type="button"
                onClick={showPrevious}
                aria-label="Previous gallery image"
                className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-sm bg-[#17120E]/75 text-[#FAF6F0] transition-colors hover:bg-[#6E1D2A]"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={showNext}
                aria-label="Next gallery image"
                className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-sm bg-[#17120E]/75 text-[#FAF6F0] transition-colors hover:bg-[#6E1D2A]"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="border-t border-[#FAF6F0]/12 px-5 py-4">
              <p className="text-sm leading-relaxed text-[#EFE6D8]/90">{activeItem.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
