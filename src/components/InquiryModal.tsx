import { useState, useEffect, type FormEvent } from 'react';
import { CONTACT_INFO, ROOMS } from '../data/pensionData';
import { Icon } from './Icon';

interface InquiryModalProps {
  isOpen: boolean;
  initialRoomId?: string;
  onClose: () => void;
}

interface InquiryFormState {
  roomType: string;
  checkIn: string;
  checkOut: string;
  guests: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  dates?: string;
}

export function InquiryModal({ isOpen, initialRoomId, onClose }: InquiryModalProps) {
  const [form, setForm] = useState<InquiryFormState>({
    roomType: initialRoomId || 'einzelzimmer',
    checkIn: '',
    checkOut: '',
    guests: '1',
    name: '',
    company: '',
    email: '',
    phone: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setForm((prev) => ({
        ...prev,
        roomType: initialRoomId || prev.roomType || 'einzelzimmer',
        guests:
          initialRoomId === 'mehrbettzimmer'
            ? '3'
            : initialRoomId === 'doppelzimmer'
              ? '2'
              : initialRoomId === 'einzelzimmer'
                ? '1'
                : prev.guests,
      }));
      setErrors({});
      setSubmitted(false);
    }
  }, [isOpen, initialRoomId]);

  useEffect(() => {
    if (!isOpen) return;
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
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const selectedRoomLabel =
    ROOMS.find((r) => r.id === form.roomType)?.title || 'Mehrere Zimmer / Team';

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim()) {
      nextErrors.name = 'Bitte geben Sie Ihren Namen an.';
    }
    if (!form.email.trim()) {
      nextErrors.email = 'Bitte geben Sie Ihre E-Mail-Adresse an.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Bitte prüfen Sie das E-Mail-Format.';
    }
    if (form.checkIn && form.checkOut && form.checkOut < form.checkIn) {
      nextErrors.dates = 'Das Abreisedatum muss nach dem Anreisedatum liegen.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const composeInquiryText = () => {
    const lines = [
      `Anfrage Pension Lindenhof`,
      `Zimmer: ${selectedRoomLabel}`,
      `Personen: ${form.guests}`,
      form.checkIn ? `Anreise: ${form.checkIn}` : null,
      form.checkOut ? `Abreise: ${form.checkOut}` : null,
      `Name: ${form.name}`,
      form.company ? `Firma: ${form.company}` : null,
      `E-Mail: ${form.email}`,
      form.phone ? `Telefon: ${form.phone}` : null,
      form.message ? `\nNachricht:\n${form.message}` : null,
    ].filter(Boolean);
    return lines.join('\n');
  };

  const mailtoUrl = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
    `Zimmeranfrage: ${selectedRoomLabel} (${form.guests} Pers.)`
  )}&body=${encodeURIComponent(composeInquiryText())}`;

  const whatsappUrl = `${CONTACT_INFO.whatsappHref}?text=${encodeURIComponent(
    composeInquiryText()
  )}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
      className="fixed inset-0 z-50 bg-charcoal/60 flex items-center justify-center p-gutter-md animate-modal-backdrop overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="bg-pure-white rounded-lg border border-border-subtle w-full max-w-xl overflow-hidden animate-modal-panel my-auto">
        {/* Header */}
        <div className="px-gutter-lg py-gutter-md bg-sage-tint border-b border-border-subtle flex items-center justify-between gap-gutter-md">
          <div>
            <span className="font-label text-label-sm uppercase text-forest-green tracking-widest block">
              DIREKT ANFRAGEN
            </span>
            <h2
              id="inquiry-modal-title"
              className="font-headline text-headline-md text-charcoal"
            >
              Unverbindliche Zimmeranfrage
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Anfrageformular schließen"
            className="w-10 h-10 rounded-md bg-pure-white border border-border-subtle text-charcoal flex items-center justify-center hover:bg-warm-white transition-colors cursor-pointer shrink-0"
          >
            <Icon name="close" className="text-title-md" />
          </button>
        </div>

        {/* Body */}
        {submitted ? (
          <div className="p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-lg">
            <div className="flex items-start gap-gutter-md">
              <div className="w-11 h-11 rounded-md bg-sage-tint text-forest-green flex items-center justify-center shrink-0">
                <Icon name="check_circle" className="text-headline-md" />
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-lg text-charcoal">
                  Ihre Anfrage wurde vorbereitet
                </h3>
                <p className="font-body text-body-md text-muted-text text-pretty">
                  Vielen Dank, {form.name}. Sie können Ihre Angaben jetzt direkt per E-Mail oder WhatsApp an unser Haus übermitteln – wir melden uns schnellstmöglich mit einem passenden Angebot.
                </p>
              </div>
            </div>

            <div className="bg-warm-white rounded-md border border-border-subtle p-gutter-md flex flex-col gap-gutter-xs font-body text-body-sm text-charcoal">
              <div className="flex justify-between gap-gutter-md">
                <span className="text-muted-text">Zimmerkategorie</span>
                <span className="font-semibold">{selectedRoomLabel}</span>
              </div>
              <div className="flex justify-between gap-gutter-md">
                <span className="text-muted-text">Anzahl Personen</span>
                <span className="font-semibold tabular-nums">{form.guests}</span>
              </div>
              {(form.checkIn || form.checkOut) && (
                <div className="flex justify-between gap-gutter-md">
                  <span className="text-muted-text">Zeitraum</span>
                  <span className="font-semibold tabular-nums">
                    {form.checkIn || 'offen'} – {form.checkOut || 'offen'}
                  </span>
                </div>
              )}
              <div className="flex justify-between gap-gutter-md">
                <span className="text-muted-text">E-Mail</span>
                <span className="font-semibold truncate">{form.email}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-sm">
              <a
                href={mailtoUrl}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-md bg-forest-green text-on-forest-green hover:bg-forest-green-hover transition-colors flex-1 min-w-[180px]"
              >
                <Icon name="mail" className="text-title-md" />
                <span className="font-label text-label-lg whitespace-nowrap">
                  Per E-Mail senden
                </span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-md bg-pure-white text-forest-green border border-border-subtle hover:bg-sage-tint transition-colors flex-1 min-w-[180px]"
              >
                <Icon name="chat" className="text-title-md" />
                <span className="font-label text-label-lg whitespace-nowrap">
                  Per WhatsApp senden
                </span>
              </a>
            </div>

            <div className="flex items-center justify-between pt-gutter-sm border-t border-border-subtle">
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="font-label text-label-md text-muted-text hover:text-forest-green transition-colors cursor-pointer"
              >
                Angaben bearbeiten
              </button>
              <button
                type="button"
                onClick={onClose}
                className="font-label text-label-md text-charcoal hover:text-forest-green transition-colors cursor-pointer"
              >
                Schließen
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="p-gutter-lg flex flex-col gap-gutter-md">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-charcoal">Zimmerkategorie</span>
                <select
                  value={form.roomType}
                  onChange={(e) => setForm((prev) => ({ ...prev, roomType: e.target.value }))}
                  className="w-full rounded-sm border border-border-subtle bg-pure-white px-3 py-2.5 font-body text-body-md text-charcoal focus:border-forest-green focus:outline-none focus:ring-2 focus:ring-forest-green/20"
                >
                  {ROOMS.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.title} ({r.capacityLabel})
                    </option>
                  ))}
                  <option value="team">Mehrere Zimmer / Team</option>
                </select>
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-charcoal">Anzahl Personen</span>
                <input
                  type="number"
                  min={1}
                  max={25}
                  value={form.guests}
                  onChange={(e) => setForm((prev) => ({ ...prev, guests: e.target.value }))}
                  className="w-full rounded-sm border border-border-subtle bg-pure-white px-3 py-2.5 font-body text-body-md text-charcoal tabular-nums focus:border-forest-green focus:outline-none focus:ring-2 focus:ring-forest-green/20"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-charcoal">Anreise (optional)</span>
                <input
                  type="date"
                  value={form.checkIn}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, checkIn: e.target.value }));
                    setErrors((prev) => ({ ...prev, dates: undefined }));
                  }}
                  className="w-full rounded-sm border border-border-subtle bg-pure-white px-3 py-2.5 font-body text-body-md text-charcoal tabular-nums focus:border-forest-green focus:outline-none focus:ring-2 focus:ring-forest-green/20"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-charcoal">Abreise (optional)</span>
                <input
                  type="date"
                  value={form.checkOut}
                  min={form.checkIn || undefined}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, checkOut: e.target.value }));
                    setErrors((prev) => ({ ...prev, dates: undefined }));
                  }}
                  className="w-full rounded-sm border border-border-subtle bg-pure-white px-3 py-2.5 font-body text-body-md text-charcoal tabular-nums focus:border-forest-green focus:outline-none focus:ring-2 focus:ring-forest-green/20"
                />
              </label>
            </div>
            {errors.dates && (
              <p className="font-body text-body-sm text-red-700 -mt-2 flex items-center gap-1">
                <Icon name="error" className="text-[16px]" />
                {errors.dates}
              </p>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-charcoal">Name *</span>
                <input
                  type="text"
                  required
                  placeholder="Max Mustermann"
                  value={form.name}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, name: e.target.value }));
                    setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  className={`w-full rounded-sm border bg-pure-white px-3 py-2.5 font-body text-body-md text-charcoal focus:outline-none focus:ring-2 ${
                    errors.name
                      ? 'border-red-600 focus:border-red-600 focus:ring-red-600/20'
                      : 'border-border-subtle focus:border-forest-green focus:ring-forest-green/20'
                  }`}
                />
                {errors.name && (
                  <span className="font-body text-body-sm text-red-700 flex items-center gap-1">
                    <Icon name="error" className="text-[16px]" />
                    {errors.name}
                  </span>
                )}
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-charcoal">Firma (optional)</span>
                <input
                  type="text"
                  placeholder="Muster GmbH"
                  value={form.company}
                  onChange={(e) => setForm((prev) => ({ ...prev, company: e.target.value }))}
                  className="w-full rounded-sm border border-border-subtle bg-pure-white px-3 py-2.5 font-body text-body-md text-charcoal focus:border-forest-green focus:outline-none focus:ring-2 focus:ring-forest-green/20"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-charcoal">E-Mail *</span>
                <input
                  type="email"
                  required
                  placeholder="name@example.com"
                  value={form.email}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, email: e.target.value }));
                    setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  className={`w-full rounded-sm border bg-pure-white px-3 py-2.5 font-body text-body-md text-charcoal focus:outline-none focus:ring-2 ${
                    errors.email
                      ? 'border-red-600 focus:border-red-600 focus:ring-red-600/20'
                      : 'border-border-subtle focus:border-forest-green focus:ring-forest-green/20'
                  }`}
                />
                {errors.email && (
                  <span className="font-body text-body-sm text-red-700 flex items-center gap-1">
                    <Icon name="error" className="text-[16px]" />
                    {errors.email}
                  </span>
                )}
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-charcoal">Telefon (optional)</span>
                <input
                  type="tel"
                  placeholder="+4911111111111"
                  value={form.phone}
                  onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                  className="w-full rounded-sm border border-border-subtle bg-pure-white px-3 py-2.5 font-body text-body-md text-charcoal tabular-nums focus:border-forest-green focus:outline-none focus:ring-2 focus:ring-forest-green/20"
                />
              </label>
            </div>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-charcoal">
                Nachricht / besondere Wünsche (optional)
              </span>
              <textarea
                rows={3}
                placeholder="z. B. Parkplatz für Transporter, Langzeitaufenthalt, Anreisezeit..."
                value={form.message}
                onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                className="w-full rounded-sm border border-border-subtle bg-pure-white px-3 py-2.5 font-body text-body-md text-charcoal focus:border-forest-green focus:outline-none focus:ring-2 focus:ring-forest-green/20 resize-y"
              />
            </label>

            <div className="pt-gutter-sm flex flex-wrap items-center justify-between gap-gutter-md">
              <span className="font-body text-body-sm text-muted-text">
                Oder direkt anrufen:{' '}
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="text-forest-green font-semibold hover:underline tabular-nums"
                >
                  {CONTACT_INFO.phoneDisplay}
                </a>
              </span>

              <div className="flex items-center gap-gutter-sm">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-gutter-md py-gutter-sm rounded-md border border-border-subtle bg-pure-white text-charcoal hover:bg-warm-white transition-colors font-label text-label-lg cursor-pointer"
                >
                  Abbrechen
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-md bg-forest-green text-on-forest-green hover:bg-forest-green-hover transition-colors font-label text-label-lg cursor-pointer"
                >
                  <span>Anfrage prüfen</span>
                  <Icon name="arrow_forward" className="text-title-md" />
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
