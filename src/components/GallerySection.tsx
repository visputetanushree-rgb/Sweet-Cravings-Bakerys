import {useEffect, useState} from 'react';
import {ChevronLeft, ChevronRight, Expand, X} from 'lucide-react';
import {GALLERY_ITEMS, type GalleryItem} from '../data/bakeryData';
import {RevealOnScroll} from './RevealOnScroll';
import {SafeImage} from './SafeImage';
import {TiltCard3D} from './TiltCard3D';

type GalleryFilter = 'All' | GalleryItem['category'];

export function GallerySection() {
  const [filter, setFilter] = useState<GalleryFilter>('All');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filteredItems =
    filter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (activeIndex === null) return;
      if (event.key === 'Escape') {
        setActiveIndex(null);
      } else if (event.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, filteredItems.length]);

  const filterOptions: GalleryFilter[] = [
    'All',
    'Storefront',
    'Cakes & Tarts',
    'Viennoiserie & Sweets',
  ];

  const activeItem = activeIndex !== null ? filteredItems[activeIndex] ?? null : null;

  return (
    <section id="gallery" className="bg-[#FDF9F5] border-b border-[#E8D9CA] py-12 sm:py-16 lg:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6 mb-8 sm:mb-10">
            <div>
              <p className="text-sm font-medium text-[#8C4E5B] mb-2">
                Inside Sweet Cravings
              </p>
              <h2 className="font-serif text-[1.85rem] sm:text-4xl font-semibold text-[#3B231A] text-balance">
                Interactive Bakery Gallery
              </h2>
              <p className="text-[15px] sm:text-base text-[#6B493D] mt-2">
                Select any photograph to inspect patisserie craft in full view.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter photo gallery"
              className="flex flex-wrap sm:inline-flex items-center gap-1.5 p-1.5 bg-[#F8F0E7] border border-[#E8D9CA] rounded-xl w-full sm:w-auto"
            >
              {filterOptions.map((option) => {
                const isActive = filter === option;
                return (
                  <button
                    key={option}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setFilter(option);
                      setActiveIndex(null);
                    }}
                    className={`min-h-[44px] px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[#3B231A] ${
                      isActive
                        ? 'bg-[#3B231A] text-[#FDF9F5] shadow-sm'
                        : 'text-[#6B493D] hover:text-[#3B231A] hover:bg-[#EFE2D4]/60'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>
        </RevealOnScroll>

        {/* Interactive 3D Layered Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {filteredItems.map((item, idx) => {
            const isHeroTile = filter === 'All' && idx === 0;
            return (
              <RevealOnScroll
                key={item.id}
                delayMs={(idx % 3) * 65}
                className={isHeroTile ? 'sm:col-span-2' : ''}
              >
                <TiltCard3D
                  maxTilt={4}
                  className="rounded-2xl shadow-[0_8px_24px_-12px_rgba(59,35,26,0.16)] hover:shadow-[0_24px_48px_-18px_rgba(59,35,26,0.3)] transition-shadow duration-300"
                >
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`group relative w-full overflow-hidden rounded-2xl border border-[#E8D9CA] bg-[#F8F0E7] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B231A] ${
                      isHeroTile ? 'aspect-[16/10] sm:aspect-[16/9]' : 'aspect-[4/3]'
                    }`}
                  >
                    <SafeImage
                      src={item.imageUrl}
                      alt={item.title}
                      fallbackTitle={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#26150F]/85 via-[#26150F]/35 to-transparent" />
                    <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-3 transition-transform duration-300 group-hover:-translate-y-0.5">
                      <div className="min-w-0">
                        <p className="text-xs text-[#F8DFE3]">{item.category}</p>
                        <p className="font-serif text-base sm:text-lg font-medium text-[#FDF9F5] leading-snug">
                          {item.title}
                        </p>
                      </div>
                      <span className="w-10 h-10 rounded-xl bg-[#FDF9F5]/90 text-[#3B231A] flex items-center justify-center shrink-0 shadow-sm opacity-95 group-hover:opacity-100 transition-opacity">
                        <Expand className="w-4 h-4" />
                      </span>
                    </div>
                  </button>
                </TiltCard3D>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#26150F]/85 backdrop-blur-xs"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full max-h-[92vh] overflow-y-auto bg-[#FDF9F5] rounded-2xl border border-[#E8D9CA] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-[#26150F] aspect-[16/10] max-h-[65vh] w-full flex items-center justify-center">
              <SafeImage
                src={activeItem.imageUrl}
                alt={activeItem.title}
                fallbackTitle={activeItem.title}
                className="w-full h-full object-contain"
              />

              <button
                type="button"
                aria-label="Close gallery preview"
                onClick={() => setActiveIndex(null)}
                className="absolute top-3 right-3 w-11 h-11 rounded-full bg-[#FDF9F5]/95 text-[#3B231A] flex items-center justify-center hover:bg-[#F8DFE3] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous gallery photo"
                    onClick={() =>
                      setActiveIndex(
                        (activeIndex - 1 + filteredItems.length) % filteredItems.length
                      )
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#FDF9F5]/90 text-[#3B231A] flex items-center justify-center hover:bg-[#F8DFE3] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next gallery photo"
                    onClick={() =>
                      setActiveIndex((activeIndex + 1) % filteredItems.length)
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#FDF9F5]/90 text-[#3B231A] flex items-center justify-center hover:bg-[#F8DFE3] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <p className="text-xs sm:text-sm text-[#8C4E5B] font-medium">{activeItem.category}</p>
                <h3 className="font-serif text-xl font-semibold text-[#3B231A]">
                  {activeItem.title}
                </h3>
                <p className="text-sm sm:text-[15px] text-[#6B493D] mt-1">{activeItem.caption}</p>
              </div>
              <span className="text-xs sm:text-sm text-[#6B493D] tabular-nums shrink-0">
                {activeIndex + 1} / {filteredItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
