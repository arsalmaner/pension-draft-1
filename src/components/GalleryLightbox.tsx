import { useEffect } from 'react';
import { GALLERY_ITEMS } from '../data/pensionData';
import { Icon } from './Icon';
import { ImageWithFallback } from './ImageWithFallback';

interface GalleryLightboxProps {
  currentIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function GalleryLightbox({
  currentIndex,
  onClose,
  onChangeIndex,
}: GalleryLightboxProps) {
  const isOpen = currentIndex !== null;

  useEffect(() => {
    if (!isOpen || currentIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        onChangeIndex((currentIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
      } else if (e.key === 'ArrowRight') {
        onChangeIndex((currentIndex + 1) % GALLERY_ITEMS.length);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, currentIndex, onClose, onChangeIndex]);

  if (!isOpen || currentIndex === null) return null;

  const currentItem = GALLERY_ITEMS[currentIndex];
  const handlePrev = () =>
    onChangeIndex((currentIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
  const handleNext = () =>
    onChangeIndex((currentIndex + 1) % GALLERY_ITEMS.length);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Bildergalerie"
      className="fixed inset-0 z-50 bg-charcoal/90 flex flex-col items-center justify-center p-gutter-md sm:p-gutter-xl animate-modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Galerie schließen"
        className="absolute top-4 right-4 sm:top-6 sm:right-6 w-11 h-11 rounded-md bg-pure-white text-charcoal flex items-center justify-center hover:bg-warm-beige transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white cursor-pointer z-10"
      >
        <Icon name="close" className="text-title-lg" />
      </button>

      <div className="w-full max-w-5xl flex items-center justify-center gap-gutter-sm sm:gap-gutter-md">
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Vorheriges Bild"
          className="w-11 h-11 rounded-md bg-pure-white text-charcoal flex items-center justify-center hover:bg-warm-beige transition-colors duration-state-change shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white cursor-pointer"
        >
          <Icon name="chevron_left" className="text-title-lg" />
        </button>

        <div className="flex-1 max-w-4xl flex flex-col items-center gap-gutter-md animate-modal-panel">
          <div className="w-full flex items-center justify-center overflow-hidden rounded-lg bg-charcoal/40">
            <ImageWithFallback
              src={currentItem.src}
              alt={currentItem.caption}
              className="max-h-[68vh] w-auto max-w-full rounded-lg object-contain"
              fallbackIcon="photo_camera"
            />
          </div>
          <p className="font-body text-body-md text-pure-white text-center tabular-nums">
            {currentItem.caption} ({currentIndex + 1} / {GALLERY_ITEMS.length})
          </p>
        </div>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Nächstes Bild"
          className="w-11 h-11 rounded-md bg-pure-white text-charcoal flex items-center justify-center hover:bg-warm-beige transition-colors duration-state-change shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white cursor-pointer"
        >
          <Icon name="chevron_right" className="text-title-lg" />
        </button>
      </div>

      {/* Thumbnail Strip */}
      <div className="mt-gutter-lg flex items-center gap-gutter-sm overflow-x-auto max-w-full pb-1">
        {GALLERY_ITEMS.map((item, idx) => {
          const isActive = idx === currentIndex;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onChangeIndex(idx)}
              aria-label={`Bild ${idx + 1}: ${item.caption}`}
              className={`w-16 h-12 rounded-sm overflow-hidden shrink-0 border-2 transition-all duration-state-change cursor-pointer ${
                isActive
                  ? 'border-pure-white opacity-100'
                  : 'border-transparent opacity-55 hover:opacity-90'
              }`}
            >
              <ImageWithFallback
                src={item.src}
                alt={item.alt}
                className="w-full h-full object-cover"
                fallbackIcon="photo"
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
