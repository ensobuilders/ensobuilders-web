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
  { key: 'renovations', label: 'Renovation' },
  { key: 'comfort', label: 'Year-round comfort' },
  { key: 'outdoor', label: 'Outdoor living' },
  { key: 'method', label: 'How we work' },
] as const;

export const pending = 'Visualisation to come — ENSŌ project imagery';

export const home = {
  title: 'ENSŌ Builders · Design & build renovation in Marbella and the Costa del Sol',
  description:
    'Design-and-build renovation from Torreblanca to Estepona. A written scope, a line-item budget, our own team, year-round comfort and weekly reporting while you are away.',
  hero: {
    label: 'Design & build · Costa del Sol',
    h1: 'Every detail resolved before it is built.',
    lead: 'Renovation of villas, penthouses and apartments for homeowners who expect things done properly. A written scope, a line-item budget, our own team on site, and one person who answers for the project.',
    cta: 'Start a project enquiry',
    secondary: 'How we work',
  },
  intro: {
    label: 'ENSŌ',
    h2: 'One continuous line, from first drawing to handover.',
    body: [
      'The ensō is the circle drawn in a single stroke. It is how we run a renovation: design, engineering and construction held by one team, without the gaps where projects usually drift.',
      'Junctions, installations and finishes are drawn and approved before work starts. The house you sign off on paper is the house you receive.',
    ],
  },
  pillars: {
    label: 'What we do',
    h2: 'Three disciplines, delivered as one project.',
    items: [
      {
        key: 'renovations',
        n: '01',
        title: 'Renovation',
        text: 'Homes renovated from survey to handover: layout, installations, joinery and finishes, built by our own team under one programme.',
      },
      {
        key: 'comfort',
        n: '02',
        title: 'Year-round comfort',
        text: 'Insulation, glazing, heating and ventilation for a house that is as comfortable in January as it is in July.',
      },
      {
        key: 'outdoor',
        n: '03',
        title: 'Outdoor living',
        text: 'Pools, natural stone, planting, lighting and sound, designed with the house rather than added to it.',
      },
    ],
  },
  away: {
    label: 'Renovate while you are away',
    h2: 'Leave in spring. Come back to a finished house.',
    text: 'Most of the work happens while you are back home. We plan the programme around your return, and you follow it from there.',
    points: [
      { title: 'Weekly report', text: 'Progress, photographs, cost forecast and the decisions we need from you, every week, in writing.' },
      { title: 'One contact', text: 'One named person who answers for the project. In English, by email, phone or video call.' },
      { title: 'Keys before you return', text: 'Snagging and cleaning done, the handover file ready, the house warm.' },
    ],
  },
  standard: {
    label: 'Our standard',
    h2: 'What you can hold us to.',
    items: [
      { title: 'Written scope', text: 'What is included, what is excluded and which decisions are still open, before you sign.' },
      { title: 'Line-item budget', text: 'Priced by work package with every assumption stated. Any change is priced in writing before you approve it.' },
      { title: 'Checked before it is covered', text: 'Installations are tested and photographed before they disappear behind finishes.' },
      { title: 'Documented handover', text: 'An indexed handover file and a defined aftercare period for every house we deliver.' },
    ],
  },
  partners: {
    label: 'For estate agents',
    h2: 'A buyer hesitating over a house that needs work?',
    text: 'We prepare a visual concept and an indicative cost range, with its assumptions in writing, within 72 hours.',
    link: 'Partner programme',
  },
  final: {
    h2: 'Tell us about the house.',
    text: 'A few questions help us reply with something useful. Every enquiry is read by a partner of the firm.',
    cta: 'Start a project enquiry',
  },
};

export const renovations = {
  title: 'Villa & apartment renovation from Fuengirola to Estepona · ENSŌ Builders',
  description:
    'Turnkey renovation in Marbella, Mijas, Fuengirola, Benahavís and Estepona: technical survey, detail engineering, line-item budget, our own construction team, handover and aftercare.',
  label: 'Renovation',
  h1: 'Renovation, from survey to handover.',
  lead: 'One team designs, engineers and builds, with our own crew on site. You deal with one person, and everything that will be built is drawn and approved first.',
  scopeLabel: 'Scope',
  scopeH2: 'What a renovation with us includes.',
  scope: [
    { title: 'Technical survey', text: 'Structure, installations, moisture and planning constraints, assessed before any figure is quoted.' },
    { title: 'Design and detail engineering', text: 'Layout, materials and every junction, opening and concealed installation, drawn and validated in 3D.' },
    { title: 'Line-item budget', text: 'Priced by work package, with every assumption stated. No open allowances.' },
    { title: 'Construction', text: 'Our own team on site, with specialist installers coordinated in the same programme and reported to you every week.' },
    { title: 'Handover', text: 'Snagging, commissioning, cleaning, and an indexed file with as-built information, manuals and warranties.' },
    { title: 'Aftercare', text: 'A defined aftercare period and a named contact once you have moved back in.' },
  ],
  drawn: {
    label: 'Drawn before it is built',
    h2: 'The visualisations you approve come from the model we build from.',
    body: [
      'If a detail cannot be built as drawn, you find out at the design stage, when changing it costs a drawing rather than a demolition.',
      'Before each work package goes to site, we check dimensions, access, interfaces with other trades and the approvals it depends on.',
    ],
  },
  fit: {
    label: 'Projects we take on',
    h2: 'Whole homes, and the rooms that matter most.',
    text: 'Our focus is comprehensive renovation of villas, penthouses and apartments: layout changes, new installations, joinery and finishes, often together with the outdoor spaces. We also take on kitchens, bathrooms and suites where the standard of finish is the same. We do not do repairs or maintenance call-outs.',
  },
  cta: { h2: 'Planning a renovation?', text: 'Tell us about the house, what you would like to change and when you will be away.', button: 'Start a project enquiry' },
};

export const comfort = {
  title: 'Insulation, heating & year-round comfort for villas in Marbella · ENSŌ Builders',
  description:
    'Make a Mediterranean villa comfortable in winter: insulation, high-performance glazing, heat pumps, underfloor heating, ventilation and damp control, designed as one system.',
  label: 'Year-round comfort',
  h1: 'A house built for the summer, made comfortable for the winter.',
  lead: 'Many houses on the coast were designed for July. In January they are cold and damp: little or no insulation, single glazing, no proper heating. We renovate them for the months you actually live there.',
  problemLabel: 'Where the winter gets in',
  problems: [
    { title: 'Walls and roof', text: 'Uninsulated walls, roofs and terraces lose heat and let cold surfaces gather condensation.' },
    { title: 'Windows', text: 'Single glazing and poorly sealed frames are often the largest heat loss in the house.' },
    { title: 'Heating', text: 'Portable heaters and air conditioning units used as heating: noisy, uneven and expensive to run.' },
    { title: 'Damp', text: 'Rising damp, condensation and closed-up houses over summer lead to mould and a musty smell on arrival.' },
  ],
  solutionLabel: 'What we install',
  solutionH2: 'Comfort designed as a system, not added piece by piece.',
  solutions: [
    { title: 'Insulation', text: 'Walls, roofs and terraces insulated and detailed to avoid thermal bridges and condensation.' },
    { title: 'Glazing and frames', text: 'Thermally broken frames and double or triple glazing, sized for both winter heat loss and summer sun.' },
    { title: 'Heat pump', text: 'Air-to-water heat pump for heating, cooling and hot water, sized from a heat-loss calculation.' },
    { title: 'Underfloor heating', text: 'Even, silent warmth under stone and timber floors, zoned by room.' },
    { title: 'Ventilation', text: 'Mechanical ventilation with heat recovery, keeping the air fresh and dry while the house is closed.' },
    { title: 'Damp control', text: 'Causes diagnosed and treated at source, not painted over.' },
  ],
  note: 'Comfort works give the best result when they are designed with the rest of the renovation. Where they are carried out on their own, we start with the same survey and heat-loss calculation.',
  cta: { h2: 'Cold in January?', text: 'Tell us about the house and how you use it through the year.', button: 'Start a project enquiry' },
};

export const outdoor = {
  title: 'Outdoor living, pools & natural stone in Marbella · ENSŌ Builders',
  description:
    'Outdoor architecture from Fuengirola to Estepona: cenote-style pools, natural stone, Mediterranean planting, architectural lighting and integrated outdoor audio.',
  label: 'Outdoor living',
  h1: 'The terrace as another room of the house.',
  lead: 'Water, stone, planting, light and sound, designed with the interior so that inside and outside read as one continuous space.',
  itemsLabel: 'What we build',
  itemsH2: 'Five disciplines, one set of drawings.',
  items: [
    { title: 'Cenote-style pools', text: 'Natural-stone pools with organic edges, engineered from the outset for waterproofing, filtration and maintenance access.' },
    { title: 'Natural stone', text: 'Stone selected, cut and laid for paving, walls and cladding, with joints, falls and edges detailed before installation.' },
    { title: 'Planting', text: 'Mediterranean planting chosen for exposure, irrigation and how it will look in ten years, integrated with levels and shade.' },
    { title: 'Lighting', text: 'Ambient and accent lighting planned with the electrical layout, fittings concealed, scenes set for evenings and for the view.' },
    { title: 'Outdoor audio', text: 'Speakers concealed in stone, planting and structure, cabled and zoned with the rest of the house.' },
  ],
  detail: {
    label: 'Detail before stone',
    h2: 'Outdoor works fail below the surface.',
    body: [
      'Drainage, waterproofing, cable routes and pool plant are often decided late, once the stone is already on site. That is where leaks, standing water and visible cables come from.',
      'We draw them first. Falls, sleeves, plant rooms and lighting circuits are resolved in the same model as the paving and the planting, before excavation begins.',
    ],
  },
  cta: { h2: 'Planning the outdoor spaces?', text: 'Tell us about the plot, the house and how you want to use the outside.', button: 'Start a project enquiry' },
};

export const method = {
  title: 'How we work: the Total Build System · ENSŌ Builders',
  description:
    'How ENSŌ Builders runs a renovation in Marbella: technical survey, detail engineering, written scope and budget, single-point construction with weekly reports, handover and aftercare.',
  label: 'How we work',
  h1: 'The Total Build System.',
  lead: 'Five stages and one person who answers for the project. Each stage ends with a document you approve before the next one starts.',
  receive: 'You receive',
  steps: [
    {
      n: '01',
      title: 'Survey and feasibility',
      text: 'We inspect structure, installations, moisture and planning constraints, and establish what the house allows before any design commitment.',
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
  founder: {
    label: 'Who answers for your project',
    name: 'Simón Martínez',
    role: 'Partner · Design, engineering and quality',
    bio: 'Simón brings eight years in real estate and commercial work and direct experience managing high-end construction in Marbella. He trained in Product Design Engineering at EAFIT and in Construction Organisation and Control at Guadalpín. At ENSŌ he leads design, detail engineering and quality control.',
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
