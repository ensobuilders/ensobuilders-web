/**
 * ENSŌ Builders — site copy (British English).
 * Source of truth: 00_ENSO_BRAND_CORE (Claude Docs, 8 Dec 2026).
 * Rules: no "luxury" in headlines; every claim points to a mechanism or a document;
 * never imply a track record ENSŌ does not have yet.
 */

export const site = {
  name: 'ENSŌ Builders',
  legalName: 'ENSŌ Builders', // TODO: razón social y CIF para aviso legal
  email: 'info@ensobuilders.es',
  phone: '', // TODO: +34 … (WhatsApp)
  city: 'Marbella',
  region: 'Málaga',
  geo: { lat: 36.5101, lng: -4.8825 },
  areas: [
    'Fuengirola · Torreblanca',
    'Mijas Costa',
    'Marbella East',
    'Marbella',
    'Golden Mile',
    'Nueva Andalucía',
    'Sierra Blanca',
    'San Pedro',
    'Benahavís',
    'Estepona',
  ],
  areaSpan: 'From Torreblanca to Estepona',
  tagline: 'The standard you expect at home. Built in the Mediterranean.',
  description:
    'Design-and-build firm on the Costa del Sol, from Torreblanca to Estepona, for international homeowners. Renovation of villas, penthouses and apartments, year-round comfort and outdoor living.',
};

export const nav = [
  { href: '/services', label: 'Services' },
  { href: '/how-we-work', label: 'How we work' },
  { href: '/areas', label: 'Areas' },
  { href: '/faq', label: 'FAQ' },
] as const;

export const pending = 'Visualisation to come';

export const trust = [
  { title: 'Our own team', text: 'Our crew on site, not a chain of subcontractors.' },
  { title: 'Written quote', text: 'Scope and price fixed in writing before you sign.' },
  { title: 'Weekly report', text: 'Photos, progress and costs, wherever you are.' },
  { title: 'One person', text: 'A partner of the firm answers for your project.' },
];

export const home = {
  title: 'Renovation Company in Marbella & Costa del Sol · ENSŌ Builders',
  description:
    'Home, villa, apartment, kitchen and bathroom renovation from Fuengirola to Estepona. Our own team, a written fixed-scope quote, weekly reports while you are away. Free first visit.',
  hero: {
    label: 'Renovation · Fuengirola to Estepona',
    h1: 'Renovation on the Costa del Sol, done properly.',
    lead: 'Homes, villas, apartments, kitchens and bathrooms. Our own team on site, a written quote before you sign, and a weekly report while you are away.',
    cta: 'Get a quote',
    secondary: 'See our services',
    note: 'Free first visit · Reply within 2 working days',
    imageAlt: 'Visualisation of a renovated living room with stone wall, timber beams and large sliding doors to a terrace and pool with sea view',
  },
  services: {
    label: 'Services',
    h2: 'Whatever you want to renovate.',
    text: 'From one bathroom to the whole house. The same method, the same written quote, the same standard of finish.',
  },
  method: {
    label: 'How we work',
    h2: 'Resolved on paper before it is built.',
    text: 'Every renovation follows the same five stages. Each one ends with a document you approve before the next one starts.',
    steps: ['Free first visit', 'Survey and drawings', 'Written quote and programme', 'Construction with weekly reports', 'Handover and aftercare'],
    link: 'The full method',
  },
  away: {
    label: 'Renovate while you are away',
    h2: 'Leave in spring. Come back to a finished home.',
    text: 'Many owners spend part of the year abroad. We plan the works around your absence and keep you informed every week, so you can follow everything from home.',
    points: [
      { title: 'Weekly report', text: 'Progress, photographs, cost forecast and the decisions we need from you, in writing.' },
      { title: 'Decisions by email or video', text: 'Samples sent to you, choices confirmed in writing, nothing decided without you.' },
      { title: 'Keys before you return', text: 'Finished, tested and cleaned, with the handover file ready.' },
    ],
  },
  ensō: {
    label: 'Why ENSŌ',
    h2: 'One continuous line, from first drawing to handover.',
    text: 'The ensō is the circle drawn in a single stroke. It is how we run a renovation: design, engineering and construction held by one team, without the gaps where projects usually go wrong.',
  },
  areas: { label: 'Areas', h2: 'From Torreblanca to Estepona.' },
  faq: { label: 'FAQ', h2: 'Questions owners ask us first.', link: 'All questions' },
  final: {
    h2: 'Tell us about your home.',
    text: 'Two minutes to send, a partner of the firm reads it. The first visit is free and without commitment.',
    cta: 'Get a quote',
  },
};

export const method = {
  title: 'How We Work · Renovation Method, Quotes & Weekly Reports · ENSŌ Builders',
  description:
    'How ENSŌ Builders runs a renovation in Marbella: technical survey, detail engineering, written scope and budget, single-point construction with weekly reports, handover and aftercare.',
  label: 'How we work',
  h1: 'The Total Build System.',
  lead: 'Five stages and one person who answers for the project. Each stage ends with a document you approve before the next one starts.',
  receive: 'You receive',
  steps: [
    {
      n: '01',
      title: 'First visit and survey',
      text: 'The first visit is free. We then inspect structure, installations, moisture and planning constraints, and establish what the house allows before any design commitment.',
      receive: 'A survey report with constraints, risks and a first cost range.',
    },
    {
      n: '02',
      title: 'Design and detail engineering',
      text: 'Layout, materials, junctions, joinery and installations are resolved in drawings and a 3D model. Visualisations are produced from that same model.',
      receive: 'Approved drawings, details and visualisations.',
    },
    {
      n: '03',
      title: 'Scope, budget and programme',
      text: 'The scope is written line by line, the budget is priced by work package with its assumptions stated, and the programme is planned around your time away.',
      receive: 'A signed scope, budget and programme.',
    },
    {
      n: '04',
      title: 'Construction',
      text: 'Our site management coordinates procurement and trades in one sequence. Installations are inspected and photographed before they are covered.',
      receive: 'A weekly report: progress, photographs, cost forecast and decisions pending.',
    },
    {
      n: '05',
      title: 'Handover and aftercare',
      text: 'Snagging, commissioning and cleaning, then a documented handover and a defined aftercare period.',
      receive: 'An indexed handover file and a named aftercare contact.',
    },
  ],
  change: {
    label: 'Change control',
    h2: 'Changes happen. What matters is how they are handled.',
    text: 'After stage 03, any change, whether you ask for it or we find it on site, is assessed in writing for cost and programme before you approve it. Nothing is added to the budget without your signature.',
  },
  team: {
    label: 'Who you deal with',
    h2: 'A partner of the firm answers for your project.',
    text: 'Not a salesperson and not a call centre. The same partner who visits the house writes the scope, follows the works and signs off the handover. On site, our own construction team does the work.',
  },
  cta: { h2: 'Every project starts with a survey.', text: 'Tell us about the house and we will tell you what the first visit involves.', button: 'Start a project enquiry' },
};

export const partners = {
  title: 'Partner programme for estate agents · ENSŌ Builders',
  description: 'For estate agents and property managers on the Costa del Sol: a visual concept and an indicative renovation cost range within 72 hours.',
  label: 'Partner programme',
  h1: 'A technical partner for houses that need work.',
  lead: 'For estate agents and property managers between Fuengirola and Estepona working with international buyers.',
  problem: {
    h2: 'Renovation is where buyers stall.',
    text: 'Unknown cost, unknown timeline and building in another country. A house that needs work stays on the market while the buyer waits for a certainty no one has given them.',
  },
  offer: {
    label: 'The 72-hour renovation brief',
    h2: 'Give the buyer a picture, and a number with its reasoning.',
    items: [
      { title: 'Visual concept', text: 'The main spaces re-imagined, so the buyer sees the result rather than the work.' },
      { title: 'Indicative cost range', text: 'A range by scope, with every assumption written down. Not a quotation: a firm budget follows our survey.' },
      { title: 'Technical notes', text: 'The visible risks and constraints that will shape the renovation, stated plainly.' },
    ],
    note: 'Delivered within 72 hours of confirming the brief, based on the plans and photographs available. We take a limited number of briefs each month.',
  },
  how: {
    h2: 'How it works.',
    steps: [
      'Send the listing and what the buyer wants to achieve.',
      'We confirm within one working day whether the house fits our scope.',
      'The renovation brief reaches you within 72 hours of confirmation.',
      'If the buyer goes ahead, the project starts with a technical survey.',
    ],
  },
  formH2: 'Request a renovation brief.',
};

export const enquiry = {
  title: 'Project enquiry · ENSŌ Builders, Marbella',
  description: 'Tell us about your home between Fuengirola and Estepona. Enquiries for renovation, year-round comfort and outdoor living.',
  label: 'Project enquiry',
  h1: 'Tell us about the house.',
  lead: 'A few questions so we can reply with something useful. Every enquiry is read by a partner of the firm.',
  aside: {
    h2: 'Good to know',
    items: [
      'We renovate villas, penthouses and apartments from Torreblanca to Estepona, and the outdoor spaces around them.',
      'We work with our own construction team, and one partner answers for each project.',
      'If you are still buying, we can start with a pre-purchase survey.',
      'We do not do repairs or maintenance call-outs.',
    ],
  },
};

export const thanks = {
  title: 'Enquiry received · ENSŌ Builders',
  h1: 'Thank you. Your enquiry has been received.',
  text: 'A partner of the firm will read it and reply by email with the next step.',
  back: 'Back to the home page',
};

export const form = {
  profile: { label: 'You are', options: { owner: 'Homeowner', buyer: 'Buying a property', agent: 'Estate agent or property manager' } },
  country: { label: 'Home country', placeholder: 'e.g. Sweden' },
  location: { label: 'Where is the house?', other: 'Elsewhere on the Costa del Sol' },
  scope: {
    label: 'What are you planning?',
    options: {
      renovation: 'Full renovation',
      partial: 'Kitchen, bathrooms or suite',
      comfort: 'Renovation with year-round comfort upgrade',
      outdoor: 'Outdoor living & pool',
      both: 'House and outdoor spaces',
      survey: 'Pre-purchase survey',
    },
  },
  budget: {
    label: 'Estimated investment',
    hint: 'Construction and fit-out, excluding VAT.',
    options: {
      lt50: 'Below €50,000',
      '50-150': '€50,000 – €150,000',
      '150-300': '€150,000 – €300,000',
      '300-600': '€300,000 – €600,000',
      '600-1200': '€600,000 – €1.2M',
      gt1200: 'Above €1.2M',
      tbd: 'Not yet known',
    },
  },
  status: { label: 'The property is', options: { owned: 'Already ours', acquisition: 'Being purchased', evaluating: 'Still looking' } },
  away: { label: 'When are you usually away from the house?', placeholder: 'e.g. May to October' },
  start: { label: 'Ideal start', placeholder: 'e.g. May 2027' },
  name: 'Full name',
  email: 'Email',
  phone: 'Phone or WhatsApp',
  phoneHint: 'With country code, e.g. +46',
  notes: 'Anything else',
  notesPlaceholder: 'Size of the house, what you want to change, any drawings or architect already involved.',
  consent: 'I agree to ENSŌ Builders using these details to reply to my enquiry, as described in the',
  submit: 'Send enquiry',
  sending: 'Sending…',
  error: 'Your enquiry could not be sent. Please try again, or write to',
  listing: 'Listing link',
  agency: 'Agency',
  objective: 'What does the buyer want to achieve?',
  objectivePlaceholder: 'Intended use, changes they have mentioned, any budget indication.',
  urgency: { label: 'Timing', options: { week: 'Offer this week', month: 'Within the month', open: 'No fixed date' } },
  submitPartner: 'Request brief',
};
