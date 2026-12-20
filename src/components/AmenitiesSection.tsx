import { AMENITIES } from '../data/pensionData';
import { Icon } from './Icon';

export function AmenitiesSection() {
  return (
    <section
      id="ausstattung"
      className="bg-warm-beige py-section-md lg:py-section-lg border-y border-border-warm"
    >
      <div className="max-w-[1240px] mx-auto px-page-margin-mobile md:px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm max-w-2xl">
          <span className="font-label text-label-sm uppercase text-forest-green tracking-widest">
            AUSSTATTUNG
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-charcoal text-balance">
            Alles, was Sie brauchen
          </h2>
          <p className="font-body text-body-lg text-muted-text text-pretty">
            Durchdachte Ausstattung für einen unkomplizierten Arbeitsalltag und erholsame Abende.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-gutter-xl gap-y-gutter-xl pt-gutter-sm">
          {AMENITIES.map((amenity) => (
            <div key={amenity.title} className="flex flex-col gap-gutter-sm">
              <Icon name={amenity.icon} className="text-forest-green text-headline-md" />
              <h3 className="font-title text-title-md text-charcoal">{amenity.title}</h3>
              <p className="font-body text-body-sm text-muted-text">{amenity.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
