import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import { PRODUCT, type GalleryItem } from '../data/product';
import { ResilientImage } from './ResilientImage';

export function GallerySection() {
  const items: GalleryItem[] = PRODUCT.gallery;
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const handleScroll = useCallback(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const cardWidth = el.clientWidth * 0.88;
    if (cardWidth <= 0) return;
    const nextIndex = Math.round(el.scrollLeft / cardWidth);
    setActiveSlide(Math.max(0, Math.min(items.length - 1, nextIndex)));
  }, [items.length]);

  const scrollToSlide = (index: number) => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(items.length - 1, index));
    const targetCard = el.children[clamped] as HTMLElement | undefined;
    if (targetCard) {
      targetCard.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
    setActiveSlide(clamped);
  };

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + items.length) % items.length,
    );
  }, [items.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
  }, [items.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowLeft') showPrev();
      if (event.key === 'ArrowRight') showNext();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const currentLightboxItem =
    lightboxIndex !== null ? items[lightboxIndex] : null;

  return (
    <section
      id="gallery"
      className="mx-auto w-full max-w-[1200px] px-5 py-20 sm:px-8 md:px-12 md:py-28 lg:px-16"
    >
      <div className="mb-10 flex items-end justify-between gap-4 md:mb-14">
        <div>
          <h2 className="heading-edge font-serif text-2xl font-bold tracking-[0.06em] text-[#F2EFE8] sm:text-3xl">
            商品ギャラリー
          </h2>
          <p className="mt-4 text-sm text-[#B5B0A5]">
            横にスワイプ、タップで拡大表示できます。
          </p>
        </div>

        {/* Desktop counter */}
        <span className="hidden tabular-nums text-xs tracking-[0.12em] text-[#B5B0A5] md:inline">
          全 {items.length} 枚
        </span>
      </div>

      {/* Horizontal swipe on mobile, 3-column grid on desktop */}
      <div
        ref={scrollContainerRef}
        onScroll={handleScroll}
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8 md:mx-0 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:px-0"
      >
        {items.map((item, idx) => (
          <figure
            key={item.id}
            className="w-[84vw] max-w-[340px] shrink-0 snap-center md:w-auto md:max-w-none md:shrink"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(idx)}
              aria-label={`${item.caption}を拡大表示`}
              className="group block w-full bg-[#111114] p-4 text-left transition-colors hover:bg-[#17171B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A24A] sm:p-5"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#08080A]">
                <ResilientImage
                  src={item.src}
                  alt={item.alt}
                  fallbackLabel={item.caption}
                  className="h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                />
              </div>
            </button>

            {/* Caption strictly below image — no text overlaid on photo */}
            <figcaption className="mt-4 flex items-start justify-between gap-3 px-1">
              <div>
                <p className="text-sm font-medium tracking-[0.06em] text-[#F2EFE8]">
                  {item.caption}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#B5B0A5]">
                  {item.detail}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`${item.caption}を拡大`}
                className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center text-[#B5B0A5] transition-colors hover:text-[#F2EFE8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A24A]"
              >
                <ZoomIn className="h-4 w-4" aria-hidden="true" />
              </button>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Mobile swipe controls / pagination */}
      <div className="mt-6 flex items-center justify-between md:hidden">
        <div className="flex items-center gap-2" role="tablist" aria-label="画像切替">
          {items.map((item, idx) => {
            const isActive = idx === activeSlide;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`${item.caption}を表示`}
                onClick={() => scrollToSlide(idx)}
                className="flex min-h-[44px] min-w-[44px] items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A24A]"
              >
                <span
                  className={`block h-[2px] transition-all duration-200 ${
                    isActive ? 'w-7 bg-[#C8A24A]' : 'w-4 bg-[#F2EFE8]/30'
                  }`}
                />
              </button>
            );
          })}
        </div>

        <span className="tabular-nums text-xs tracking-[0.1em] text-[#B5B0A5]">
          {activeSlide + 1} / {items.length}
        </span>
      </div>

      {/* Fullscreen Lightbox */}
      {currentLightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${currentLightboxItem.caption} 拡大表示`}
          className="fixed inset-0 z-50 flex flex-col bg-[#08080A]/96 backdrop-blur-sm"
          onClick={closeLightbox}
        >
          {/* Top controls */}
          <div
            className="flex items-center justify-between px-4 py-3 sm:px-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3">
              <span className="tabular-nums text-xs tracking-[0.12em] text-[#B5B0A5]">
                {(lightboxIndex ?? 0) + 1} / {items.length}
              </span>
              <span aria-hidden="true" className="text-[#B5B0A5]/50">
                ·
              </span>
              <span className="text-sm font-medium text-[#F2EFE8]">
                {currentLightboxItem.caption}
              </span>
            </div>

            <button
              type="button"
              onClick={closeLightbox}
              aria-label="拡大表示を閉じる"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-[#F2EFE8] transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A24A]"
            >
              <X className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>

          {/* Image viewport */}
          <div
            className="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-4 sm:px-14"
            onClick={(e) => e.stopPropagation()}
          >
            <ResilientImage
              src={currentLightboxItem.src}
              alt={currentLightboxItem.alt}
              loading="eager"
              fallbackLabel={currentLightboxItem.caption}
              className="max-h-[75svh] w-auto max-w-full object-contain"
            />
          </div>

          {/* Bottom nav bar */}
          <div
            className="flex items-center justify-between border-t border-[#F2EFE8]/10 px-4 py-3 sm:px-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={showPrev}
              className="inline-flex min-h-[44px] items-center gap-2 px-3 text-sm text-[#F2EFE8] transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A24A]"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              <span>前へ</span>
            </button>

            <p className="hidden text-xs text-[#B5B0A5] sm:block">
              {currentLightboxItem.detail}
            </p>

            <button
              type="button"
              onClick={showNext}
              className="inline-flex min-h-[44px] items-center gap-2 px-3 text-sm text-[#F2EFE8] transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A24A]"
            >
              <span>次へ</span>
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
