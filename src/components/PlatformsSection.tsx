import { Icon } from './Icon';

interface PlatformsSectionProps {
  onRequestInquiry: () => void;
}

export function PlatformsSection({ onRequestInquiry }: PlatformsSectionProps) {
  return (
    <section id="plattformen" className="bg-warm-white py-section-md lg:py-section-lg">
      <div className="max-w-[1240px] mx-auto px-page-margin-mobile md:px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm text-center max-w-xl mx-auto">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-charcoal text-balance">
            Sie finden uns auch auf
          </h2>
          <p className="font-body text-body-lg text-muted-text text-pretty">
            Entdecken Sie unsere Unterkunft auf Ihrer bevorzugten Plattform oder kontaktieren Sie uns direkt.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {/* Booking.com */}
          <a
            href="https://www.booking.com"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-pure-white rounded-lg border border-border-subtle p-gutter-lg flex items-center justify-between gap-gutter-md hover:border-sage-green transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green group"
          >
            <div className="flex flex-col gap-gutter-xs">
              <div className="flex items-center gap-gutter-sm">
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                  <rect width="28" height="28" rx="6" fill="#003580" />
                  <path
                    d="M9 8H14.5C16.7 8 18 9.2 18 11C18 12.2 17.3 13.1 16.2 13.5C17.6 13.9 18.5 15 18.5 16.5C18.5 18.6 17 20 14.5 20H9V8ZM11.5 12.7H14C15 12.7 15.6 12.2 15.6 11.4C15.6 10.6 15 10.1 14 10.1H11.5V12.7ZM11.5 17.9H14.3C15.4 17.9 16 17.3 16 16.3C16 15.3 15.4 14.7 14.3 14.7H11.5V17.9Z"
                    fill="#FFFFFF"
                  />
                  <circle cx="20.5" cy="18.5" r="1.5" fill="#006CE4" />
                </svg>
                <span className="font-title text-title-lg text-charcoal">Booking.com</span>
              </div>
              <span className="font-body text-body-sm text-muted-text">
                Eintrag auf Booking.com ansehen
              </span>
            </div>
            <Icon
              name="north_east"
              className="text-muted-text group-hover:text-forest-green transition-colors duration-state-change shrink-0"
            />
          </a>

          {/* Airbnb */}
          <a
            href="https://www.airbnb.de"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-pure-white rounded-lg border border-border-subtle p-gutter-lg flex items-center justify-between gap-gutter-md hover:border-sage-green transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green group"
          >
            <div className="flex flex-col gap-gutter-xs">
              <div className="flex items-center gap-gutter-sm">
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                  <rect width="28" height="28" rx="6" fill="#FFF0F0" />
                  <path
                    d="M14 6.5C12.7 6.5 11.7 7.6 10.9 9.2L8.1 15.2C7.4 16.7 7.1 17.8 7.5 19C8 20.4 9.3 21.3 10.8 21.3C12 21.3 13 20.7 14 19.6C15 20.7 16 21.3 17.2 21.3C18.7 21.3 20 20.4 20.5 19C20.9 17.8 20.6 16.7 19.9 15.2L17.1 9.2C16.3 7.6 15.3 6.5 14 6.5ZM14 17.6C13.2 16.6 12.7 15.6 12.7 14.7C12.7 13.8 13.3 13.2 14 13.2C14.7 13.2 15.3 13.8 15.3 14.7C15.3 15.6 14.8 16.6 14 17.6Z"
                    stroke="#FF5A5F"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="font-title text-title-lg text-charcoal">Airbnb</span>
              </div>
              <span className="font-body text-body-sm text-muted-text">
                Inserat auf Airbnb öffnen
              </span>
            </div>
            <Icon
              name="north_east"
              className="text-muted-text group-hover:text-forest-green transition-colors duration-state-change shrink-0"
            />
          </a>

          {/* Kleinanzeigen */}
          <a
            href="https://www.kleinanzeigen.de"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-pure-white rounded-lg border border-border-subtle p-gutter-lg flex items-center justify-between gap-gutter-md hover:border-sage-green transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green group"
          >
            <div className="flex flex-col gap-gutter-xs">
              <div className="flex items-center gap-gutter-sm">
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                  <rect width="28" height="28" rx="6" fill="#F1F8E4" />
                  <path
                    d="M10 8V20M10 14L17 8M12.5 12L18 20"
                    stroke="#659A10"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="font-title text-title-lg text-charcoal">Kleinanzeigen</span>
              </div>
              <span className="font-body text-body-sm text-muted-text">
                Monteurzimmer-Anzeige ansehen
              </span>
            </div>
            <Icon
              name="north_east"
              className="text-muted-text group-hover:text-forest-green transition-colors duration-state-change shrink-0"
            />
          </a>
        </div>

        <div className="text-center">
          <button
            type="button"
            onClick={onRequestInquiry}
            className="inline-flex items-center gap-gutter-xs text-forest-green hover:text-forest-green-hover font-label text-label-lg transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green rounded-sm cursor-pointer group"
          >
            <span>Lieber direkt anfragen? Kontaktieren Sie uns</span>
            <Icon
              name="arrow_forward"
              className="text-title-md transition-transform duration-state-change group-hover:translate-x-0.5"
            />
          </button>
        </div>
      </div>
    </section>
  );
}
