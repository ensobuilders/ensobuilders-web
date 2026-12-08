/** Area landing pages — local search intent ("renovation + town"). Each has its own content. */
export interface Area {
  slug: string;
  name: string;
  title: string;
  description: string;
  h1: string;
  lead: string;
  body: string[];
  places: string[];
  homes: string[];
  geo: { lat: number; lng: number };
}

export const areas: Area[] = [
  {
    slug: 'renovation-marbella',
    name: 'Marbella',
    title: 'Renovation Company in Marbella · Villas, Apartments, Kitchens · ENSŌ Builders',
    description:
      'Renovation in Marbella, Nueva Andalucía, the Golden Mile, Sierra Blanca and San Pedro: full homes, villas, apartments, kitchens and bathrooms, with our own team and a written quote.',
    h1: 'Renovation in Marbella.',
    lead: 'From apartments near the centre to villas in Nueva Andalucía and Sierra Blanca, we renovate homes across Marbella with our own team and a written quote.',
    body: [
      'Marbella’s housing spans six decades: Andalusian-style villas from the 1970s and 1980s, golf-side apartments in Nueva Andalucía, beachside complexes on the Golden Mile and newer contemporary homes. Each comes with its own issues, from original installations and dated layouts to roof terraces that need new waterproofing.',
      'Many owners in Marbella spend part of the year abroad. We plan works around your absence, report every week in writing, and hand back the keys when the house is finished.',
    ],
    places: ['Nueva Andalucía', 'Golden Mile', 'Sierra Blanca', 'Marbella centre', 'Marbella East · Elviria', 'San Pedro de Alcántara', 'Puerto Banús', 'Guadalmina'],
    homes: ['Villa renovation', 'Apartment and penthouse renovation', 'Kitchens and bathrooms', 'Pools and terraces'],
    geo: { lat: 36.5101, lng: -4.8825 },
  },
  {
    slug: 'renovation-estepona',
    name: 'Estepona',
    title: 'Renovation Company in Estepona · Homes, Villas & Apartments · ENSŌ Builders',
    description:
      'Renovation in Estepona, from the old town to the New Golden Mile and the hills: full home renovation, villas, apartments, kitchens, bathrooms and outdoor spaces.',
    h1: 'Renovation in Estepona.',
    lead: 'Townhouses in the old town, apartments on the New Golden Mile and villas in the hills. We renovate them with our own team, a written quote and weekly reports.',
    body: [
      'Estepona combines a traditional old town with fast-growing residential areas along the coast and up into the hills. Townhouses need careful work around shared walls and narrow access; hillside villas need drainage and terraces checked; coastal apartments often need new glazing and comfort upgrades.',
      'Whatever the property, the method is the same: survey first, drawings and a written quote, then our own team on site and a report every week.',
    ],
    places: ['Estepona old town', 'New Golden Mile', 'El Paraíso', 'Atalaya', 'Selwo', 'Cancelada', 'Valle Romano'],
    homes: ['Townhouse renovation', 'Apartment renovation', 'Villa renovation', 'Outdoor living and pools'],
    geo: { lat: 36.4276, lng: -5.1463 },
  },
  {
    slug: 'renovation-benahavis',
    name: 'Benahavís',
    title: 'Villa Renovation in Benahavís · ENSŌ Builders',
    description:
      'Villa renovation in Benahavís, La Zagaleta, El Madroñal and Los Arqueros: design, detail engineering, comfort upgrades and outdoor spaces with our own construction team.',
    h1: 'Villa renovation in Benahavís.',
    lead: 'Hillside villas with views, slopes and big outdoor spaces. We renovate them as one project: house, comfort systems, terraces and pool.',
    body: [
      'Benahavís is villa country: large plots on slopes, gated communities and views to the coast. Renovations here often combine interior work with retaining walls, drainage, terraces and pools, all of which need planning before excavation starts.',
      'Gated communities also have their own rules on access, deliveries and working hours. We agree them with the community before work starts.',
    ],
    places: ['La Zagaleta', 'El Madroñal', 'Los Arqueros', 'Monte Mayor', 'La Quinta', 'Benahavís village'],
    homes: ['Villa renovation', 'Year-round comfort upgrades', 'Pools and terraces', 'Kitchens and bathrooms'],
    geo: { lat: 36.5236, lng: -5.0464 },
  },
  {
    slug: 'renovation-mijas',
    name: 'Mijas Costa',
    title: 'Renovation Company in Mijas Costa · Calahonda, La Cala, Riviera · ENSŌ Builders',
    description:
      'Renovation in Mijas Costa: Calahonda, La Cala, Riviera del Sol and El Chaparral. Apartments, townhouses and villas renovated with our own team and a written quote.',
    h1: 'Renovation in Mijas Costa.',
    lead: 'Apartments, townhouses and villas in Calahonda, La Cala and Riviera del Sol, renovated for living all year, not just for the summer.',
    body: [
      'Much of Mijas Costa was built in the 1980s and 1990s as holiday homes. Today many of those properties are lived in for months at a time, and they show it: closed kitchens, small bathrooms, single glazing and no real heating.',
      'We renovate them for year-round living: better layouts, new kitchens and bathrooms, thermal glazing and efficient heating, planned around community rules and your time away.',
    ],
    places: ['Calahonda', 'La Cala de Mijas', 'Riviera del Sol', 'El Chaparral', 'Miraflores', 'Calanova'],
    homes: ['Apartment renovation', 'Townhouse renovation', 'Year-round comfort upgrades', 'Kitchens and bathrooms'],
    geo: { lat: 36.5045, lng: -4.7189 },
  },
  {
    slug: 'renovation-fuengirola',
    name: 'Fuengirola',
    title: 'Renovation Company in Fuengirola & Torreblanca · ENSŌ Builders',
    description:
      'Renovation in Fuengirola, Torreblanca and Los Boliches: apartments, penthouses and houses, kitchens and bathrooms, with our own team, a written quote and weekly reports.',
    h1: 'Renovation in Fuengirola and Torreblanca.',
    lead: 'Apartments and penthouses by the sea, houses on the hill in Torreblanca. Renovated properly, with one person who answers for the project.',
    body: [
      'Fuengirola is mostly apartments: seafront blocks, penthouses with large terraces and complexes in Los Boliches and Torreblanca. Works here are shaped by community rules, lift access and shared installations, and penthouse terraces often need new waterproofing.',
      'We plan around all of it, keep the neighbours informed through the administrator and report to you every week.',
    ],
    places: ['Torreblanca', 'Los Boliches', 'Fuengirola centre', 'Carvajal', 'Los Pacos', 'El Higuerón'],
    homes: ['Apartment and penthouse renovation', 'Kitchens and bathrooms', 'Terrace renovation', 'Year-round comfort upgrades'],
    geo: { lat: 36.5397, lng: -4.6247 },
  },
];

export const areaBySlug = Object.fromEntries(areas.map((a) => [a.slug, a]));
