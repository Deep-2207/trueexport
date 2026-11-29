export interface Product {
  id: string;
  name: string;
  slug: string;
  category: 'Groundnuts' | 'Spices' | 'Upcoming';
  type: 'Export';
  shortDescription: string;
  image: string;
  origin: string;
  specifications: { [key: string]: string };
  packaging: string;
  moq: string;
  isFeatured: boolean;
}

export const PRODUCTS_DATA: Product[] = [
  {
    id: '1',
    name: 'Gujarat Groundnuts / Peanuts (Magfadi)',
    slug: 'gujarat-groundnuts-magfadi',
    category: 'Groundnuts',
    type: 'Export',
    shortDescription: 'Premium HPS groundnut kernels sourced directly from the Saurashtra farming belt in Gujarat. Rich in oil content, bold count, and naturally sweet taste.',
    image: 'https://images.unsplash.com/photo-1567406899672-881e19488421?auto=format&fit=crop&w=800&q=80',
    origin: 'Saurashtra, Gujarat, India',
    specifications: {
      'Type / Variety': 'Bold & Java Type Kernels',
      'Count per Ounce': '40/50, 50/60, 60/70, 70/80',
      'Moisture Content': '7% - 8% Max',
      'Aflatoxin Level': '< 4 PPB (EU / USA Standard) or as required',
      'Admixture': '1% Max',
    },
    packaging: '25 Kg / 50 Kg Jute Bags, PP Bags, or Vacuum Packs',
    moq: '1 x 20ft FCL (Approx. 19 MT)',
    isFeatured: true,
  },
  {
    id: '2',
    name: 'Cumin Seeds (Jeera - Gujarat Unjha Grade)',
    slug: 'cumin-seeds-jeera',
    category: 'Spices',
    type: 'Export',
    shortDescription: 'World-renowned whole cumin seeds procured from Unjha, Gujarat (Asia’s largest spice market). Intense aroma, high essential oil content, machine clean.',
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80',
    origin: 'Unjha, Gujarat, India',
    specifications: {
      'Purity Level': '99% / 99.5% Machine Clean or Sortex Clean',
      'Volatile Oil': '2.5% - 3.0% Min',
      'Moisture Content': '8% - 9% Max',
      'Extraneous Matter': '0.5% Max',
    },
    packaging: '25 Kg / 50 Kg Multi-layer Paper / PP Bags',
    moq: '1 x 20ft FCL (Approx. 13 MT)',
    isFeatured: true,
  },
  {
    id: '3',
    name: 'Coriander Seeds & Powder (Dhaniya)',
    slug: 'coriander-seeds-dhaniya',
    category: 'Spices',
    type: 'Export',
    shortDescription: 'Greenish-golden coriander seeds harvested from Gujarat farms. Crisp, aromatic, and free from artificial colorants, available whole and ground.',
    image: 'https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&w=800&q=80',
    origin: 'Gujarat, India',
    specifications: {
      'Grade': 'Eagle / Scooter / Single Parrot Quality',
      'Purity': '98% - 99% Sortex Cleaned',
      'Moisture': '9% Max',
      'Color': 'Natural Golden Green',
    },
    packaging: '25 Kg PP Bags / Jute Bags with inner liner',
    moq: '1 x 20ft FCL',
    isFeatured: true,
  },
  {
    id: '4',
    name: 'Turmeric Fingers & Powder (Haldi)',
    slug: 'turmeric-haldi',
    category: 'Spices',
    type: 'Export',
    shortDescription: 'High-curcumin golden yellow turmeric fingers and finely milled turmeric powder, sun-dried and tested for zero lead chromate adulteration.',
    image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=800&q=80',
    origin: 'India',
    specifications: {
      'Curcumin Content': '3% - 5% (Lab Certified)',
      'Moisture': '10% Max',
      'Form': 'Whole Dried Polished Fingers / Pure Ground Powder',
      'Total Ash': '7% Max',
    },
    packaging: '25 Kg / 50 Kg HDPE laminated bags',
    moq: '1 x 20ft FCL',
    isFeatured: true,
  },
  {
    id: '5',
    name: 'Natural & Hulled Sesame Seeds (Til)',
    slug: 'sesame-seeds-til',
    category: 'Upcoming',
    type: 'Export',
    shortDescription: 'Premium white sesame seeds sourced from Gujarat farming belts, ideal for confectionery, tahini, bakery, and oil extraction.',
    image: 'https://images.unsplash.com/photo-1508746829417-e6f548d8d6ed?auto=format&fit=crop&w=800&q=80',
    origin: 'Gujarat, India',
    specifications: {
      'Purity': '99.9% Auto-Sortex Cleaned',
      'Oil Content': '48% - 50% Min',
      'Moisture': '5% Max',
      'FFA': '1% - 1.5% Max',
    },
    packaging: '25 Kg / 50 Kg 4-ply Paper Bags or Poly Bags',
    moq: '1 x 20ft FCL',
    isFeatured: false,
  },
  {
    id: '6',
    name: 'Red Chilli (Whole Stemless & Powder)',
    slug: 'red-chilli',
    category: 'Spices',
    type: 'Export',
    shortDescription: 'Vibrant red dried chillies offering deep color and customizable SHU heat levels. Stemless whole chillies and pure ground chilli powder.',
    image: 'https://images.unsplash.com/photo-1588252303782-cb80119abd6d?auto=format&fit=crop&w=800&q=80',
    origin: 'India',
    specifications: {
      'Pungency / Heat': '20,000 - 45,000 SHU (Sanm/Teja/Byadgi types)',
      'Color Value (ASTA)': '80 - 140 ASTA',
      'Moisture': '10% - 11% Max',
      'Aflatoxin': 'Within EU/US Limits',
    },
    packaging: '10 Kg / 25 Kg Cartons or Jute Bags',
    moq: '1 x 20ft Container',
    isFeatured: false,
  }
];
