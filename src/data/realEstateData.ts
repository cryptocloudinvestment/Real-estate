import mansionImage from '../assets/images/realestate_hero_mansion_1798363784628.jpg';
import penthouseImage from '../assets/images/realestate_hero_penthouse_1798363785802.jpg';
import estateImage from '../assets/images/realestate_hero_estate_1798363786050.jpg';
import residentialImage from '../assets/images/realestate_service_residential_1798363786458.jpg';
import landImage from '../assets/images/realestate_service_land_1798363787033.jpg';
import commercialImage from '../assets/images/realestate_service_commercial_1798363787419.jpg';

export const REAL_ESTATE_IMAGES = {
  mansion: mansionImage,
  penthouse: penthouseImage,
  estate: estateImage,
  residential: residentialImage,
  land: landImage,
  commercial: commercialImage,
};

export interface HeroScene {
  id: string;
  image: string;
  kicker: string;
  headlineLine1: string;
  headlineAccent: string;
  subline: string;
  locationNote: string;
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
    'https://wa.me/2348033133990?text=Hello%20OIK%20Optimum%20Concept%20Nig.%20Ltd.%2C%20I%20would%20like%20to%20book%20a%20property%20viewing%20in%20Port%20Harcourt.',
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
    id: 'mansion-twilight',
    image: REAL_ESTATE_IMAGES.mansion,
    kicker: 'Port Harcourt Real Estate · Rumuodara Corridor',
    headlineLine1: 'Signature estates crafted',
    headlineAccent: 'for generational living.',
    subline:
      'Private residential sales, verified land acquisition, and commercial leasing anchored along Port Harcourt’s most strategic growth corridor.',
    locationNote: 'Km 5 Ahoada East – West Rd · V26P+XG Port Harcourt',
    alt: 'Modern luxury cantilevered villa at twilight with glowing glass walls and infinity pool',
  },
  {
    id: 'penthouse-sunset',
    image: REAL_ESTATE_IMAGES.penthouse,
    kicker: 'Private Brokerage & Executive Residences',
    headlineLine1: 'Spaces designed with',
    headlineAccent: 'quiet architectural poise.',
    subline:
      'We connect discerning families, diaspora buyers, and corporate leaders with vetted homes and executive apartments ready for immediate handover.',
    locationNote: 'Open 7 days · Morning & late-evening consultations',
    alt: 'Double-height luxury penthouse living room at golden sunset with travertine floors',
  },
  {
    id: 'gated-estate',
    image: REAL_ESTATE_IMAGES.estate,
    kicker: 'Master-Planned Land & Commercial Assets',
    headlineLine1: 'Clear titles. Prime corridors.',
    headlineAccent: 'Enduring asset value.',
    subline:
      'From serviced plots and gated communities to modern commercial plazas, every acquisition is verified, surveyed, and guided end to end.',
    locationNote: 'Direct line: 0803 313 3990 · Rivers State',
    alt: 'Aerial golden-hour view of a gated contemporary residential estate with landscaped boulevards',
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
    image: REAL_ESTATE_IMAGES.residential,
    alt: 'Contemporary luxury duplex exterior with cantilevered dark roofline and limestone walls',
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
    image: REAL_ESTATE_IMAGES.land,
    alt: 'Aerial view of surveyed green serviced estate land plots with paved boulevards at golden hour',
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
    image: REAL_ESTATE_IMAGES.commercial,
    alt: 'Sleek modern glass commercial office and retail plaza illuminated at dusk',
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
    image: REAL_ESTATE_IMAGES.estate,
    alt: 'Master-planned contemporary residential estate with manicured boulevards and villas',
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
    id: 'rumuodara-villas',
    category: 'Residential',
    title: 'Cantilevered Family Residences',
    corridor: 'Rumuodara & Eliozu Axis',
    specification: '4–5 Bed Detached · Private Compound',
    summary:
      'Architectural duplexes balancing generous parking, recessed terrace shading, and tranquil private courtyards minutes from East–West Road.',
    image: REAL_ESTATE_IMAGES.residential,
    alt: 'Luxury detached family duplex with stone cladding and warm soffit lights',
  },
  {
    id: 'twilight-estates',
    category: 'Residential',
    title: 'Waterfront-Inspired Executive Villas',
    corridor: 'GRA & Peter Odili Belt',
    specification: 'Pool Terrace · Smart Glazing',
    summary:
      'Statement homes crafted for entertaining, with double-height living volumes, deep overhangs, and refined stone-and-timber materiality.',
    image: REAL_ESTATE_IMAGES.mansion,
    alt: 'Executive modern villa at twilight with illuminated swimming pool',
  },
  {
    id: 'skyline-penthouses',
    category: 'Residential',
    title: 'Executive Penthouse Suites',
    corridor: 'Prime Central Port Harcourt',
    specification: 'Panoramic Windows · Private Lift Lobby',
    summary:
      'Lock-and-leave residences suited to senior executives, oil-and-gas consultants, and diaspora investors seeking effortless luxury.',
    image: REAL_ESTATE_IMAGES.penthouse,
    alt: 'Luxury penthouse salon at sunset with double-height glazing',
  },
  {
    id: 'serviced-plots',
    category: 'Land & Plots',
    title: 'Serviced Dry-Land Estate Plots',
    corridor: 'Ahoada East – West Corridor',
    specification: 'Surveyed · Gated Perimeter',
    summary:
      'Clean, build-ready plots positioned along expanding road infrastructure with clear access corridors and verifiable survey beacons.',
    image: REAL_ESTATE_IMAGES.land,
    alt: 'Surveyed residential estate plots with paved asphalt roads at sunset',
  },
  {
    id: 'corporate-plaza',
    category: 'Commercial',
    title: 'Flagship Retail & Office Plazas',
    corridor: 'Rumuodara Junction & Arterial Roads',
    specification: 'Double-Height Lobby · Stone Forecourt',
    summary:
      'Prestigious commercial environments engineered for banking halls, corporate headquarters, showrooms, and specialty retail.',
    image: REAL_ESTATE_IMAGES.commercial,
    alt: 'Modern dark-framed commercial plaza with glowing double-height glass lobby',
  },
  {
    id: 'master-community',
    category: 'Land & Plots',
    title: 'Master-Planned Residential Parcels',
    corridor: 'Greater Port Harcourt Expansion Zone',
    specification: 'Multi-Plot Allocations · Road Layout',
    summary:
      'Bulk acreage and estate-layout allocations tailored for cooperative groups, private developers, and generational land banking.',
    image: REAL_ESTATE_IMAGES.estate,
    alt: 'Aerial view of master-planned residential estate with tree-lined roads',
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
