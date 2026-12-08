/**
 * Service landing pages. One search intent per page.
 * Copy rules: 00_ENSO_BRAND_CORE — mechanisms, not promises; no invented track record.
 */
export interface Service {
  slug: string;
  nav: string;
  short: string;
  title: string;
  description: string;
  h1: string;
  lead: string;
  image: string;
  imageAlt: string;
  intro: string[];
  includes: { title: string; text: string }[];
  coast: { title: string; text: string }[];
  faq: { q: string; a: string }[];
}

export const services: Service[] = [
  {
    slug: 'home-renovation',
    nav: 'Full home renovation',
    short: 'Layout, installations, joinery and finishes, from survey to handover.',
    title: 'Home Renovation in Marbella & Costa del Sol · ENSŌ Builders',
    description:
      'Full home renovation from Fuengirola to Estepona. Our own team, a written fixed-scope quote, weekly reports while you are away, and one person who answers for the project.',
    h1: 'Full home renovation on the Costa del Sol.',
    lead: 'One team designs, engineers and builds your renovation, with our own crew on site. You get a written quote, a weekly report and one person who answers for the project.',
    image: '/illustrations/villa-section.svg',
    imageAlt: 'Section drawing of a two-storey house with construction details marked',
    intro: [
      'A full renovation touches everything at once: layout, plumbing, electrics, heating, joinery and finishes. Most problems appear where these meet. We draw those junctions before work starts, so decisions are taken on paper rather than on site.',
      'You approve the drawings, the scope and the budget. From then on, every change is priced in writing before it happens, and you follow progress in a weekly report wherever you are.',
    ],
    includes: [
      { title: 'Technical survey', text: 'Structure, installations, moisture and planning constraints checked before we quote.' },
      { title: 'Design and drawings', text: 'Layout, materials and construction details, with 3D visualisations from the same model.' },
      { title: 'Written quote', text: 'Priced by work package, with every assumption stated. No open allowances.' },
      { title: 'Our own team', text: 'Our crew on site, with specialist installers coordinated in one programme.' },
      { title: 'Weekly report', text: 'Progress, photographs, cost forecast and the decisions we need from you.' },
      { title: 'Handover and aftercare', text: 'Snagging, cleaning, an indexed handover file and a defined aftercare period.' },
    ],
    coast: [
      { title: 'Older installations', text: 'Many homes from the 1980s and 1990s still have original wiring, plumbing and drainage. We survey them before quoting, not after demolition.' },
      { title: 'Licences', text: 'Most renovations need a works licence or a declaración responsable at the town hall. We tell you at the survey stage which applies and what it means for the programme.' },
      { title: 'Community rules', text: 'Urbanisations and apartment buildings often restrict working hours, noise and access. We plan the works around them.' },
    ],
    faq: [
      { q: 'How long does a full home renovation take?', a: 'It depends on size and scope. A whole apartment typically takes a few months; a villa longer. You receive a programme with the quote, and we report against it every week.' },
      { q: 'Can I stay away while the works are done?', a: 'Yes. Most clients do. You approve decisions by email or video call, receive a weekly written report with photographs, and we hand back the keys when the house is finished and cleaned.' },
      { q: 'Do you do the design as well?', a: 'Yes. We design and build. If you already have an architect or interior designer, we work from their project instead.' },
    ],
  },
  {
    slug: 'kitchen-renovation',
    nav: 'Kitchens',
    short: 'New kitchens designed around how you cook, installed by our own team.',
    title: 'Kitchen Renovation in Marbella & Costa del Sol · ENSŌ Builders',
    description:
      'Kitchen renovation from Fuengirola to Estepona: layout, installations, cabinetry, worktops and lighting, with a written quote and our own team on site.',
    h1: 'Kitchen renovation, planned to the millimetre that matters.',
    lead: 'A kitchen is a dozen trades in a few square metres. We draw every outlet, pipe, appliance and joint first, then build it with our own team.',
    image: '/illustrations/kitchen.svg',
    imageAlt: 'Illustration of a kitchen with an island, pendant lights and a window',
    intro: [
      'Most kitchen problems are coordination problems: a socket behind an appliance, an extractor with nowhere to vent, a worktop joint in the wrong place. We resolve them in the drawings, before anything is ordered.',
      'You choose the finishes from real samples. We handle demolition, installations, cabinetry, stone and lighting in one programme, with one person to talk to.',
    ],
    includes: [
      { title: 'Layout and drawings', text: 'Work triangle, storage, appliances and lighting planned for how you actually cook.' },
      { title: 'Installations', text: 'Plumbing, electrics, extraction and gas brought up to current standards.' },
      { title: 'Cabinetry and worktops', text: 'Joinery, stone or compact worktops measured and templated on site.' },
      { title: 'Lighting', text: 'Task, ambient and accent lighting planned with the electrical layout.' },
      { title: 'Opening up', text: 'Removing walls to connect kitchen and living space, with structural checks first.' },
      { title: 'Clean handover', text: 'Appliances commissioned, everything tested, the space cleaned and ready to use.' },
    ],
    coast: [
      { title: 'Open-plan conversions', text: 'Many coastal homes have a closed kitchen. Opening it up is often possible, but walls must be checked before anything is removed.' },
      { title: 'Ventilation', text: 'Apartment buildings often limit where an extractor can vent. We confirm the route before the layout is fixed.' },
      { title: 'Outdoor kitchens', text: 'If you cook outside in summer, we can plan the terrace kitchen with the indoor one.' },
    ],
    faq: [
      { q: 'Can you renovate only the kitchen?', a: 'Yes. Kitchens are one of the projects we take on individually, as long as the standard of finish is the one we work to.' },
      { q: 'Do you supply the kitchen units?', a: 'Yes, or we install units you have chosen. Either way, we coordinate measurements, installations and fitting.' },
      { q: 'How long will I be without a kitchen?', a: 'It depends on scope. The programme in your quote shows the exact weeks, and we plan it for when you are away if you prefer.' },
    ],
  },
  {
    slug: 'bathroom-renovation',
    nav: 'Bathrooms',
    short: 'Waterproofed, tested and finished properly — the room where details show most.',
    title: 'Bathroom Renovation in Marbella & Costa del Sol · ENSŌ Builders',
    description:
      'Bathroom renovation from Fuengirola to Estepona: walk-in showers, waterproofing, underfloor heating and finishes, tested before tiling and built by our own team.',
    h1: 'Bathroom renovation, tested before it is tiled.',
    lead: 'Walk-in showers, waterproofing, underfloor heating and finishes. Every pipe is pressure-tested and photographed before it disappears behind tiles.',
    image: '/illustrations/bathroom.svg',
    imageAlt: 'Illustration of a bathroom with a walk-in shower, vanity and bath',
    intro: [
      'A bathroom fails where you cannot see it: falls, waterproofing, pipe joints. We detail them before work starts and test them before they are covered, so the finish is not hiding a problem.',
      'Whether it is one en-suite or every bathroom in the house, you get the same written quote, the same programme and the same reporting.',
    ],
    includes: [
      { title: 'Walk-in showers', text: 'Level-access showers with correct falls, linear drains and frameless glass.' },
      { title: 'Waterproofing', text: 'Membranes and details at every corner, threshold and penetration.' },
      { title: 'Underfloor heating', text: 'Warm floors for the winter months, zoned and controlled separately.' },
      { title: 'Tiling and stone', text: 'Large-format tiles and natural stone set out from a drawing, not on the spot.' },
      { title: 'Ventilation', text: 'Extraction sized to keep moisture and mould out, especially in closed-up homes.' },
      { title: 'Pressure-tested', text: 'Supply and waste tested and photographed before closing walls and floors.' },
    ],
    coast: [
      { title: 'Damp and mould', text: 'Homes left closed over summer often show mould in bathrooms. We treat the cause: ventilation, condensation or leaks.' },
      { title: 'Hard water', text: 'Water on parts of the coast is hard. We specify fittings and glass treatments that cope with it.' },
      { title: 'Several bathrooms at once', text: 'Renovating all bathrooms together saves time and disruption, and one programme covers them all.' },
    ],
    faq: [
      { q: 'Do you renovate a single bathroom?', a: 'Yes. Bathrooms are one of the projects we take on individually, finished to the same standard as a full renovation.' },
      { q: 'Can a bath be replaced with a walk-in shower?', a: 'Usually, yes. The survey confirms whether the floor and drainage allow a level-access shower.' },
      { q: 'Is underfloor heating worth it on the coast?', a: 'For homes used in winter, often yes. Tiled bathrooms are cold from November to March, and electric or water-based systems solve that.' },
    ],
  },
  {
    slug: 'apartment-renovation',
    nav: 'Apartments',
    short: 'Apartments and penthouses renovated within community rules and on programme.',
    title: 'Apartment Renovation in Marbella, Fuengirola & Mijas · ENSŌ Builders',
    description:
      'Apartment and penthouse renovation from Torreblanca to Estepona: layouts, kitchens, bathrooms, glazing and finishes, planned around community rules and your time away.',
    h1: 'Apartment and penthouse renovation.',
    lead: 'Brighter layouts, new kitchens and bathrooms, better glazing and a terrace you actually use. Planned around community rules and around your time away.',
    image: '/illustrations/apartment.svg',
    imageAlt: 'Illustration of an apartment living room opening onto a terrace with sea view',
    intro: [
      'Apartments have constraints villas do not: shared structure, community rules, lift access and neighbours. We plan the works around them, from deliveries to working hours.',
      'Many apartments on the coast were built for summer holidays. We renovate them for living all year, with better glazing, heating and storage.',
    ],
    includes: [
      { title: 'Layout changes', text: 'Opening kitchens, enlarging bathrooms, adding storage, with structural checks first.' },
      { title: 'Kitchens and bathrooms', text: 'Designed together, installed in one programme.' },
      { title: 'Glazing and terrace', text: 'New thermal windows and sliding doors, and terraces that work as outdoor rooms.' },
      { title: 'Heating and cooling', text: 'Efficient systems that keep the apartment comfortable in winter as well as summer.' },
      { title: 'Community coordination', text: 'Notices, protections, permitted hours and access agreed with the administrator.' },
      { title: 'Ready to live in', text: 'Cleaned, tested and documented when we hand back the keys.' },
    ],
    coast: [
      { title: 'Community approval', text: 'Some works need the community or the town hall to approve them. We check this before you commit.' },
      { title: 'Penthouses', text: 'Roof terraces need waterproofing details done right. We check the existing membrane before adding anything on top.' },
      { title: 'Summer restrictions', text: 'Some buildings restrict noisy work in July and August. We plan the programme accordingly.' },
    ],
    faq: [
      { q: 'Do I need permission from the community?', a: 'For interior works, usually only notice. For anything touching facades, terraces or shared structure, approval may be needed. We tell you which applies at the survey.' },
      { q: 'Can you renovate while I rent the apartment out?', a: 'Not at the same time, but we can plan the works for the low season so you lose as few bookings as possible.' },
      { q: 'Do you work in Fuengirola and Mijas?', a: 'Yes. We work from Torreblanca to Estepona, including Mijas Costa.' },
    ],
  },
  {
    slug: 'villa-renovation',
    nav: 'Villas',
    short: 'Comprehensive villa renovation, inside and out, under one programme.',
    title: 'Villa Renovation in Marbella, Benahavís & Estepona · ENSŌ Builders',
    description:
      'Villa renovation from Marbella to Estepona: survey, design, detail engineering, our own construction team, outdoor spaces and year-round comfort under one programme.',
    h1: 'Villa renovation, inside and out.',
    lead: 'From an outdated layout to a house that works in every season. Interiors, installations, comfort and outdoor spaces delivered as one project.',
    image: '/illustrations/hero-villa.svg',
    imageAlt: 'Illustration of a renovated two-storey villa with terrace and pool',
    intro: [
      'A villa renovation is several projects at once: the house, the installations, the comfort systems and the outdoor spaces. Run separately, they collide. We run them as one programme with one point of contact.',
      'Everything that will be built is drawn and approved first. The visualisations you sign off come from the same model we build from.',
    ],
    includes: [
      { title: 'Survey and feasibility', text: 'What the villa and its licence allow before you invest in design.' },
      { title: 'Design and detail engineering', text: 'Layout, materials and every junction resolved in drawings and 3D.' },
      { title: 'Structure and installations', text: 'Structural changes, new electrics, plumbing and drainage.' },
      { title: 'Year-round comfort', text: 'Insulation, glazing, heat pump and underfloor heating.' },
      { title: 'Outdoor living', text: 'Pool, terraces, stone, planting and lighting, designed with the interior.' },
      { title: 'Documented handover', text: 'As-built information, manuals and warranties in one indexed file.' },
    ],
    coast: [
      { title: 'Licences and legal status', text: 'Older villas sometimes include unregistered extensions. We flag it at survey stage so your lawyer can advise before works start.' },
      { title: 'Slopes and retaining walls', text: 'Hillside plots in Benahavís and above Marbella need drainage and retaining walls checked early.' },
      { title: 'Seasonal programme', text: 'We plan the noisiest phases for when you are away and finish before you return.' },
    ],
    faq: [
      { q: 'Should I renovate or rebuild?', a: 'It depends on structure, licence and what you want from the house. The survey answers that honestly before you spend on design.' },
      { q: 'Can you work with my architect?', a: 'Yes. We can build from your architect’s project and resolve the construction details with them.' },
      { q: 'How do I follow the works from abroad?', a: 'A weekly written report with photographs, cost forecast and pending decisions, plus calls whenever you need them.' },
    ],
  },
  {
    slug: 'year-round-comfort',
    nav: 'Year-round comfort',
    short: 'Insulation, glazing, heat pumps and underfloor heating for the winter months.',
    title: 'Insulation, Heating & Year-Round Comfort for Homes in Marbella · ENSŌ Builders',
    description:
      'Make a Costa del Sol home comfortable in winter: insulation, thermal glazing, heat pumps, underfloor heating, ventilation and damp control, designed as one system.',
    h1: 'A house built for July, made comfortable for January.',
    lead: 'Many homes on the coast are cold and damp in winter: little insulation, single glazing, no proper heating. We renovate them for the months you actually live there.',
    image: '/illustrations/comfort.svg',
    imageAlt: 'Section drawing of a wall with insulation, thermal glazing, heat pump and underfloor heating',
    intro: [
      'Winter on the Costa del Sol is mild outside and often cold inside. Stone floors, uninsulated walls and single glazing lose heat fast, and air-conditioning units are a poor way to heat a home.',
      'We treat comfort as one system: insulation, glazing, heating and ventilation sized together from a heat-loss calculation, not added piece by piece.',
    ],
    includes: [
      { title: 'Insulation', text: 'Walls, roofs and terraces insulated and detailed to avoid condensation.' },
      { title: 'Thermal glazing', text: 'Thermally broken frames and double or triple glazing, sized for winter and summer.' },
      { title: 'Heat pump', text: 'Air-to-water heat pump for heating, cooling and hot water.' },
      { title: 'Underfloor heating', text: 'Even, silent warmth under stone and timber floors, zoned by room.' },
      { title: 'Ventilation', text: 'Heat-recovery ventilation that keeps air fresh and dry while the house is closed.' },
      { title: 'Damp control', text: 'Causes diagnosed and treated at source, not painted over.' },
    ],
    coast: [
      { title: 'Closed in summer', text: 'Homes left closed for months collect moisture. Controlled ventilation prevents the musty smell on arrival.' },
      { title: 'Sun and glass', text: 'Glazing must keep winter heat in without overheating in summer. We specify both.' },
      { title: 'Running costs', text: 'Heat pumps and good insulation cost far less to run than heating with air-conditioning units.' },
    ],
    faq: [
      { q: 'Can comfort works be done without a full renovation?', a: 'Yes, but they work best designed with the rest of the house. We start with the same survey and a heat-loss calculation either way.' },
      { q: 'Is underfloor heating possible in an existing home?', a: 'Usually, yes, when floors are being replaced. Low-profile systems exist where floor height is limited.' },
      { q: 'Will the house stay cool in summer?', a: 'Yes. The same heat pump cools, and insulation and glazing reduce heat gain.' },
    ],
  },
  {
    slug: 'outdoor-living',
    nav: 'Outdoor living & pools',
    short: 'Pools, terraces, natural stone, planting and lighting, designed with the house.',
    title: 'Pools, Terraces & Outdoor Living in Marbella & Costa del Sol · ENSŌ Builders',
    description:
      'Outdoor renovation from Fuengirola to Estepona: cenote-style pools, terraces, natural stone, Mediterranean planting, lighting and outdoor audio, built by our own team.',
    h1: 'Pools, terraces and outdoor living.',
    lead: 'Water, stone, planting, light and sound designed with the house, so the terrace becomes another room rather than a garden added afterwards.',
    image: '/illustrations/outdoor.svg',
    imageAlt: 'Illustration of a natural stone pool with planting, loungers and garden lights',
    intro: [
      'Outdoor works fail below the surface: drainage, waterproofing, cable routes and pool plant decided too late. We draw them first, with the paving and the planting.',
      'From a terrace renovation to a new pool, the same rules apply: a written quote, our own team and a weekly report.',
    ],
    includes: [
      { title: 'Pools', text: 'New and renovated pools, including natural-stone cenote-style designs.' },
      { title: 'Terraces', text: 'Paving, waterproofing, pergolas and shade for terraces used all year.' },
      { title: 'Natural stone', text: 'Walls, cladding and paving with joints and falls detailed first.' },
      { title: 'Planting', text: 'Mediterranean planting chosen for exposure, irrigation and maturity.' },
      { title: 'Lighting', text: 'Ambient and accent lighting with concealed fittings and scenes.' },
      { title: 'Outdoor audio', text: 'Speakers concealed in stone and planting, zoned with the house.' },
    ],
    coast: [
      { title: 'Pool licences', text: 'New pools need a licence and must respect boundary distances. We check before design.' },
      { title: 'Terraces over rooms', text: 'A terrace above a room needs waterproofing done properly. We check the existing build-up first.' },
      { title: 'Water use', text: 'Dry years have brought water restrictions to the coast. We design irrigation and pools with water use in mind.' },
    ],
    faq: [
      { q: 'Can you renovate an existing pool?', a: 'Yes. Re-lining, new edges, stone surrounds, lighting and new plant are all common.' },
      { q: 'What is a cenote-style pool?', a: 'A pool with natural stone and organic edges that looks like a natural water basin, engineered like any other pool.' },
      { q: 'Can outdoor works be done with the house renovation?', a: 'Yes, and it is the best moment: drainage, cables and levels are planned once.' },
    ],
  },
];

export const serviceBySlug = Object.fromEntries(services.map((s) => [s.slug, s]));
