import { CONTACT_INFO, HERO_BENEFITS, IMAGES } from '../data/pensionData';
import { Icon } from './Icon';
import { ImageWithFallback } from './ImageWithFallback';

interface HeroSectionProps {
  onRequestInquiry: () => void;
}

export function HeroSection({ onRequestInquiry }: HeroSectionProps) {
  return (
    <section id="startseite" className="bg-warm-white py-section-sm md:py-section-md lg:py-section-lg">
      <div className="max-w-[1240px] mx-auto px-page-margin-mobile md:px-page-margin grid grid-cols-1 lg:grid-cols-12 items-center gap-gutter-xl">
        {/* Left ~45% (5 cols) */}
        <div className="lg:col-span-5 flex flex-col items-start gap-gutter-lg">
          <div className="flex flex-col gap-gutter-md">
            <span className="font-label text-label-sm uppercase text-forest-green tracking-widest">
              {CONTACT_INFO.tagline}
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-charcoal text-balance">
              Einfach ankommen.
              <br />
              Wohlfühlen. Ausruhen.
            </h1>
            <p className="font-body text-body-lg text-muted-text text-pretty max-w-prose">
              Saubere und komfortable Zimmer für Monteure, Geschäftsreisende und Firmen – für kurze und längere Aufenthalte.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md">
            <button
              type="button"
              onClick={onRequestInquiry}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-md bg-forest-green text-on-forest-green hover:bg-forest-green-hover transition-colors duration-state-change whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green focus-visible:ring-offset-2 cursor-pointer"
            >
              <span className="font-label text-label-lg">Jetzt anfragen</span>
            </button>
            <a
              href="#zimmer"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-md bg-pure-white text-forest-green border border-border-subtle hover:bg-sage-tint transition-colors duration-state-change whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green focus-visible:ring-offset-2"
            >
              <span className="font-label text-label-lg">Zimmer entdecken</span>
            </a>
          </div>

          {/* Practical Benefits Row */}
          <div className="pt-gutter-md border-t border-border-subtle w-full flex flex-wrap items-center gap-x-gutter-lg gap-y-gutter-sm">
            {HERO_BENEFITS.map((benefit) => (
              <div key={benefit.label} className="flex items-center gap-gutter-xs text-muted-text">
                <Icon name={benefit.icon} className="text-forest-green text-title-md" />
                <span className="font-body text-body-sm text-charcoal whitespace-nowrap">
                  {benefit.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right ~55% (7 cols) */}
        <div className="lg:col-span-7">
          <div className="rounded-lg overflow-hidden border border-border-subtle bg-warm-beige aspect-[4/3]">
            <ImageWithFallback
              src={IMAGES.heroGuestRoom}
              alt="Helles, sauberes Gästezimmer in der Pension Lindenhof mit Holzmöbeln und weißer Bettwäsche"
              className="w-full h-full object-cover"
              fallbackIcon="bed"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
