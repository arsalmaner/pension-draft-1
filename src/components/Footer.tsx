import { CONTACT_INFO, NAV_ITEMS } from '../data/pensionData';
import { LogoMark } from './Logo';

interface FooterProps {
  onOpenLegal: (type: 'impressum' | 'datenschutz') => void;
}

export function Footer({ onOpenLegal }: FooterProps) {
  return (
    <footer className="bg-forest-green text-on-forest-green py-section-md">
      <div className="max-w-[1240px] mx-auto px-page-margin-mobile md:px-page-margin flex flex-col gap-gutter-xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-gutter-xl">
          {/* Brand & Short Description */}
          <div className="lg:col-span-4 flex flex-col gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <LogoMark strokeColor="#FFFFFF" size={26} />
              <span className="font-title text-title-lg text-on-forest-green">
                {CONTACT_INFO.brandName}
              </span>
            </div>
            <p className="font-body text-body-sm text-sage-green max-w-xs text-pretty">
              Saubere, ruhige und gut angebundene Pension &amp; Monteurzimmer für Handwerker, Techniker, Geschäftsreisende und Firmen.
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 flex flex-col gap-gutter-sm">
            <h3 className="font-label text-label-md text-on-forest-green">Navigation</h3>
            <ul className="flex flex-col gap-gutter-xs">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="font-body text-body-sm text-sage-green hover:text-on-forest-green transition-colors duration-state-change"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3 flex flex-col gap-gutter-sm">
            <h3 className="font-label text-label-md text-on-forest-green">Kontakt</h3>
            <ul className="flex flex-col gap-gutter-xs">
              <li className="font-body text-body-sm text-sage-green">
                {CONTACT_INFO.fullAddress}
              </li>
              <li>
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="font-body text-body-sm text-sage-green hover:text-on-forest-green transition-colors duration-state-change tabular-nums"
                >
                  Tel: {CONTACT_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-body-sm text-sage-green hover:text-on-forest-green transition-colors duration-state-change tabular-nums"
                >
                  WhatsApp: {CONTACT_INFO.whatsappDisplay}
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.emailHref}
                  className="font-body text-body-sm text-sage-green hover:text-on-forest-green transition-colors duration-state-change"
                >
                  {CONTACT_INFO.email}
                </a>
              </li>
            </ul>
          </div>

          {/* External Platforms & Legal */}
          <div className="lg:col-span-3 flex flex-col gap-gutter-sm">
            <h3 className="font-label text-label-md text-on-forest-green">
              Plattformen &amp; Rechtliches
            </h3>
            <ul className="flex flex-col gap-gutter-xs">
              <li>
                <a
                  href="https://www.booking.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-body-sm text-sage-green hover:text-on-forest-green transition-colors duration-state-change"
                >
                  Booking.com
                </a>
              </li>
              <li>
                <a
                  href="https://www.airbnb.de"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-body-sm text-sage-green hover:text-on-forest-green transition-colors duration-state-change"
                >
                  Airbnb
                </a>
              </li>
              <li>
                <a
                  href="https://www.kleinanzeigen.de"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-body-sm text-sage-green hover:text-on-forest-green transition-colors duration-state-change"
                >
                  Kleinanzeigen
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-gutter-lg border-t border-sage-green/20 flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
          <span className="font-body text-body-sm text-sage-green">
            © 2026 {CONTACT_INFO.brandName}. Alle Rechte vorbehalten.
          </span>
          <div className="flex items-center gap-gutter-lg">
            <button
              type="button"
              onClick={() => onOpenLegal('impressum')}
              className="font-body text-body-sm text-sage-green hover:text-on-forest-green transition-colors duration-state-change cursor-pointer"
            >
              Impressum
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('datenschutz')}
              className="font-body text-body-sm text-sage-green hover:text-on-forest-green transition-colors duration-state-change cursor-pointer"
            >
              Datenschutz
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
