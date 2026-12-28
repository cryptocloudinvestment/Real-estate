import smartDuplexImage from '../../pic/06b2edfc91c682-5-bedroom-smart-duplex-for-sale-enugu-enugu_cleanup.webp';
import fiveBedroomDuplexImage from '../../pic/06b2edcdd45f9b-5-bedroom-duplex-detached-duplexes-for-sale-enugu-enugu_cleanup.webp';
import fourBedroomDetachedImage from '../../pic/06adbcd884921c-4-bedroom-detached-house-detached-duplexes-for-sale-enugu-enugu_cleanup.webp';
import luxuryDuplexImage from '../../pic/06a65066adc755-luxury-5-bedroom-duplex-with-excellent-facilities-detached-duplexes-for-sale-enugu-enugu_cleanup.webp';
import independenceLayoutDuplexImage from '../../pic/069f406be68be9-luxury-5-bedroom-newly-built-duplex-detached-duplexes-for-sale-independence-layout-enugu-enugu_cleanup (1).jpeg';

export const ENUGU_PROPERTY_IMAGES = {
  smartDuplex: smartDuplexImage,
  fiveBedroomDuplex: fiveBedroomDuplexImage,
  fourBedroomDetached: fourBedroomDetachedImage,
  luxuryDuplex: luxuryDuplexImage,
  independenceLayoutDuplex: independenceLayoutDuplexImage,
};

export interface HeroScene {
  id: string;
  image: string;
  kicker: string;
  headlineLine1: string;
  headlineAccent: string;
  subline: string;
  alt: string;
}

export interface RealEstateService {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  summary: string;
  deliverables: string[];
  timeline: string;
  image?: string;
  alt?: string;
  visualType?: 'blueprint' | 'title-seal';
  featuredSpan: 'wide' | 'narrow' | 'half';
}

export interface PortfolioCategoryItem {
  id: string;
  category: 'Residential' | 'Land & Plots' | 'Commercial';
  title: string;
  corridor: string;
  specification: string;
  summary: string;
  image: string;
  alt: string;
}

export interface ClientTestimonial {
  id: string;
  index: string;
  quote: string;
  author: string;
  role: string;
  location: string;
  service: string;
  outcome: string;
}

export interface DayHours {
  day: string;
  dayIndex: number; // 0 = Sun ... 6 = Sat
  slots: string[];
  note?: string;
  holiday?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const OIK_CONTACT = {
  legalName: 'OIK OPTIMUM CONCEPT NIG. LTD.',
  wordmark: 'OIK Optimum',
  tagline: 'Luxury Real Estate & Property Advisory',
  address: 'Km 5 Ahoada East - West Rd, LGA, Rumuodara, Port Harcourt 500001, Rivers',
  shortAddress: 'Km 5 Ahoada East – West Rd, Rumuodara, Port Harcourt',
  plusCode: 'V26P+XG Port Harcourt',
  phoneDisplay: '0803 313 3990',
  phoneRaw: '08033133990',
  phoneHref: 'tel:+2348033133990',
  whatsappHref:
    'https://wa.me/2348033133990?text=Hello%20OIK%20Optimum%20Concept%20Nig.%20Ltd.%2C%20I%20would%20like%20to%20enquire%20about%20a%20property.',
  mapsHref:
    'https://www.google.com/maps/search/?api=1&query=V26P%2BXG+Port+Harcourt+Rivers+Nigeria',
} as const;

export const OPENING_HOURS: DayHours[] = [
  { day: 'Sunday', dayIndex: 0, slots: ['12–6 am', '8 am–12 am'] },
  { day: 'Monday', dayIndex: 1, slots: ['12–6 am', '8 am–12 am'] },
  { day: 'Tuesday', dayIndex: 2, slots: ['12–6 am', '8 am–12 am'] },
  { day: 'Wednesday', dayIndex: 3, slots: ['12–6 am', '8 am–12 am'] },
  { day: 'Thursday', dayIndex: 4, slots: ['12–6 am', '8 am–12 am'] },
  {
    day: 'Friday',
    dayIndex: 5,
    slots: ['12–6 am', '8 am–12 am'],
    holiday: "New Year's Day",
    note: 'Hours might differ',
  },
  { day: 'Saturday', dayIndex: 6, slots: ['12–6 am', '8 am–12 am'] },
];

export const HERO_SCENES: HeroScene[] = [
  {
    id: 'smart-duplex-enugu',
    image: ENUGU_PROPERTY_IMAGES.smartDuplex,
    kicker: 'Five-Bedroom Smart Duplex · Enugu',
    headlineLine1: 'A modern duplex',
    headlineAccent: 'designed to stand apart.',
    subline:
      'A two-storey home with a glass-front balcony, crisp geometric lines, and a broad paved forecourt.',
    alt: 'Modern five-bedroom duplex with a glass balcony and brightly lit exterior.',
  },
  {
    id: 'five-bedroom-duplex-enugu',
    image: ENUGU_PROPERTY_IMAGES.fiveBedroomDuplex,
    kicker: 'Five-Bedroom Detached Duplex · Enugu',
    headlineLine1: 'Room to arrive.',
    headlineAccent: 'Space to settle in.',
    subline:
      'A white multi-level residence set behind a wide paved approach, with mature palms and exterior lighting.',
    alt: 'White multi-level duplex at night with a wide paved compound and palm trees.',
  },
  {
    id: 'four-bedroom-detached-enugu',
    image: ENUGU_PROPERTY_IMAGES.fourBedroomDetached,
    kicker: 'Four-Bedroom Detached Duplex · Enugu',
    headlineLine1: 'Clean lines.',
    headlineAccent: 'Thoughtful details.',
    subline:
      'A white contemporary exterior with dark-framed windows, a gated paved yard, and visible rooftop water storage.',
    alt: 'White contemporary duplex with dark exterior trim, a gated forecourt, and rooftop water tanks.',
  },
  {
    id: 'luxury-five-bedroom-enugu',
    image: ENUGU_PROPERTY_IMAGES.luxuryDuplex,
    kicker: 'Luxury Five-Bedroom Duplex · Enugu',
    headlineLine1: 'An expressive facade',
    headlineAccent: 'with a warm welcome.',
    subline:
      'An angular modern frontage with a glass balcony, architectural accent lighting, and a generous paved approach.',
    alt: 'Modern five-bedroom duplex with an illuminated angular facade and paved driveway.',
  },
  {
    id: 'independence-layout-duplex',
    image: ENUGU_PROPERTY_IMAGES.independenceLayoutDuplex,
    kicker: 'Independence Layout · Enugu',
    headlineLine1: 'Newly built.',
    headlineAccent: 'Ready to make your own.',
    subline:
      'A five-bedroom contemporary home with warm facade lighting, a walled drive, and a narrow landscaped edge.',
    alt: 'Newly built five-bedroom duplex at night, with warm exterior lighting and a walled compound.',
  },
];

export const MARQUEE_ITEMS = [
  'Luxury Residential Sales',
  'Verified Land & Plots',
  'Commercial & Retail Leasing',
  'Rumuodara & GRA Corridors',
  'Property Development Advisory',
  'Estate & Facility Management',
  'Survey & Title Verification',
  'Diaspora Buyer Representation',
];

export const SERVICES: RealEstateService[] = [
  {
    id: 'residential-sales',
    index: '01',
    title: 'Luxury Residential Sales',
    subtitle: 'Private brokerage & acquisition',
    summary:
      'Detached duplexes, contemporary villas, and gated terrace residences curated for privacy, natural light, and long-term appreciation across Port Harcourt.',
    deliverables: [
      'Private guided inspections around your schedule',
      'Comparable market valuation and offer strategy',
      'Full handover coordination and key transfer',
    ],
    timeline: 'Inspections arranged 7 days a week',
    image: ENUGU_PROPERTY_IMAGES.independenceLayoutDuplex,
    alt: 'Newly built five-bedroom duplex with an illuminated exterior',
    featuredSpan: 'wide',
  },
  {
    id: 'land-acquisition',
    index: '02',
    title: 'Prime Land & Plot Acquisition',
    subtitle: 'Serviced plots & investment parcels',
    summary:
      'Surveyed, dry-land residential and mixed-use plots along Rumuodara, East–West Road, and emerging Port Harcourt growth belts with transparent boundary documentation.',
    deliverables: [
      'Physical site walk-through and beacon checks',
      'Registered survey plan coordination',
      'Clean Deed of Conveyance processing support',
    ],
    timeline: 'Verified dossier before deposit',
    image: ENUGU_PROPERTY_IMAGES.fiveBedroomDuplex,
    alt: 'Five-bedroom detached duplex exterior photographed at night',
    featuredSpan: 'narrow',
  },
  {
    id: 'commercial-leasing',
    index: '03',
    title: 'Commercial & Retail Leasing',
    subtitle: 'Corporate offices, plazas & hubs',
    summary:
      'High-visibility retail frontage, executive office suites, and logistics-friendly commercial spaces strategically positioned for steady footfall and corporate access.',
    deliverables: [
      'Tenant sourcing and financial screening',
      'Lease drafting and renewal negotiation',
      'Yield positioning for plaza and building owners',
    ],
    timeline: 'Direct East–West Road access',
    image: ENUGU_PROPERTY_IMAGES.fourBedroomDetached,
    alt: 'Modern four-bedroom detached house exterior in daylight',
    featuredSpan: 'narrow',
  },
  {
    id: 'development-advisory',
    index: '04',
    title: 'Property Development Advisory',
    subtitle: 'Concept-to-completion oversight',
    summary:
      'Feasibility guidance, architectural pairing, structural quality reviews, and staging direction so residential estates and commercial builds command premium market rates.',
    deliverables: [
      'Site suitability and highest-best-use analysis',
      'Build-to-sell pricing and buyer profiling',
      'Milestone site reporting for absentee owners',
    ],
    timeline: 'Tailored to project scale',
    image: ENUGU_PROPERTY_IMAGES.luxuryDuplex,
    alt: 'Luxury five-bedroom duplex with illuminated exterior details at dusk',
    featuredSpan: 'wide',
  },
  {
    id: 'estate-management',
    index: '05',
    title: 'Estate & Facility Management',
    subtitle: 'Custodial care & yield protection',
    summary:
      'Proactive maintenance, rent administration, vendor oversight, and transparent owner statements designed for landlords in Rivers State and abroad.',
    deliverables: [
      'Routine structural, power, and grounds inspections',
      'Automated lease reminders and remittance logs',
      'Fast response for tenant service requests',
    ],
    timeline: 'Ongoing monthly stewardship',
    visualType: 'blueprint',
    featuredSpan: 'half',
  },
  {
    id: 'title-verification',
    index: '06',
    title: 'Title Verification & Documentation',
    subtitle: 'Due diligence before every commitment',
    summary:
      'Independent land registry checks, family lineage confirmation, and legal documentation coordination that protect buyers from disputes before funds move.',
    deliverables: [
      'Certificate of Occupancy & Deed verification',
      'Boundary and setback confirmation checks',
      'Escrow-paced documentation milestones',
    ],
    timeline: 'Clear sign-off prior to closing',
    visualType: 'title-seal',
    featuredSpan: 'half',
  },
];

export const SERVICE_OPTIONS = SERVICES.map((s) => s.title);

export const PORTFOLIO_SHOWCASE: PortfolioCategoryItem[] = [
  {
    id: 'smart-duplex-enugu',
    category: 'Residential',
    title: 'Five-Bedroom Smart Duplex',
    corridor: 'Enugu, Enugu',
    specification: '5 Bedrooms · Detached Duplex',
    summary:
      'A contemporary two-storey home with a glass-front balcony, crisp geometric lines, and a broad paved forecourt.',
    image: ENUGU_PROPERTY_IMAGES.smartDuplex,
    alt: 'Modern five-bedroom duplex with a glass balcony and brightly lit exterior.',
  },
  {
    id: 'five-bedroom-duplex-enugu',
    category: 'Residential',
    title: 'Five-Bedroom Detached Duplex',
    corridor: 'Enugu, Enugu',
    specification: '5 Bedrooms · Walled Compound',
    summary:
      'A white multi-level residence set behind a wide paved approach, with mature palms and exterior lighting.',
    image: ENUGU_PROPERTY_IMAGES.fiveBedroomDuplex,
    alt: 'White multi-level duplex at night with a wide paved compound and palm trees.',
  },
  {
    id: 'four-bedroom-detached-enugu',
    category: 'Residential',
    title: 'Four-Bedroom Detached Duplex',
    corridor: 'Enugu, Enugu',
    specification: '4 Bedrooms · Contemporary Exterior',
    summary:
      'A clean white facade with dark-framed windows, a gated paved yard, and visible rooftop water storage.',
    image: ENUGU_PROPERTY_IMAGES.fourBedroomDetached,
    alt: 'White contemporary duplex with dark exterior trim, a gated forecourt, and rooftop water tanks.',
  },
  {
    id: 'luxury-five-bedroom-enugu',
    category: 'Residential',
    title: 'Luxury Five-Bedroom Duplex',
    corridor: 'Enugu, Enugu',
    specification: '5 Bedrooms · Illuminated Facade',
    summary:
      'An angular modern frontage with a glass balcony, architectural accent lighting, and a generous paved approach.',
    image: ENUGU_PROPERTY_IMAGES.luxuryDuplex,
    alt: 'Modern five-bedroom duplex with an illuminated angular facade and paved driveway.',
  },
  {
    id: 'independence-layout-duplex',
    category: 'Residential',
    title: 'Newly Built Five-Bedroom Duplex',
    corridor: 'Independence Layout, Enugu',
    specification: '5 Bedrooms · Newly Built · Gated Compound',
    summary:
      'A fresh contemporary exterior with warm facade lighting, a walled drive, and a narrow landscaped edge.',
    image: ENUGU_PROPERTY_IMAGES.independenceLayoutDuplex,
    alt: 'Newly built five-bedroom duplex at night, with warm exterior lighting and a walled compound.',
  },
];

export const TESTIMONIALS: ClientTestimonial[] = [
  {
    id: 't1',
    index: '01',
    quote:
      'We relocated our family from Lagos and needed a verified home near East–West Road without endless guesswork. OIK Optimum walked us through three inspected options in one weekend, verified every document before deposit, and handed over the keys on schedule.',
    author: 'Engr. Chinedu Okafor',
    role: 'Project Director',
    location: 'Rumuodara, Port Harcourt',
    service: 'Luxury Residential Sales',
    outcome: 'Closed cleanly in 21 days with full Deed verification',
  },
  {
    id: 't2',
    index: '02',
    quote:
      'Buying land from abroad usually makes people nervous. Their team scheduled late-evening video walkthroughs that worked with my UK time zone, sent beacon coordinates matching our surveyor’s findings, and kept every milestone documented.',
    author: 'Dr. Amaka Nnadi',
    role: 'Consultant Physician',
    location: 'Diaspora Buyer · East–West Corridor',
    service: 'Prime Land & Plot Acquisition',
    outcome: 'Secured two serviced dry-land plots remotely',
  },
  {
    id: 't3',
    index: '03',
    quote:
      'When we outgrew our previous office, OIK Optimum sourced a high-visibility commercial space right along the Rumuodara arterial corridor. Foot traffic rose immediately and the lease terms protected our five-year expansion plan.',
    author: 'Tunde Balogun',
    role: 'Managing Partner, Crestline Logistics',
    location: 'Port Harcourt',
    service: 'Commercial & Retail Leasing',
    outcome: 'Zero operational downtime during relocation',
  },
  {
    id: 't4',
    index: '04',
    quote:
      'Their team actually answers the phone early in the morning and late at night. Having an office at Km 5 East–West Rd where you can sit down face to face with honest advisors makes all the difference in Rivers State real estate.',
    author: 'Mrs. Patience Briggs',
    role: 'Private Property Investor',
    location: 'Eliozu, Port Harcourt',
    service: 'Title Verification & Documentation',
    outcome: 'Prevented a disputed parcel before commitment',
  },
  {
    id: 't5',
    index: '05',
    quote:
      'They manage our duplex compound while we work offshore. Maintenance issues are resolved before we even hear complaints, and quarterly owner reports arrive clear and exact.',
    author: 'Capt. Ikenna Eze',
    role: 'Marine Operations Lead',
    location: 'Port Harcourt',
    service: 'Estate & Facility Management',
    outcome: '100% on-time rent remittance across two leases',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'f1',
    question: 'Where is your office located in Port Harcourt?',
    answer:
      'Our office is situated at Km 5 Ahoada East - West Rd, LGA, Rumuodara, Port Harcourt 500001, Rivers. You can navigate directly using Google Plus Code V26P+XG Port Harcourt or call 0803 313 3990 before arriving.',
  },
  {
    id: 'f2',
    question: 'What are your opening hours across the week?',
    answer:
      'We operate 7 days a week in two daily windows: 12–6 am and 8 am–12 am (Sunday through Saturday). Please note that on Friday (New Year’s Day), hours might differ—call ahead to confirm private viewings.',
  },
  {
    id: 'f3',
    question: 'Can I book a property inspection outside regular business hours?',
    answer:
      'Yes. Because we maintain early-morning and late-evening consultation windows, we regularly accommodate executives, shift workers, and diaspora clients who prefer flexible viewing times or live video inspections.',
  },
  {
    id: 'f4',
    question: 'How do you verify land titles before a client pays?',
    answer:
      'Every parcel goes through physical beacon inspection, survey plan verification, and title documentation checks before we recommend a deposit. We advise clients to proceed only after written clearance.',
  },
  {
    id: 'f5',
    question: 'Do you handle both residential homes and commercial spaces?',
    answer:
      'Yes. OIK Optimum Concept Nig. Ltd. covers luxury residential sales, serviced land acquisition, commercial and retail leasing, development advisory, facility management, and title documentation.',
  },
];
