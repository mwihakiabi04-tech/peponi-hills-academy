import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { MediaFrame } from '../components/MediaFrame';
import { EditorialScenePlate } from '../components/EditorialScenePlate';
import { GALLERY_ITEMS, GalleryCategory, GalleryItem } from '../data/schoolData';

const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'School Environment',
  'Classrooms',
  'Sports',
  'Music and Arts',
  'School Trips',
  'Events and Performances',
  'Students and Teachers',
];

export function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const activeItem: GalleryItem | null =
    lightboxIndex !== null && filteredItems[lightboxIndex]
      ? filteredItems[lightboxIndex]
      : null;

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const handleCategoryChange = (category: GalleryCategory) => {
    setActiveCategory(category);
    setLightboxIndex(null);
  };

  return (
    <div>
      <PageHeader
        kicker="School Gallery"
        title="Moments of curiosity, friendship, and pride across our campus."
        description="Explore scenes from Peponi Hills Academy—from sunlit classrooms and sports pitches to cultural performances and Kenyan field excursions."
        breadcrumbCurrent="Gallery"
      />

      <section className="bg-[#F7F6F1] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          {/* Category Filter Bar */}
          <div
            role="tablist"
            aria-label="Gallery categories"
            className="flex flex-wrap gap-2 rounded-2xl border border-[#142B45]/12 bg-white p-2"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleCategoryChange(category)}
                  className={`min-h-[38px] rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-[#142B45] text-white'
                      : 'text-[#142B45]/75 hover:bg-[#F7F6F1] hover:text-[#142B45]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Responsive Masonry-Inspired Photo Grid */}
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(index)}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#142B45]/12 bg-white text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C6A15B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A15B]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  {item.image ? (
                    <MediaFrame
                      src={item.image}
                      alt={item.alt}
                      className="h-full w-full"
                      imgClassName="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      fallbackTitle={item.title}
                    />
                  ) : (
                    <EditorialScenePlate
                      variant={item.plateScene ?? 'campus-courtyard'}
                      label={item.title}
                      className="h-full w-full transition-transform duration-300 group-hover:scale-105"
                    />
                  )}

                  <span className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#142B45]/80 text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
                    <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>

                <div className="p-5">
                  <p className="text-xs font-semibold text-[#234D3D]">{item.category}</p>
                  <h3 className="font-display mt-1 text-lg font-semibold text-[#142B45]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#142B45]/75">
                    {item.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Fullscreen Lightbox Modal */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1726]/90 p-4 backdrop-blur-sm sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-[#C6A15B]/35 bg-[#142B45] text-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <div>
                <p className="text-xs font-semibold text-[#C6A15B]">{activeItem.category}</p>
                <h2 id="lightbox-title" className="font-display text-lg font-semibold sm:text-xl">
                  {activeItem.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close gallery lightbox"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-white transition-colors hover:border-[#C6A15B] hover:text-[#C6A15B]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative bg-[#0B1726]">
              {activeItem.image ? (
                <MediaFrame
                  src={activeItem.image}
                  alt={activeItem.alt}
                  className="mx-auto max-h-[65vh] w-full"
                  imgClassName="mx-auto max-h-[65vh] w-full object-contain"
                  fallbackTitle={activeItem.title}
                />
              ) : (
                <EditorialScenePlate
                  variant={activeItem.plateScene ?? 'campus-courtyard'}
                  label={activeItem.title}
                  className="h-80 sm:h-96"
                />
              )}
            </div>

            <div className="flex flex-col items-start justify-between gap-4 border-t border-white/10 px-6 py-4 sm:flex-row sm:items-center">
              <p className="text-sm text-[#F7F6F1]/85">{activeItem.caption}</p>

              {filteredItems.length > 1 && (
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredItems.length) % filteredItems.length
                      )
                    }
                    aria-label="Previous image"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-white transition-colors hover:border-[#C6A15B] hover:text-[#C6A15B]"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <span className="font-mono px-2 text-xs text-[#C6A15B] tabular-nums">
                    {lightboxIndex + 1} / {filteredItems.length}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                    }
                    aria-label="Next image"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-white transition-colors hover:border-[#C6A15B] hover:text-[#C6A15B]"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
