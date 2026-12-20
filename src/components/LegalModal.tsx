import { useEffect } from 'react';
import { CONTACT_INFO } from '../data/pensionData';
import { Icon } from './Icon';

interface LegalModalProps {
  type: 'impressum' | 'datenschutz' | null;
  onClose: () => void;
}

export function LegalModal({ type, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!type) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [type, onClose]);

  if (!type) return null;

  const isImpressum = type === 'impressum';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 bg-charcoal/60 flex items-center justify-center p-gutter-md animate-modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="bg-pure-white rounded-lg border border-border-subtle w-full max-w-2xl max-h-[85vh] flex flex-col overflow-hidden animate-modal-panel">
        <div className="px-gutter-lg py-gutter-md bg-warm-white border-b border-border-subtle flex items-center justify-between gap-gutter-md shrink-0">
          <h2 id="legal-modal-title" className="font-headline text-headline-md text-charcoal">
            {isImpressum ? 'Impressum' : 'Datenschutzerklärung'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fenster schließen"
            className="w-10 h-10 rounded-md bg-pure-white border border-border-subtle text-charcoal flex items-center justify-center hover:bg-sage-tint transition-colors cursor-pointer shrink-0"
          >
            <Icon name="close" className="text-title-md" />
          </button>
        </div>

        <div className="p-gutter-lg overflow-y-auto flex flex-col gap-gutter-md font-body text-body-md text-muted-text">
          {isImpressum ? (
            <>
              <div>
                <h3 className="font-title text-title-md text-charcoal mb-1">
                  Angaben gemäß § 5 TMG
                </h3>
                <p>
                  {CONTACT_INFO.brandName}
                  <br />
                  {CONTACT_INFO.street}
                  <br />
                  {CONTACT_INFO.zipCity}
                </p>
              </div>
              <div>
                <h3 className="font-title text-title-md text-charcoal mb-1">Kontakt</h3>
                <p className="tabular-nums">
                  Telefon: {CONTACT_INFO.phoneDisplay}
                  <br />
                  WhatsApp: {CONTACT_INFO.whatsappDisplay}
                  <br />
                  E-Mail: {CONTACT_INFO.email}
                </p>
              </div>
              <div>
                <h3 className="font-title text-title-md text-charcoal mb-1">
                  Haftung für Inhalte
                </h3>
                <p>
                  Als Diensteanbieter sind wir für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den allgemeinen Gesetzen bleiben hiervon unberührt.
                </p>
              </div>
              <div>
                <h3 className="font-title text-title-md text-charcoal mb-1">
                  Haftung für Links
                </h3>
                <p>
                  Unser Angebot enthält Links zu externen Websites Dritter (Booking.com, Airbnb, Kleinanzeigen, Google Maps), auf deren Inhalte wir keinen Einfluss haben. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber verantwortlich.
                </p>
              </div>
            </>
          ) : (
            <>
              <div>
                <h3 className="font-title text-title-md text-charcoal mb-1">
                  1. Verantwortliche Stelle
                </h3>
                <p>
                  {CONTACT_INFO.brandName}, {CONTACT_INFO.fullAddress}, E-Mail:{' '}
                  {CONTACT_INFO.email}.
                </p>
              </div>
              <div>
                <h3 className="font-title text-title-md text-charcoal mb-1">
                  2. Datenverarbeitung bei Anfragen
                </h3>
                <p>
                  Wenn Sie uns per Telefon, WhatsApp oder E-Mail kontaktieren, werden Ihre Angaben inklusive der von Ihnen angegebenen Kontaktdaten zwecks Bearbeitung Ihrer Buchungsanfrage und für den Fall von Anschlussfragen gespeichert. Eine Weitergabe an Dritte erfolgt nicht ohne Ihre Einwilligung.
                </p>
              </div>
              <div>
                <h3 className="font-title text-title-md text-charcoal mb-1">
                  3. Externe Dienste und Verlinkungen
                </h3>
                <p>
                  Diese Website verlinkt auf externe Buchungsportale sowie Google Maps zur Routenplanung. Beim Anklicken dieser Links gelten die jeweiligen Datenschutzbestimmungen des entsprechenden Anbieters.
                </p>
              </div>
              <div>
                <h3 className="font-title text-title-md text-charcoal mb-1">4. Ihre Rechte</h3>
                <p>
                  Sie haben jederzeit das Recht auf unentgeltliche Auskunft über Ihre gespeicherten personenbezogenen Daten, deren Herkunft und Empfänger sowie auf Berichtigung oder Löschung dieser Daten.
                </p>
              </div>
            </>
          )}
        </div>

        <div className="px-gutter-lg py-gutter-md bg-warm-white border-t border-border-subtle flex justify-end shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-gutter-lg py-gutter-sm rounded-md bg-forest-green text-on-forest-green hover:bg-forest-green-hover transition-colors font-label text-label-lg cursor-pointer"
          >
            Schließen
          </button>
        </div>
      </div>
    </div>
  );
}
