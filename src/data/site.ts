export type Project = {
  title: string;
  location?: string;
  category: 'Architectural' | 'Aquatics' | 'Lakes';
  image: string;
  description?: string;
};

export const projects: Project[] = [
  { title: 'Baylor University Medical Center', location: 'Dallas, Texas', category: 'Architectural', image: '/images/baylor-university-med-center.webp' },
  { title: 'Enclave Parkway', location: 'Houston, Texas', category: 'Architectural', image: '/images/enclave-parkway.webp' },
  { title: 'Grand Lakes', category: 'Architectural', image: '/images/grand-lakes.webp' },
  { title: 'La Cantera', location: 'San Antonio, Texas', category: 'Architectural', image: '/images/la-cantera.webp' },
  { title: 'Market Square Park', location: 'Houston, Texas', category: 'Architectural', image: '/images/market-square-park.webp' },
  { title: 'One Arts Plaza', location: 'Dallas, Texas', category: 'Architectural', image: '/images/one-arts-plaza-dallas.webp' },
  { title: 'Kelsey Seybold Main Campus', location: 'Houston, Texas', category: 'Architectural', image: '/images/kelsey-seybold-main-campus.webp' },
  { title: 'Main Street Square Fountain', category: 'Architectural', image: '/images/main-street-square-fountain.webp' },
  { title: 'Aquarium Restaurant Downtown', category: 'Aquatics', image: '/images/aquarium-restaurant-downtown.webp' },
  { title: 'San Angelo Pool', location: 'San Angelo, Texas', category: 'Aquatics', image: '/images/san-angelo-pool.webp' },
  { title: 'Block House Creek MUD', category: 'Aquatics', image: '/images/block-house-creek-mud.webp' },
  { title: 'Amarillo SE', location: 'Amarillo, Texas', category: 'Aquatics', image: '/images/amarillo-aquatics.webp' },
  { title: 'Administaff', category: 'Lakes', image: '/images/administaff-lake.webp' },
  { title: 'Cisco Systems Product Development Center', location: 'Richardson, Texas', category: 'Lakes', image: '/images/cisco-systems-lake.webp' },
];

export const serviceGroups = [
  {
    title: 'Assessment Services',
    intro: 'Understand existing conditions, systems and operating requirements before deciding what the project needs.',
    items: ['Site Survey', 'As Built Documents', 'Energy Audit', 'Maintenance Audit', 'Life Cycle Analysis', 'Code Compliance'],
  },
  {
    title: 'Planning Services',
    intro: 'Establish the project brief, evaluate alternatives and develop a practical route from feasibility to delivery.',
    items: ['Feasibility Studies', 'Master Planning', 'Program Development', 'Budgeting, Construction & O&M', 'Alternative Concepts', 'Phase Planning'],
  },
  {
    title: 'Design Services',
    intro: 'Coordinate the required disciplines and develop the technical information needed to build the water amenity.',
    items: ['Team Coordination', 'Conceptual Design', 'Design Development', 'Construction Documents', 'Modeling'],
  },
  {
    title: 'Construction Administration Services',
    intro: 'Provide technical support through procurement and construction, with clear review and coordination.',
    items: ['Bid Services', 'Construction Contract Negotiation', 'Construction Scheduling', 'Site Observation', 'Pay Application Review', 'Submittal Review'],
  },
  {
    title: 'Post Construction Services',
    intro: 'Help transition completed systems into operation and document the information needed to maintain them.',
    items: ['System Start Up', 'Effects Sequencing', 'Commissioning', 'Record Documents', 'O&M Documents', 'Maintenance Scheduling'],
  },
  {
    title: 'Legal and Litigation Support',
    intro: 'Apply water amenity engineering knowledge to investigations, disputes and proceedings.',
    items: ['Forensic Engineering', 'Expert Witness', 'Deposition Support', 'Litigation Testimony', 'Damage and Loss Assessments'],
  },
];

export const awards = [
  { organization: 'AIA (Houston Chapter)', entries: [
    '2007 Design Award, Sarofim Research Building, Houston, Texas',
    '2005 Design Award, Sarofim Research Building, Houston, Texas',
    '2004 Design Award, IBM / Tivoli Corporate Headquarters, Austin, Texas',
    '2000 Design Award, Cotswold 2000, Houston, Texas',
  ]},
  { organization: 'AIA (Western Mountain Region)', entries: [
    '2005 Merit Award, Austin City Hall, Austin, Texas',
  ]},
  { organization: 'ASLA (Texas Chapter)', entries: [
    '2011 Honor Award, Helios Plaza, Houston, Texas',
    '2010 Merit Award, Hermann Park Lake Plaza, Houston, Texas',
    '2009 Merit Award, The Shops at La Cantera, San Antonio, Texas',
    '2007 Merit Award, The Woodlands Forest Oasis, The Woodlands, Texas',
    '2006 Award of Excellence, Cy-Fair College, Cypress, Texas',
    '2006 Merit Award, Cisco Systems Product Development Center, Richardson, Texas',
    '2004 Merit Award, Nanhi City Center and Citizens Plaza, Nanhi, China',
    '2003 Merit Award, Hermann Park, McGovern Lake, Houston, Texas',
    '2002 Merit Award, Stolt-Neilsen Corporate Campus, Houston, Texas',
    '2002 Merit Award, Warren Medical Office Building, Tulsa, Oklahoma',
    '2001 Honor Award, Kelsey Seybold Main Campus, Houston, Texas',
    '1998 Merit Award, Forbidden Gardens, Katy, Texas',
    '1997 Merit Award, Exxon Brookhollow Heart of the Campus, Houston, Texas',
    '1995 Award of Excellence, St. Michael Rehabilitation Hospital, Texarkana, Texas',
  ]},
  { organization: 'ASLA (Louisiana Chapter)', entries: [
    '2002 Honor Award, Fountainbleu State Park, Mandeville, Louisiana',
  ]},
  { organization: 'ASLA', entries: [
    '2005 Award of Excellence in General Design, The Heart of the Park, Houston, Texas',
  ]},
  { organization: 'Greater Houston Preservation Alliances', entries: [
    '2001 Good Brick Award, Hermann Park McGovern Lake Expansion, Houston, Texas',
  ]},
  { organization: 'Houston Business Journal', entries: [
    '2006 Best Mixed Use Development Award, Sugar Land Town Square, Sugar Land, Texas',
    '2005 Best Community Impact Award, Sugar Land Town Square, Sugar Land, Texas',
  ]},
  { organization: 'ICSC International Design and Development', entries: [
    '2007 Design Award, The Shops at La Cantera, San Antonio, Texas',
  ]},
  { organization: 'NSPI', entries: [
    '2002 Award of Excellence, Forest Oasis Resort Pool Complex, The Woodlands, Texas',
  ]},
];

export const contact = {
  phone: '+1 (713) 532-2007',
  phoneHref: '+17135322007',
  email: 'hbeckwith@waterscapeconsultants.com',
  address: '11002 Maize Lane, Houston, TX 77041',
  fax: '+1 (713) 532-2170',
};
