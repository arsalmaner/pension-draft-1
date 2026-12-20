export interface Room {
  id: 'einzelzimmer' | 'doppelzimmer' | 'mehrbettzimmer';
  title: string;
  capacityLabel: string;
  capacityIcon: string;
  maxGuests: number;
  description: string;
  image: string;
  imageAlt: string;
  features: { icon: string; label: string }[];
}

export interface Amenity {
  icon: string;
  title: string;
  description: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  gridClass: string;
  aspectClass: string;
}

export interface AboutHighlight {
  icon: string;
  title: string;
  description: string;
}

export interface LocationHighlight {
  icon: string;
  title: string;
  description: string;
}

export interface NavItem {
  href: string;
  label: string;
  id: string;
}

export const CONTACT_INFO = {
  brandName: 'Pension Lindenhof',
  tagline: 'PENSION & MONTEURZIMMER',
  street: 'Lindenstraße 18',
  zipCity: '71065 Sindelfingen',
  fullAddress: 'Lindenstraße 18, 71065 Sindelfingen',
  phoneDisplay: '+49 (0) 7031 984210',
  phoneHref: 'tel:+497031984210',
  phoneHours: 'Mo – So, 07:00 – 21:00 Uhr',
  whatsappDisplay: '+49 172 8451920',
  whatsappHref: 'https://wa.me/491728451920',
  whatsappNote: 'Schnelle Antwort für Teams',
  email: 'anfrage@pension-lindenhof.de',
  emailHref: 'mailto:anfrage@pension-lindenhof.de',
  emailNote: 'Für Firmenanfragen & Angebote',
  mapsUrl: 'https://maps.google.com/?q=Lindenstrasse+18+71065+Sindelfingen',
  highwayBadge: 'Autobahn A81 (Ausfahrt Sindelfingen-Ost) · 4 Min.',
};

export const IMAGES = {
  heroGuestRoom:
    'https://lh3.googleusercontent.com/aida/ALJJyrBYpOl3E_Q4tg2PVyuGkRalP22Vf_rtV9FGO6wnMf4euuju0jxih2ATaEarTwbNmudcJbQda7I6TPMqGP3-j33dkft97XX6qAfRqy2c-E-VxWiPGq3Jc0BjpAUCLrLp4miOubzlcCnLaPjP7v8A8YIc1BhWt8ZkLvu9gwFiKynB6oSQVjog2SB6n1208KnrsnszS514rRJEMACNrNYlp96FvNFPMcjMxa-8JsAw3roL6sdojIsb_IXF',
  exteriorBuilding:
    'https://lh3.googleusercontent.com/aida/ALJJyrDXCF6ovz67OdZbk1uZiEz2LBFM9LNkO0T9c8EHRnAK76gQqEhO3bp0fVzO84gsihI9KLLwlOkctTBWifwlwefcwGy-OWyZiDfNuSOH4Xjj0hF7IZbTKZ_JAvAdJbIYyAD-CglfcAygkPFlYHwyiWtSCao5uiWIA9l-QNcSIrxcMT_4PqX18mBzusvOlOnUaKMOmAT7ZNjy-tSkidoBsVmixvn05IgJ6SkN9bfJI4e3kujdFTxZ6TDr3kYc',
  roomSingle:
    'https://lh3.googleusercontent.com/aida/ALJJyrAwtdafRegZ4FpmWhLrIBgSeAGG9bWwJIOlBoM6_1PVZtzjTNBcC1rQyrlYCEirur69nJWhPEI1bGMpILQALDIWE2EE6sih4gMhH5OY_yv5UdlrQfp0co8pHVgxBOKgu6pcRMPpXcI7uiPB0fY-Wh61ZSdb36Jo_1jeyAxOy-cylWRMgHB6W1A67AhxylqTNQlMvnO0OxbZ51RN5E8VR1rTEFW6lwIhcimRph_Xr5VqcCMa88I',
  roomTwin:
    'https://lh3.googleusercontent.com/aida/ALJJyrAEJC5qpTePDn9wH0dLH564_seKf5_Udy_ERkFBGDmKQosiMJMwnSyoIF7H7yGS1zNlJpWMaZ9NjGEyu-eRTKatCSdrcxknxnltt7m06pbtjfoz4paxSeEHDRx7n9WiQhOr-gkYyHVW3VlCE91KTp6tTTEWZEJJ_rAgCFs4sfW2iyO4m3GCSXZF7GnKQSVcX4x7izsC9ieyt8mokZU8d1P1R3Ok-iYOe8oOHAgdgTw5kXau',
  roomMulti:
    'https://lh3.googleusercontent.com/aida/ALJJyrDtHyA9t_Y9WuIHqwUyWEh7vajxv-lrvWm-rLMDn_o7cThK0KS6gAqvqGoRMM0yOySxsD7yprmD8VnbbfkYKGMxQKFENNwq057s-cz3XuHK4OPd_JtYhYPnSxRuT7knzTTQIXYfZW_Zk4Faomz7H6qxRWaPhujYhC0TCUd6MO9Hf4Zw5jj_D0vUa9WGv7wl2k7MCHJsrHnR5HjUAeYl4erI47p9vHGkuzoDTE3infNbcxyp_g',
  sharedKitchen:
    'https://lh3.googleusercontent.com/aida/ALJJyrDbM6C7XQuaT3YyOO9XNQlY9mhiDWAT-KcV5H9M0nRUuFiPts96NlBV46bKpWTUMQ8T_DlFlTkpWSXqWQn8BDVcJKwSj-uj9unnhJcufnq0HCncgMFXlMGPEgUG5JTxzEeKR-z_sTnF8re7opwT5HmejH6ogC_H3nFcrx38Y08Cx9k-EZN-BW12D77C_RzRRtaMe_T23cB5BW1O7h-nxdX3dFGH2OaLB5SZ2Pc3qcd9ZT897No9Laxc',
  cleanBathroom:
    'https://lh3.googleusercontent.com/aida/ALJJyrC2BXsijDFAoteh2_Nijoafo0zoTNiw4nqNwhT0VOqiKUhPZCRAG0Kmy3b7AGqjDitNkD9qNNfi6fH1nWL7hCf86Ts4BAzMWTdj7suA-UAIxGjYMMawSc-pwtvFfJ6NjtgUlmZA4y2ZAf0urs2DBwxigOXXh_izf0HZAaza1BKym0kK9RHMNI38lOJBYB2qH-GGdu4zbD0mBUd52bJzXyBIScguuUs5wy52dQF2TiIrVIPOys7b_2eH',
  diningArea:
    'https://lh3.googleusercontent.com/aida/ALJJyrB7ugCXmkg5sQZL_z1X8g5a36EhWsRZiHKr97nxuxZY9-hdnbZ3PwOjplD5xXDqOaAY7Tnb7pxU_-XoI-kWElsRpvcGEerw4EIlJl6v_BMT8eWFCZ82Fyicri_Dk1xyHUr6_R-v2Pp421t89eKbHEoaH3ON6WUugNB1uRkUG0nP2rR7KpJMey9fqAqBFbRpAyaURyuE4Jyh8Yl6Vvta11TJye3r7Y_mq7zw58ivKS-k6Z-vHZE',
  parkingArea:
    'https://lh3.googleusercontent.com/aida/ALJJyrBbpC7LKxR9X8mAWcO1H2J0H9YnzGewdbqWXxp0lKHX0mhbYdBu__OT1N6uYAna8Na17Z4zYOnIgbd_7tUX45a6cQV2DVP4Q7oO9ukd-T3P-1esIvk64neBCRL6wGhvKlRrjInVthemmkSfmriFzkfLhZTSmZc23lJGpDqAng11vTdP_5aMXdL4QwzX8-JsQNHxh_KiaQuhjuOGAcRskNDEanJQdrS3HQ24yahWGDTzSkp3iQAY',
};

export const NAV_ITEMS: NavItem[] = [
  { href: '#startseite', label: 'Startseite', id: 'startseite' },
  { href: '#zimmer', label: 'Zimmer', id: 'zimmer' },
  { href: '#ausstattung', label: 'Ausstattung', id: 'ausstattung' },
  { href: '#galerie', label: 'Galerie', id: 'galerie' },
  { href: '#lage', label: 'Lage', id: 'lage' },
  { href: '#kontakt', label: 'Kontakt', id: 'kontakt' },
];

export const HERO_BENEFITS = [
  { icon: 'wifi', label: 'Kostenloses WLAN' },
  { icon: 'local_parking', label: 'Parkplätze am Haus' },
  { icon: 'calendar_month', label: 'Langzeitaufenthalte' },
];

export const ABOUT_HIGHLIGHTS: AboutHighlight[] = [
  {
    icon: 'home_work',
    title: 'Persönlich geführtes Haus mit 9 Zimmern',
    description:
      'Überschaubar, gepflegt und mit direktem Ansprechpartner vor Ort – ohne anonymen Großbetrieb.',
  },
  {
    icon: 'nights_stay',
    title: 'Ruhige Atmosphäre nach Feierabend',
    description:
      'Erholsamer Schlaf in ruhiger Lage, ideal für Handwerker, Techniker und Geschäftsreisende.',
  },
  {
    icon: 'event_repeat',
    title: 'Flexible Aufenthaltsdauer für Teams',
    description:
      'Kurze Projekt-Einsätze oder mehrwöchige Baustellen – wir richten uns nach Ihrem Zeitplan.',
  },
];

export const ROOMS: Room[] = [
  {
    id: 'einzelzimmer',
    title: 'Einzelzimmer',
    capacityLabel: '1 Gast',
    capacityIcon: 'person',
    maxGuests: 1,
    description:
      'Ruhiges Zimmer mit komfortablem Einzelbett, Schreibtisch, Stuhl und viel Tageslicht – ideal für Alleinreisende.',
    image: IMAGES.roomSingle,
    imageAlt: 'Einzelzimmer in der Pension Lindenhof',
    features: [
      { icon: 'wifi', label: 'WLAN' },
      { icon: 'tv', label: 'TV' },
      { icon: 'desk', label: 'Schreibtisch' },
    ],
  },
  {
    id: 'doppelzimmer',
    title: 'Doppelzimmer',
    capacityLabel: '2 Gäste',
    capacityIcon: 'group',
    maxGuests: 2,
    description:
      'Helles Zimmer mit zwei getrennten Einzelbetten, Kleiderschrank und kleinem Sitzbereich für zwei Kollegen.',
    image: IMAGES.roomTwin,
    imageAlt: 'Doppelzimmer mit zwei getrennten Einzelbetten',
    features: [
      { icon: 'wifi', label: 'WLAN' },
      { icon: 'tv', label: 'TV' },
      { icon: 'single_bed', label: 'Getrennte Betten' },
    ],
  },
  {
    id: 'mehrbettzimmer',
    title: 'Mehrbettzimmer',
    capacityLabel: '3 Gäste',
    capacityIcon: 'groups',
    maxGuests: 3,
    description:
      'Großzügiges Zimmer mit separaten Einzelbetten, eigenen Schränken und Esstisch – optimal für Montageteams.',
    image: IMAGES.roomMulti,
    imageAlt: 'Geräumiges Mehrbettzimmer für Montageteams',
    features: [
      { icon: 'wifi', label: 'WLAN' },
      { icon: 'tv', label: 'TV' },
      { icon: 'chair', label: 'Sitzbereich' },
    ],
  },
];

export const AMENITIES: Amenity[] = [
  {
    icon: 'wifi',
    title: 'Kostenloses WLAN',
    description: 'Stabile Internetverbindung im gesamten Haus für Arbeit und Freizeit.',
  },
  {
    icon: 'local_parking',
    title: 'Kostenlose Parkplätze',
    description: 'Stellplätze direkt am Haus – auch für Transporter und Sprinter.',
  },
  {
    icon: 'countertops',
    title: 'Gemeinschaftsküche',
    description: 'Voll ausgestattet mit Herd, Kühlschrank, Mikrowelle und Kaffeemaschine.',
  },
  {
    icon: 'local_laundry_service',
    title: 'Waschmaschine',
    description: 'Waschmöglichkeit im Haus für Arbeitskleidung bei längeren Einsätzen.',
  },
  {
    icon: 'tv',
    title: 'TV im Zimmer',
    description: 'Flachbildfernseher in jedem Zimmer für entspannte Abende.',
  },
  {
    icon: 'bed',
    title: 'Frische Bettwäsche',
    description: 'Saubere Bettwäsche und Handtücher inklusive, regelmäßiger Wechsel.',
  },
  {
    icon: 'shower',
    title: 'Dusche & WC',
    description: 'Moderne, täglich gereinigte Bäder mit bodengleicher Dusche.',
  },
  {
    icon: 'event_available',
    title: 'Langzeitvermietung',
    description: 'Unkomplizierte Konditionen für Wochen- und Monatsaufenthalte.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'exterior',
    src: IMAGES.exteriorBuilding,
    alt: 'Außenansicht der Pension Lindenhof',
    caption: 'Außenansicht der Pension Lindenhof',
    gridClass: 'col-span-12 md:col-span-6 md:row-span-2',
    aspectClass: 'aspect-[4/3] md:aspect-auto md:h-full',
  },
  {
    id: 'single',
    src: IMAGES.roomSingle,
    alt: 'Einzelzimmer mit Arbeitsplatz',
    caption: 'Einzelzimmer mit Arbeitsplatz und Tageslicht',
    gridClass: 'col-span-6 md:col-span-3',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'twin',
    src: IMAGES.roomTwin,
    alt: 'Doppelzimmer mit getrennten Betten',
    caption: 'Doppelzimmer mit zwei getrennten Einzelbetten',
    gridClass: 'col-span-6 md:col-span-3',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'kitchen',
    src: IMAGES.sharedKitchen,
    alt: 'Saubere Gemeinschaftsküche',
    caption: 'Voll ausgestattete Gemeinschaftsküche',
    gridClass: 'col-span-6 md:col-span-3',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'bathroom',
    src: IMAGES.cleanBathroom,
    alt: 'Modernes Bad mit Dusche und WC',
    caption: 'Modernes Bad mit Dusche & WC',
    gridClass: 'col-span-6 md:col-span-3',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'dining',
    src: IMAGES.diningArea,
    alt: 'Heller Aufenthalts- und Essbereich',
    caption: 'Heller Aufenthalts- und Essbereich',
    gridClass: 'col-span-12 md:col-span-6',
    aspectClass: 'aspect-[16/9]',
  },
  {
    id: 'parking',
    src: IMAGES.parkingArea,
    alt: 'Parkplätze direkt am Haus',
    caption: 'Kostenlose Parkplätze direkt am Haus',
    gridClass: 'col-span-12 md:col-span-6',
    aspectClass: 'aspect-[16/9]',
  },
];

export const LOCATION_HIGHLIGHTS: LocationHighlight[] = [
  {
    icon: 'directions_car',
    title: 'Autobahnanbindung',
    description:
      'Nur 4 Minuten bis zur A81 und 10 Minuten zum Autobahnkreuz Stuttgart (A8).',
  },
  {
    icon: 'shopping_basket',
    title: 'Einkaufsmöglichkeiten & Gastronomie',
    description: 'Supermarkt, Bäckerei und mehrere Restaurants in 5 Gehminuten erreichbar.',
  },
  {
    icon: 'train',
    title: 'Öffentlicher Nahverkehr',
    description:
      'Bushaltestelle direkt um die Ecke, S-Bahn-Station Goldberg in 8 Minuten zu Fuß.',
  },
  {
    icon: 'local_parking',
    title: 'Parken am Haus',
    description:
      'Kostenlose, beleuchtete Stellplätze für PKW und Montagefahrzeuge direkt im Hof.',
  },
];
