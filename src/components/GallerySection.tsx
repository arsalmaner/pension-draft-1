import { GALLERY_ITEMS } from '../data/pensionData';
import { ImageWithFallback } from './ImageWithFallback';

interface GallerySectionProps {
  onOpenLightbox: (index: number) => void;
}

export function GallerySection({ onOpenLightbox }: GallerySectionProps) {
  return (
    <section
      id="galerie"
      className="bg-pure-white py-section-md lg:py-section-lg border-b border-border-subtle"
    >
      <div className="max-w-[1240px] mx-auto px-page-margin-mobile md:px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm max-w-xl">
            <span className="font-label text-label-sm uppercase text-forest-green tracking-widest">
              GALERIE
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-charcoal text-balance">
              Einblicke in unsere Pension
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onOpenLightbox(0)}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-md bg-pure-white text-forest-green border border-border-subtle hover:bg-sage-tint transition-colors duration-state-change whitespace-nowrap shrink-0 self-start sm:self-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green cursor-pointer"
          >
            <span className="font-label text-label-lg">Alle Bilder ansehen</span>
          </button>
        </div>

        {/* Editorial Asymmetric Grid (7 images) */}
        <div className="grid grid-cols-12 gap-gutter-md">
          {GALLERY_ITEMS.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onOpenLightbox(index)}
              aria-label={`Bild öffnen: ${item.caption}`}
              className={`${item.gridClass} ${item.aspectClass} rounded-lg overflow-hidden border border-border-subtle bg-warm-beige group relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green cursor-pointer text-left`}
            >
              <ImageWithFallback
                src={item.src}
                alt={item.alt}
                className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter"
                fallbackIcon="photo_camera"
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
