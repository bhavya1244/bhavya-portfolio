export type CategoryKey = 'ALL' | 'MONOGRAMS' | 'WORDMARKS' | 'SYMBOLS';

export const CATEGORIES: CategoryKey[] = [
  'ALL',
  'MONOGRAMS',
  'WORDMARKS',
  'SYMBOLS'
];

export const CONTACT_INFO = {
  name: 'bhavya.',
  role: 'BRAND IDENTITY DESIGNER',
  location: 'BLR, IN',
  email: 'bhavyabollineni1244@gmail.com',
  // Drop your custom brand logo at public/logo.svg and set logoSvg: '/logo.svg'
  logoSvg: null as string | null,
  socials: [
    {
      label: 'Instagram',
      url: 'https://www.instagram.com/kriative_jooz?jplx=Ymp1eWpzNHV2bWk='
    },
    {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/bhavya-bollineni-b1b643228?utm_source=share_via&utm_content=profile&utm_medium=member_android'
    }
  ]
};

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  client: string;
  year: string;
  category: Exclude<CategoryKey, 'ALL'>;
  logoType: 'Monogram' | 'Wordmark' | 'Symbol' | 'Combination Mark' | 'Brandmark';
  processNotes: string;
  finalLogo: string;
  processImage?: string;
  mockups: string[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: '01',
    slug: 'cube-r',
    title: 'Cube R',
    client: 'Cube R Group',
    year: '2025',
    category: 'MONOGRAMS',
    logoType: 'Monogram',
    processNotes:
      "60° isometric cube carving a negative-space 'R' on a modular grid for a centralized venture ecosystem.",
    finalLogo: '/projects/cube-r/final.svg',
    processImage: '/projects/cube-r/process.png',
    mockups: [
      '/projects/cube-r/mockup-1.png',
      '/projects/cube-r/mockup-2.png',
      '/projects/cube-r/mockup-3.png'
    ]
  },
  {
    id: '02',
    slug: 'phamagen-ai',
    title: 'Phamagen.ai',
    client: 'Phamagen.ai',
    year: '2025',
    category: 'MONOGRAMS',
    logoType: 'Monogram',
    processNotes:
      "Dual-stroke concentric 'P' monogram with internal circuit nodes bridging pharmaceutical biotech and AI.",
    finalLogo: '/projects/phamagen-ai/final.svg',
    processImage: '/projects/phamagen-ai/process.png',
    mockups: [
      '/projects/phamagen-ai/mockup-1.png',
      '/projects/phamagen-ai/mockup-2.png',
      '/projects/phamagen-ai/mockup-3.png'
    ]
  },
  {
    id: '03',
    slug: 'sphinxhire',
    title: 'SphinxHire.ai',
    client: 'SphinxHire.ai',
    year: '2026',
    category: 'MONOGRAMS',
    logoType: 'Monogram',
    processNotes:
      '180° rotationally symmetric S-ribbon bisected by a crisp diagonal cut and anchored by circular terminals.',
    finalLogo: '/projects/sphinxhire/final.svg',
    processImage: '/projects/sphinxhire/process.png',
    mockups: [
      '/projects/sphinxhire/mockup-1.png',
      '/projects/sphinxhire/mockup-2.png',
      '/projects/sphinxhire/mockup-3.png'
    ]
  },
  {
    id: '04',
    slug: 'stayshore',
    title: 'Stayshore',
    client: 'Stayshore',
    year: '2024',
    category: 'WORDMARKS',
    logoType: 'Wordmark',
    processNotes:
      "Rounded geometric lowercase wordmark embedding a two-tier bunk pictograph directly into the letter 'h'.",
    finalLogo: '/projects/stayshore/final.svg',
    processImage: '/projects/stayshore/process.png',
    mockups: [
      '/projects/stayshore/mockup-1.png',
      '/projects/stayshore/mockup-2.png',
      '/projects/stayshore/mockup-3.png'
    ]
  },
  {
    id: '05',
    slug: 'levyug',
    title: 'Levyug',
    client: 'Levyug',
    year: '2024',
    category: 'WORDMARKS',
    logoType: 'Wordmark',
    processNotes:
      "Forward-inclined custom script wordmark grounded by a sweeping descender stroke beneath the 'g'.",
    finalLogo: '/projects/levyug/final.svg',
    processImage: '/projects/levyug/process.png',
    mockups: ['/projects/levyug/mockup-1.png']
  },
  {
    id: '06',
    slug: 'wellverse',
    title: 'Well Verse',
    client: 'Well Verse',
    year: '2025',
    category: 'SYMBOLS',
    logoType: 'Symbol',
    processNotes:
      'Open infinity loop joined by a diagonal bridge and dual focal nodes for specialist healthcare connection.',
    finalLogo: '/projects/wellverse/final.svg',
    processImage: '/projects/wellverse/process.png',
    mockups: [
      '/projects/wellverse/mockup-1.png',
      '/projects/wellverse/mockup-2.png',
      '/projects/wellverse/mockup-3.png'
    ]
  },
  {
    id: '07',
    slug: 'teed',
    title: 'TEED',
    client: 'TEED',
    year: '2024',
    category: 'WORDMARKS',
    logoType: 'Wordmark',
    processNotes:
      "Modular block wordmark featuring a horizontally mirrored 'E' symmetry axis and custom 'D' aperture.",
    finalLogo: '/projects/teed/final.svg',
    processImage: '/projects/teed/process.png',
    mockups: [
      '/projects/teed/mockup-1.png',
      '/projects/teed/mockup-2.png',
      '/projects/teed/mockup-3.png'
    ]
  },
  {
    id: '08',
    slug: 'vearthy',
    title: 'Vearthy',
    client: 'Vearthy',
    year: '2025',
    category: 'SYMBOLS',
    logoType: 'Symbol',
    processNotes:
      "Tapered twin-leaf botanical silhouette rising from a shared vertex to form an open 'V' mark.",
    finalLogo: '/projects/vearthy/final.svg',
    processImage: '/projects/vearthy/process.png',
    mockups: [
      '/projects/vearthy/mockup-1.png',
      '/projects/vearthy/mockup-2.png',
      '/projects/vearthy/mockup-3.png'
    ]
  },
  {
    id: '09',
    slug: 'maruthy-infrasys',
    title: 'Maruthy Infrasys',
    client: 'Maruthy Infrasys',
    year: '2026',
    category: 'MONOGRAMS',
    logoType: 'Monogram',
    processNotes:
      "Circular engineering badge combining a heavy geometric 'M' with an ascending structural roofline cut.",
    finalLogo: '/projects/maruthy-infrasys/final.svg',
    processImage: '/projects/maruthy-infrasys/process.png',
    mockups: [
      '/projects/maruthy-infrasys/mockup-1.png',
      '/projects/maruthy-infrasys/mockup-2.png',
      '/projects/maruthy-infrasys/mockup-3.png'
    ]
  },
  {
    id: '10',
    slug: 'c-disc',
    title: 'C-DISC',
    client: 'C-DISC (Placeholder)',
    year: '2026',
    category: 'SYMBOLS',
    logoType: 'Combination Mark',
    processNotes:
      'Placeholder: Concentric geometric disc mark paired with structured typography for clarity at every scale.',
    finalLogo: '/projects/c-disc/final.svg',
    processImage: '/projects/c-disc/process.png',
    mockups: [
      '/projects/c-disc/mockup-1.png',
      '/projects/c-disc/mockup-2.png',
      '/projects/c-disc/mockup-3.png'
    ]
  }
];

export function getProjectsByCategory(category: CategoryKey): ProjectItem[] {
  if (category === 'ALL') return PROJECTS;
  return PROJECTS.filter((p) => p.category === category);
}

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  prev: ProjectItem;
  next: ProjectItem;
} {
  const idx = PROJECTS.findIndex((p) => p.slug === slug);
  if (idx === -1) {
    return { prev: PROJECTS[PROJECTS.length - 1], next: PROJECTS[0] };
  }
  return {
    prev: PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length],
    next: PROJECTS[(idx + 1) % PROJECTS.length]
  };
}
