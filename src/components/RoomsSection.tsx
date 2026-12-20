import { ROOMS, type Room } from '../data/pensionData';
import { Icon } from './Icon';
import { ImageWithFallback } from './ImageWithFallback';

interface RoomsSectionProps {
  onSelectRoom: (room: Room) => void;
}

export function RoomsSection({ onSelectRoom }: RoomsSectionProps) {
  return (
    <section id="zimmer" className="bg-warm-white py-section-md lg:py-section-lg">
      <div className="max-w-[1240px] mx-auto px-page-margin-mobile md:px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm max-w-2xl">
          <span className="font-label text-label-sm uppercase text-forest-green tracking-widest">
            UNSERE ZIMMER
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-charcoal text-balance">
            Praktisch eingerichtet, täglich gepflegt
          </h2>
          <p className="font-body text-body-lg text-muted-text text-pretty">
            Alle Zimmer verfügen über bequeme Betten mit frischer Bettwäsche, schnelles WLAN und ruhige Arbeits- sowie Sitzmöglichkeiten.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {ROOMS.map((room) => (
            <article
              key={room.id}
              className="h-full bg-pure-white rounded-lg border border-border-subtle overflow-hidden flex flex-col transition-colors duration-state-change hover:border-sage-green"
            >
              <div className="aspect-[4/3] w-full bg-warm-beige overflow-hidden">
                <ImageWithFallback
                  src={room.image}
                  alt={room.imageAlt}
                  className="w-full h-full object-cover"
                  fallbackIcon="king_bed"
                />
              </div>

              <div className="p-gutter-lg flex flex-col gap-gutter-md flex-1 justify-between">
                <div className="flex flex-col gap-gutter-sm">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <h3 className="font-title text-title-lg text-charcoal">{room.title}</h3>
                    <span className="inline-flex items-center gap-gutter-xs text-muted-text whitespace-nowrap shrink-0">
                      <Icon name={room.capacityIcon} className="text-body-lg" />
                      <span className="font-body text-body-sm tabular-nums">
                        {room.capacityLabel}
                      </span>
                    </span>
                  </div>
                  <p className="font-body text-body-md text-muted-text text-pretty">
                    {room.description}
                  </p>
                </div>

                <div className="flex flex-col gap-gutter-md pt-gutter-sm border-t border-border-subtle">
                  <div className="flex flex-wrap items-center gap-x-gutter-md gap-y-gutter-xs text-muted-text">
                    {room.features.map((feat) => (
                      <span key={feat.label} className="inline-flex items-center gap-gutter-xs">
                        <Icon name={feat.icon} className="text-forest-green text-body-lg" />
                        <span className="font-body text-body-sm">{feat.label}</span>
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectRoom(room)}
                    className="inline-flex items-center gap-gutter-xs text-forest-green hover:text-forest-green-hover font-label text-label-lg transition-colors duration-state-change self-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green rounded-sm cursor-pointer group"
                  >
                    <span>Zimmer anfragen</span>
                    <Icon
                      name="arrow_forward"
                      className="text-title-md transition-transform duration-state-change group-hover:translate-x-0.5"
                    />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="font-body text-body-md text-muted-text text-center pt-gutter-sm">
          Individuelle Angebote für Firmen und längere Aufenthalte auf Anfrage.
        </p>
      </div>
    </section>
  );
}
