// All text on the site lives in this file.

export const site = {
  name: 'KYANH KHUONG',
  email: 'spooderman2569@gmail.com',
  linkedin: 'https://www.linkedin.com/in/kyanh-khuong-21381a212/',
  // To change the portrait: replace public/portrait.jpg, or put a new photo in public/
  // and update this path. null shows a placeholder.
  portrait: '/portrait.jpg',
}

// Each project page is a list of rows; each row holds 1-4 images or videos.
// Names match files in public/work (.webp for images, .mp4 for videos).
export const projects = [
  {
    slug: 'baja-racing',
    title: 'Baja Racing',
    subtitle: 'T-Shirt & Logo Design',
    description:
      'Commissioned shirts for the CSUF Baja Racing club: front and back prints, plus a helmet logo taken from sketch through color testing to the final mark.',
    rows: [
      ['port-1'],
      ['port-2'],
      ['port-3'],
    ],
  },
  {
    slug: 'sonic-powerbrush',
    title: 'Sonic Powerbrush',
    subtitle: 'Packaging Design',
    description:
      'Freelance commercial packaging for a power toothbrush, designed for Dr. Jin Y. Kim. Shown as the full box layout: front, back and side panels.',
    rows: [
      ['pack-1'],
    ],
  },
  {
    slug: 'chem-biochem-club',
    title: 'Chem & Biochem Club',
    subtitle: 'T-Shirt & Logo Design',
    description:
      'Freelance shirt and logo design for the CSUF Chemistry and Biochemistry Club, from early progress to the final pocket, sleeve and back prints. The last board sets the finished logos alongside existing CSUF school logos.',
    rows: [
      ['port-4'],
      ['port-5'],
      ['port-6'],
    ],
  },
  {
    slug: 'faded-magazine',
    title: 'Faded',
    subtitle: 'Magazine Design',
    description:
      'A graffiti-inspired magazine about art censorship, made with Adobe InDesign. Selected spreads, followed by the printed issue.',
    rows: [
      ['mag-1'],
      ['mag-3'],
      ['mag-5'],
      ['mag-6'],
      ['mag-9'],
      ['mag-10'],
      ['mag-11'],
      ['mag-12'],
      ['mag-16'],
      ['mag-20'],
      ['port-10'],
    ],
  },
  {
    slug: 'zoo-land-duh',
    title: 'Zoo Land Duh',
    subtitle: 'App Mockup',
    description:
      'Logo and mobile app mockup for a zoo, covering exhibits, animal profiles, tickets, search, contact and a park map.',
    rows: [
      ['zoo-1'],
      ['zoo-2'],
    ],
  },
  {
    slug: 'cafe-flora',
    title: 'Cafe Flora',
    subtitle: 'Business Mockup',
    description:
      "A business mockup for a coffee and plants pop-up tour, made with Adobe XD using another group's assets.",
    rows: [
      ['cafe'],
    ],
  },
  {
    slug: 'motion',
    title: 'Motion',
    subtitle: 'Personal Projects',
    description:
      'Personal animation projects: slime, realistic water and toon water studies, and a matrix-style geometry piece. Videos start muted; use the controls for sound.',
    rows: [
      [{ video: 'slime' }, { video: 'realwater' }, { video: 'toonwater' }, { video: 'tesseract' }],
    ],
  },
  {
    slug: 'tsuka',
    title: 'Tsuka',
    subtitle: 'Clothing Brand',
    description: 'A clothing brand passion project: hoodies with front, back and sleeve prints.',
    rows: [
      ['port-7'],
    ],
  },
  {
    slug: 'typography',
    title: 'Typography',
    subtitle: 'Type Specimens & Layout',
    description:
      'Eight typeface specimen sheets, followed by grid-based layout studies set in Gill Sans, some shown with their underlying grids.',
    rows: [
      ['ty1-1', 'ty1-2', 'ty1-3', 'ty1-4'],
      ['ty1-5', 'ty1-6', 'ty1-7', 'ty1-8'],
      ['ty2-1', 'ty2-3', 'ty2-5', 'ty2-7'],
      ['ty2-2', 'ty2-8'],
    ],
  },
  {
    slug: 'drawing',
    title: 'Drawing',
    subtitle: 'Charcoal, Painting & Photography',
    description:
      'Two life drawing projects shown from first marks to finished piece, then charcoal studies, painting and analog camera photography.',
    rows: [
      ['ld2-1', 'ld2-5', 'ld2-7', 'ld2-10'],
      ['ld1-1', 'ld1-4', 'ld1-12', 'ld1-15'],
      ['ch-2', 'ch-3', 'ch-4', 'ch-13'],
      ['ch-9', 'ch-11', 'ch-12'],
      ['ch-14'],
      ['ch-15', 'ch-16'],
      ['port-8'],
    ],
  },
]
