import { CONTACT_INFO, LOCATION_HIGHLIGHTS } from '../data/pensionData';
import { Icon } from './Icon';

export function LocationSection() {
  return (
    <section
      id="lage"
      className="bg-pure-white py-section-md lg:py-section-lg border-t border-border-subtle"
    >
      <div className="max-w-[1240px] mx-auto px-page-margin-mobile md:px-page-margin grid grid-cols-1 lg:grid-cols-12 items-center gap-gutter-xl">
        {/* Stylized Map Card */}
        <div className="lg:col-span-6">
          <a
            href={CONTACT_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Karte für ${CONTACT_INFO.fullAddress} in Google Maps öffnen`}
            className="rounded-lg overflow-hidden border border-border-subtle bg-warm-beige aspect-[4/3] relative flex flex-col justify-between p-gutter-md sm:p-gutter-lg group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green"
          >
            {/* Stylized clean map vector background */}
            <svg
              viewBox="0 0 600 450"
              className="absolute inset-0 w-full h-full transition-transform duration-surface-enter group-hover:scale-[1.015]"
              preserveAspectRatio="xMidYMid slice"
              aria-hidden="true"
            >
              <rect width="600" height="450" fill="#EFECE6" />
              <path d="M0 110 L600 170" stroke="#FFFFFF" strokeWidth="14" />
              <path d="M0 290 L600 240" stroke="#FFFFFF" strokeWidth="10" />
              <path d="M180 0 L230 450" stroke="#FFFFFF" strokeWidth="12" />
              <path d="M430 0 L390 450" stroke="#FFFFFF" strokeWidth="18" />
              <path
                d="M430 0 L390 450"
                stroke="#DDE4DF"
                strokeWidth="2"
                strokeDasharray="6 6"
              />
              <rect x="60" y="150" width="90" height="70" rx="8" fill="#E4ECE2" />
              <rect x="460" y="60" width="110" height="90" rx="8" fill="#E4ECE2" />
              <circle cx="290" cy="215" r="24" fill="#23483C" fillOpacity="0.14" />
              <circle cx="290" cy="215" r="10" fill="#23483C" />
              <circle cx="290" cy="215" r="4" fill="#FFFFFF" />
            </svg>

            <div className="relative z-10 inline-flex items-center gap-gutter-xs bg-pure-white border border-border-subtle rounded-md px-gutter-md py-gutter-xs self-start">
              <Icon name="location_on" className="text-forest-green text-title-md" />
              <span className="font-label text-label-md text-charcoal">
                {CONTACT_INFO.fullAddress}
              </span>
            </div>

            <div className="relative z-10 flex items-center justify-between gap-gutter-sm bg-pure-white border border-border-subtle rounded-md px-gutter-md py-gutter-sm">
              <span className="font-body text-body-sm text-muted-text truncate">
                {CONTACT_INFO.highwayBadge}
              </span>
              <span className="font-label text-label-sm text-forest-green whitespace-nowrap shrink-0 group-hover:underline">
                Kartenansicht
              </span>
            </div>
          </a>
        </div>

        {/* Location Info */}
        <div className="lg:col-span-6 lg:pl-gutter-lg flex flex-col items-start gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm uppercase text-forest-green tracking-widest">
              LAGE &amp; ANFAHRT
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-charcoal text-balance">
              Gut gelegen. Einfach erreichbar.
            </h2>
            <p className="font-body text-body-lg text-muted-text">
              {CONTACT_INFO.fullAddress}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-gutter-md w-full">
            {LOCATION_HIGHLIGHTS.map((item) => (
              <div key={item.title} className="flex items-start gap-gutter-md">
                <Icon
                  name={item.icon}
                  className="text-forest-green text-title-lg shrink-0 mt-0.5"
                />
                <div>
                  <h3 className="font-title text-title-md text-charcoal">{item.title}</h3>
                  <p className="font-body text-body-sm text-muted-text text-pretty">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <a
            href={CONTACT_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-md bg-forest-green text-on-forest-green hover:bg-forest-green-hover transition-colors duration-state-change whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green focus-visible:ring-offset-2"
          >
            <Icon name="directions" className="text-title-md" />
            <span className="font-label text-label-lg">Route planen</span>
          </a>
        </div>
      </div>
    </section>
  );
}
