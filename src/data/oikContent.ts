import heroFirstLight from '../assets/images/hero_first_light_1798363043726.jpg';
import heroPanelsTrue from '../assets/images/hero_panels_true_1798363043920.jpg';
import heroCompoundAerial from '../assets/images/hero_compound_aerial_1798363044816.jpg';
import serviceSteelFraming from '../assets/images/service_steel_framing_1798363045605.jpg';
import serviceCladdingFencing from '../assets/images/service_cladding_fencing_1798363045230.jpg';
import serviceScaffoldingWorks from '../assets/images/service_scaffolding_works_1798363045562.jpg';
import type { OikServiceName } from '../../shared/oikTypes';

export const OIK_CONTACT = {
  legalName: 'OIK Optimum Concept Nig. Ltd.',
  wordmark: 'OIK Optimum',
  phoneDisplay: '08033133990',
  phoneHref: 'tel:+2348033133990',
  phoneInternational: '+234 803 313 3990',
  addressLine1: 'Km 5 Ahoada East - West Rd, LGA',
  addressLine2: 'Rumuodara, Port Harcourt 500001, Rivers',
  fullAddress: 'Km 5 Ahoada East - West Rd, LGA, Rumuodara, Port Harcourt 500001, Rivers',
  plusCode: 'V26P+XG Port Harcourt',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=V26P%2BXG+Port+Harcourt',
  mapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=V26P%2BXG+Port+Harcourt',
  placeQuery: 'V26P+XG Port Harcourt, Km 5 Ahoada East - West Rd, Rumuodara, Port Harcourt',
};

export const OIK_MEDIA = {
  heroFirstLight,
  heroPanelsTrue,
  heroCompoundAerial,
  serviceSteelFraming,
  serviceCladdingFencing,
  serviceScaffoldingWorks,
};

export interface HeroChapter {
  id: string;
  index: string;
  shortLabel: string;
  startSec: number;
  endSec: number;
  durationSec: number;
  image: string;
  imageAlt: string;
  headline: string;
  subline: string;
  servicesList?: string[];
  locationLine?: string;
  showCta?: boolean;
  zoomClass: 'oik-film-zoom-a' | 'oik-film-zoom-b';
}

export const HERO_TOTAL_SECONDS = 14;

export const HERO_CHAPTERS: HeroChapter[] = [
  {
    id: 'first-light',
    index: '01',
    shortLabel: 'First light',
    startSec: 0,
    endSec: 5,
    durationSec: 5,
    image: heroFirstLight,
    imageAlt: 'Structural steel crew inspecting galvanized beams at dawn in Port Harcourt',
    headline: 'Built at first light.',
    subline:
      'Structural steel framing, architectural cladding, and ground-to-gate site construction across Port Harcourt.',
    zoomClass: 'oik-film-zoom-a',
  },
  {
    id: 'panels-true',
    index: '02',
    shortLabel: 'Set true',
    startSec: 5,
    endSec: 9,
    durationSec: 4,
    image: heroPanelsTrue,
    imageAlt: 'Cladding panels hoisted by crane and aligned cleanly onto steel framework',
    headline: 'Every panel, set true.',
    subline: 'Single-crew execution from raw structural section to weather-tight finish.',
    servicesList: ['Steel framing', 'Cladding & fencing', 'Scaffolding & site works'],
    zoomClass: 'oik-film-zoom-b',
  },
  {
    id: 'standing-whole',
    index: '03',
    shortLabel: 'Standing whole',
    startSec: 9,
    endSec: 14,
    durationSec: 5,
    image: heroCompoundAerial,
    imageAlt: 'Aerial view of completed modern industrial compound in Rivers State at golden hour',
    headline: 'Finished. Standing whole.',
    subline: 'Handed over level, gated, and ready for daily operation.',
    locationLine: 'Km 5 Ahoada East–West Rd, Rumuodara, Port Harcourt',
    showCta: true,
    zoomClass: 'oik-film-zoom-a',
  },
];

export const BELIEF_STATEMENT =
  'A structure earns trust long before anyone cuts the ribbon. It shows in plumb columns at dawn, clean welds nobody paints over, straight cladding lines in hard rain, and a foreman who still answers his phone the day after handover.';

export interface OikService {
  number: string;
  title: OikServiceName;
  summary: string;
  scope: string[];
  image: string;
  imageAlt: string;
  spanClass: string;
}

export const OIK_SERVICES: OikService[] = [
  {
    number: '01.',
    title: 'Steel framing',
    summary:
      'Custom fabricated I-beam portals, warehouse roof trusses, mezzanines, and heavy canopy frames cut, bolted, and erected to site load specs.',
    scope: ['Portal frames & trusses', 'Bolted mezzanine decks', 'Corrosion-primed steel'],
    image: serviceSteelFraming,
    imageAlt: 'Interior perspective of heavy bolted steel framing and galvanized roof trusses',
    spanClass: 'lg:col-span-7',
  },
  {
    number: '02.',
    title: 'Cladding & fencing',
    summary:
      'Weather-tight corrugated and standing-seam wall cladding paired with rigid steel perimeter fencing, razor-line security, and smooth sliding gates.',
    scope: ['Industrial wall & roof cladding', 'Galvanized perimeter fencing', 'Heavy sliding & swing gates'],
    image: serviceCladdingFencing,
    imageAlt: 'Graphite metal wall cladding beside matte black steel security fence and sliding gate',
    spanClass: 'lg:col-span-5',
  },
  {
    number: '03.',
    title: 'Scaffolding & site works',
    summary:
      'Engineered multi-tier access scaffolding, slab prep, drainage channels, concrete aprons, and structural maintenance access built for safe working height.',
    scope: ['Modular access scaffolding', 'Drainage & apron concrete', 'Site safety decking'],
    image: serviceScaffoldingWorks,
    imageAlt: 'Multi-tier modular galvanized steel scaffolding erected along a commercial facade',
    spanClass: 'lg:col-span-5',
  },
  {
    number: '04.',
    title: 'Complete compounds',
    summary:
      'Full turnkey commercial yards, logistics depots, and industrial compounds delivered under one site foreman — frame, envelope, fence, gate, and paved yard.',
    scope: ['Design-to-handover coordination', 'Gatehouses & paved aprons', 'Single point of accountability'],
    image: heroCompoundAerial,
    imageAlt: 'Completed commercial compound with twin warehouses, security gate, and paved courtyard',
    spanClass: 'lg:col-span-7',
  },
];

export const OIK_METRICS = [
  {
    value: '7',
    unit: 'days / week',
    label: 'Open every day',
    detail: 'Sunday through Saturday site & yard dispatch',
  },
  {
    value: '22',
    unit: 'hours daily',
    label: 'Extended shift window',
    detail: '12–6 am and 8 am–12 am daily operations',
  },
  {
    value: '12 am',
    unit: 'midnight close',
    label: 'Late yard access',
    detail: 'Brief 6–8 am crew handover each morning',
  },
  {
    value: 'Km 5',
    unit: 'East–West Rd',
    label: 'Rumuodara yard',
    detail: 'Plus Code V26P+XG, Port Harcourt 500001',
  },
];

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  projectType: string;
}

export const OIK_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      'Our previous contractor kept stalling at the roof-truss stage. OIK put one foreman on the ground at 6 am, finished the full steel frame and standing-seam envelope ahead of schedule, and every bay lined up without a single rework call.',
    name: 'Engr. Chinedu Okonkwo',
    role: 'Operations Director',
    company: 'DeltaLine Logistics Depot',
    projectType: 'Steel framing & warehouse cladding',
  },
  {
    id: 't2',
    quote:
      'We needed perimeter steel fencing, a motorized sliding gate, and concrete apron drainage around an active yard without stopping truck movement. Their night shift window between 8 pm and 6 am let our business stay open the entire build.',
    name: 'Mrs. Ibiwari Amachree',
    role: 'Facility Manager',
    company: 'Choba Freight Terminal',
    projectType: 'Cladding, fencing & gate works',
  },
  {
    id: 't3',
    quote:
      'Having one phone number that actually picks up changes how you manage a construction budget. From modular scaffolding inspection to final cladding flashings, quotes matched the final invoice to the naira.',
    name: 'Mr. Tunde Balogun',
    role: 'Principal Partner',
    company: 'Rumuodara Cold Storage Co.',
    projectType: 'Scaffolding & site works',
  },
  {
    id: 't4',
    quote:
      'OIK took a bare plot off East–West Road and handed back a fenced, drained, steel-framed compound ready for our fleet. Six months of Rivers State rain later, the roof seams and yard run-off remain spotless.',
    name: 'Dr. Nkechi Ezenwa',
    role: 'Managing Director',
    company: 'Trans-Amadi Medical Supplies',
    projectType: 'Complete compound build',
  },
];

export const OPENING_HOURS = [
  { day: 'Sunday', slots: ['12–6 am', '8 am–12 am'], note: '' },
  { day: 'Monday', slots: ['12–6 am', '8 am–12 am'], note: '' },
  { day: 'Tuesday', slots: ['12–6 am', '8 am–12 am'], note: '' },
  { day: 'Wednesday', slots: ['12–6 am', '8 am–12 am'], note: '' },
  { day: 'Thursday', slots: ['12–6 am', '8 am–12 am'], note: '' },
  {
    day: 'Friday',
    slots: ['12–6 am', '8 am–12 am'],
    note: "New Year's Day — hours might differ",
  },
  { day: 'Saturday', slots: ['12–6 am', '8 am–12 am'], note: '' },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const OIK_FAQS: FaqItem[] = [
  {
    id: 'hours',
    question: 'What are your opening hours and shift windows?',
    answer:
      'We operate 7 days a week from 12:00 am to 6:00 am and 8:00 am to 12:00 am — 22 hours daily, with a 6:00–8:00 am crew handover window. On Friday public holidays such as New Year’s Day, hours may differ; please call 08033133990 before visiting.',
  },
  {
    id: 'location',
    question: 'Where is your yard located in Port Harcourt?',
    answer:
      'Find us at Km 5 Ahoada East - West Rd, LGA, Rumuodara, Port Harcourt 500001, Rivers State. Enter Plus Code V26P+XG Port Harcourt into Google Maps for direct gate routing.',
  },
  {
    id: 'quotes',
    question: 'How do I request a project quote or site inspection?',
    answer:
      'Submit the quote form above with your phone number, service type, and a short note on site size or timeline — or call 08033133990 directly. Every inquiry gets assigned to one site foreman for an inspection and itemized written estimate.',
  },
  {
    id: 'area',
    question: 'Which areas do you serve?',
    answer:
      'Our core crews operate across Port Harcourt — including Rumuodara, Obio/Akpor, Trans-Amadi, Choba, and Eleme — as well as surrounding Ahoada and Rivers State industrial corridors.',
  },
  {
    id: 'materials',
    question: 'Do you handle materials-only supply as well as full installation?',
    answer:
      'Yes. You can order fabricated steel sections, cladding sheets, fencing panels, or scaffold access gear as materials-only supply, or book complete supply-and-install under one site foreman.',
  },
];

export const SERVICE_OPTIONS: OikServiceName[] = [
  'Steel framing',
  'Cladding & fencing',
  'Scaffolding & site works',
  'Complete compounds',
  'Materials-only supply',
];
