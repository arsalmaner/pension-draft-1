import { useState } from 'react';
import { CONTACT_INFO } from '../data/pensionData';
import { Icon } from './Icon';

interface ContactSectionProps {
  onOpenInquiry: () => void;
}

export function ContactSection({ onOpenInquiry }: ContactSectionProps) {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleCopy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === label ? null : prev));
      }, 2000);
    } catch {
      // Fallback silently if clipboard API is unavailable
    }
  };

  return (
    <section
      id="kontakt"
      className="bg-sage-tint py-section-md lg:py-section-lg border-t border-border-subtle"
    >
      <div className="max-w-[1240px] mx-auto px-page-margin-mobile md:px-page-margin grid grid-cols-1 lg:grid-cols-12 items-center gap-gutter-xl">
        <div className="lg:col-span-6 flex flex-col gap-gutter-md">
          <span className="font-label text-label-sm uppercase text-forest-green tracking-widest">
            DIREKT ANFRAGEN
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-charcoal text-balance">
            Wir freuen uns auf Ihre Anfrage
          </h2>
          <p className="font-body text-body-lg text-muted-text text-pretty max-w-prose">
            Sie suchen eine Unterkunft für sich oder Ihr Team? Kontaktieren Sie uns für ein individuelles Angebot.
          </p>

          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
            <a
              href={CONTACT_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-md bg-forest-green text-on-forest-green hover:bg-forest-green-hover transition-colors duration-state-change whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green focus-visible:ring-offset-2"
            >
              <Icon name="call" className="text-title-md" />
              <span className="font-label text-label-lg">Jetzt anrufen</span>
            </a>
            <a
              href={CONTACT_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-md bg-pure-white text-forest-green border border-border-subtle hover:bg-warm-white transition-colors duration-state-change whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green"
            >
              <Icon name="chat" className="text-title-md" />
              <span className="font-label text-label-lg">WhatsApp schreiben</span>
            </a>
            <button
              type="button"
              onClick={onOpenInquiry}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-md bg-pure-white text-forest-green border border-border-subtle hover:bg-warm-white transition-colors duration-state-change whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green cursor-pointer"
            >
              <Icon name="mail" className="text-title-md" />
              <span className="font-label text-label-lg">E-Mail senden</span>
            </button>
          </div>
        </div>

        {/* Direct Contact Details Card */}
        <div className="lg:col-span-6">
          <div className="bg-pure-white rounded-lg border border-border-subtle p-gutter-lg sm:p-gutter-xl grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
            {/* Telefon */}
            <div className="flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between gap-gutter-xs text-forest-green">
                <div className="flex items-center gap-gutter-xs">
                  <Icon name="call" className="text-title-md" />
                  <span className="font-label text-label-md">Telefon</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('phone', CONTACT_INFO.phoneDisplay)}
                  aria-label="Telefonnummer kopieren"
                  className="text-muted-text hover:text-forest-green transition-colors text-label-sm inline-flex items-center gap-1 cursor-pointer"
                >
                  <Icon name={copiedField === 'phone' ? 'check' : 'content_copy'} className="text-[16px]" />
                  {copiedField === 'phone' && <span>Kopiert</span>}
                </button>
              </div>
              <a
                href={CONTACT_INFO.phoneHref}
                className="font-title text-title-md text-charcoal hover:text-forest-green transition-colors tabular-nums"
              >
                {CONTACT_INFO.phoneDisplay}
              </a>
              <span className="font-body text-body-sm text-muted-text">
                {CONTACT_INFO.phoneHours}
              </span>
            </div>

            {/* WhatsApp */}
            <div className="flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between gap-gutter-xs text-forest-green">
                <div className="flex items-center gap-gutter-xs">
                  <Icon name="chat" className="text-title-md" />
                  <span className="font-label text-label-md">WhatsApp</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('whatsapp', CONTACT_INFO.whatsappDisplay)}
                  aria-label="WhatsApp-Nummer kopieren"
                  className="text-muted-text hover:text-forest-green transition-colors text-label-sm inline-flex items-center gap-1 cursor-pointer"
                >
                  <Icon
                    name={copiedField === 'whatsapp' ? 'check' : 'content_copy'}
                    className="text-[16px]"
                  />
                  {copiedField === 'whatsapp' && <span>Kopiert</span>}
                </button>
              </div>
              <a
                href={CONTACT_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-title text-title-md text-charcoal hover:text-forest-green transition-colors tabular-nums"
              >
                {CONTACT_INFO.whatsappDisplay}
              </a>
              <span className="font-body text-body-sm text-muted-text">
                {CONTACT_INFO.whatsappNote}
              </span>
            </div>

            {/* E-Mail */}
            <div className="flex flex-col gap-gutter-xs min-w-0">
              <div className="flex items-center justify-between gap-gutter-xs text-forest-green">
                <div className="flex items-center gap-gutter-xs">
                  <Icon name="mail" className="text-title-md" />
                  <span className="font-label text-label-md">E-Mail</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('email', CONTACT_INFO.email)}
                  aria-label="E-Mail-Adresse kopieren"
                  className="text-muted-text hover:text-forest-green transition-colors text-label-sm inline-flex items-center gap-1 cursor-pointer"
                >
                  <Icon name={copiedField === 'email' ? 'check' : 'content_copy'} className="text-[16px]" />
                  {copiedField === 'email' && <span>Kopiert</span>}
                </button>
              </div>
              <a
                href={CONTACT_INFO.emailHref}
                className="font-label text-label-lg text-charcoal hover:text-forest-green transition-colors truncate"
              >
                {CONTACT_INFO.email}
              </a>
              <span className="font-body text-body-sm text-muted-text">
                {CONTACT_INFO.emailNote}
              </span>
            </div>

            {/* Adresse */}
            <div className="flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between gap-gutter-xs text-forest-green">
                <div className="flex items-center gap-gutter-xs">
                  <Icon name="location_on" className="text-title-md" />
                  <span className="font-label text-label-md">Adresse</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('address', CONTACT_INFO.fullAddress)}
                  aria-label="Adresse kopieren"
                  className="text-muted-text hover:text-forest-green transition-colors text-label-sm inline-flex items-center gap-1 cursor-pointer"
                >
                  <Icon
                    name={copiedField === 'address' ? 'check' : 'content_copy'}
                    className="text-[16px]"
                  />
                  {copiedField === 'address' && <span>Kopiert</span>}
                </button>
              </div>
              <span className="font-label text-label-lg text-charcoal">
                {CONTACT_INFO.street}
              </span>
              <span className="font-body text-body-sm text-muted-text">
                {CONTACT_INFO.zipCity}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
