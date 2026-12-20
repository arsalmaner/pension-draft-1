import { ABOUT_HIGHLIGHTS, IMAGES } from '../data/pensionData';
import { Icon } from './Icon';
import { ImageWithFallback } from './ImageWithFallback';

export function AboutSection() {
  return (
    <section
      id="ueber-uns"
      className="bg-pure-white py-section-md lg:py-section-lg border-y border-border-subtle"
    >
      <div className="max-w-[1240px] mx-auto px-page-margin-mobile md:px-page-margin grid grid-cols-1 lg:grid-cols-12 items-center gap-gutter-xl">
        <div className="lg:col-span-6">
          <div className="rounded-lg overflow-hidden border border-border-subtle bg-warm-beige aspect-[4/3]">
            <ImageWithFallback
              src={IMAGES.exteriorBuilding}
              alt="Außenansicht der Pension Lindenhof mit gepflegter Fassade und ruhigem Eingangsbereich"
              className="w-full h-full object-cover"
              fallbackIcon="apartment"
            />
          </div>
        </div>

        <div className="lg:col-span-6 lg:pl-gutter-xl flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-md">
            <span className="font-label text-label-sm uppercase text-forest-green tracking-widest">
              ÜBER UNS
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-charcoal text-balance">
              Ihre Unterkunft auf Zeit
            </h2>
            <p className="font-body text-body-lg text-muted-text text-pretty max-w-prose">
              Ob für wenige Nächte oder mehrere Wochen – unsere Pension bietet Ihnen eine unkomplizierte und gemütliche Unterkunft mit allem, was Sie für einen angenehmen Aufenthalt benötigen.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-gutter-md pt-gutter-sm">
            {ABOUT_HIGHLIGHTS.map((item) => (
              <div key={item.title} className="flex items-start gap-gutter-md">
                <Icon
                  name={item.icon}
                  className="text-forest-green text-headline-md shrink-0 mt-0.5"
                />
                <div>
                  <h3 className="font-title text-title-md text-charcoal">{item.title}</h3>
                  <p className="font-body text-body-md text-muted-text">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
