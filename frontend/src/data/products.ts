export interface Product {
  id: string;
  name: string;
  slug: string;
  category: 'Groundnuts' | 'Spices' | 'Upcoming';
  type: 'Export';
  shortDescription: string;
  image: string;
  origin: string;
  hsCode: string;
  varieties: string[];
  harvestSeason: string;
  shelfLife: string;
  loadingCapacity: string;
  originPort: string;
  applications: string[];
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
    image: 'https://images.unsplash.com/photo-1598965675045-45c5e72c7d05?auto=format&fit=crop&w=800&q=80',
    origin: 'Saurashtra, Gujarat, India',
    hsCode: '1202.42',
    varieties: ['Bold Kernels (40/50, 50/60, 60/70, 70/80)', 'Java Kernels (50/60, 60/70, 70/80, 80/90)', 'TJ Groundnuts', 'G20 Gujarat Hybrid'],
    harvestSeason: 'October - February (Kharif) & April - June (Summer)',
    shelfLife: '12 Months under cool & ventilated storage',
    loadingCapacity: '19 MT per 20ft FCL container',
    originPort: 'Mundra Port / Kandla Port, Gujarat',
    applications: ['Direct Table / Edible Snacking', 'Peanut Butter Manufacturing', 'Confectionery & Bakery', 'Oil Extraction'],
    specifications: {
      'Type / Variety': 'Bold & Java Type HPS Kernels',
      'Counts / Ounce': '40/50, 50/60, 60/70, 70/80, 80/90',
      'Moisture Content': '7% - 8% Max',
      'Aflatoxin Level': '< 4 PPB (EU Standard) or custom certified',
      'Oil Content': '48% - 50% Min',
      'Admixture': '1% Max (Sortex Clean)',
    },
    packaging: '25 Kg / 50 Kg Jute Bags, PP Sacks, or 25 Kg Vacuum Poly-packs with Pallets',
    moq: '1 x 20ft FCL (Approx. 19 Metric Tons)',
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
    hsCode: '0909.31',
    varieties: ['Singapore Grade (99% Pure)', 'Europe Grade (99.5% Sortex Clean)', 'Gulf Grade (Extra Clean)'],
    harvestSeason: 'February - May (Peak Fresh Season)',
    shelfLife: '24 Months in air-tight packaging',
    loadingCapacity: '13 MT per 20ft FCL / 26 MT per 40ft FCL',
    originPort: 'Mundra Port / Kandla Port, Gujarat',
    applications: ['Culinary Seasoning & Curry Powder', 'Essential Oil & Oleoresin Extraction', 'Pharmaceutical Formulations', 'Pickling & Food Marinades'],
    specifications: {
      'Purity Level': '99% / 99.5% Auto-Sortex Cleaned',
      'Volatile Essential Oil': '2.5% - 3.2% Min',
      'Moisture Content': '8% - 9% Max',
      'Extraneous Matter': '0.5% Max',
      'Salmonella / E. Coli': 'Absent in 25g (Tested)',
    },
    packaging: '25 Kg / 50 Kg Multi-layer Paper Bags, PP Bags with inner liner',
    moq: '1 x 20ft FCL (Approx. 13 Metric Tons)',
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
    hsCode: '0909.21',
    varieties: ['Eagle Quality (Regular Greenish)', 'Scooter Quality (Sortex)', 'Single Parrot (Premium Aroma)', 'Fine Ground Coriander Powder'],
    harvestSeason: 'January - April',
    shelfLife: '18 Months in moisture-proof bags',
    loadingCapacity: '10 MT per 20ft FCL (Bulk Density)',
    originPort: 'Mundra Port / Kandla Port, Gujarat',
    applications: ['Spice Masala Blends (Garam Masala)', 'Meat Seasoning & Sausage Processing', 'Brewery & Flavoring', 'Herbal Extracts'],
    specifications: {
      'Purity Level': '98% - 99% Sortex Clean',
      'Volatile Oil': '0.4% - 0.6% Min',
      'Moisture Content': '9% Max',
      'Color Tone': 'Natural Light Golden-Green',
      'Splits / Broken': '5% Max',
    },
    packaging: '20 Kg / 25 Kg PP Bags / Eco-friendly Jute Sacks',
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
    hsCode: '0910.30',
    varieties: ['Salem Curcumin Grade', 'Nizamabad Double Polished Fingers', 'Rajapore Bulb Turmeric', 'Ultra-Fine 100 Mesh Turmeric Powder'],
    harvestSeason: 'February - May',
    shelfLife: '24 Months in cool storage',
    loadingCapacity: '18 MT per 20ft FCL',
    originPort: 'Mundra Port, Gujarat',
    applications: ['Natural Food Colorant & Curries', 'Nutraceutical Curcumin Supplements', 'Cosmetic Creams & Skincare', 'Ayurvedic Preparations'],
    specifications: {
      'Curcumin Content': '3.0% - 5.0% (Lab Certified)',
      'Moisture Content': '9% - 10% Max',
      'Form & Finish': 'Double Polished Whole Fingers / Pure Powder',
      'Lead Chromate': '100% Negative (Guaranteed Pure)',
      'Total Ash': '6.5% - 7.0% Max',
    },
    packaging: '25 Kg / 50 Kg Poly-lined HDPE Sacks or Paper Bags',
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
    hsCode: '1207.40',
    varieties: ['Natural White Sesame (99/1/1 & 99.9%)', 'Hulled Auto-Sortex Sesame (99.95% & 99.98% Purity)', 'Black Sesame Seeds'],
    harvestSeason: 'October - December',
    shelfLife: '12 Months in vacuum / poly bags',
    loadingCapacity: '19 MT per 20ft FCL',
    originPort: 'Mundra Port / Kandla Port, Gujarat',
    applications: ['Tahini & Halva Production', 'Burger Bun & Bakery Topping', 'Cold-Pressed Sesame Cooking Oil', 'Asian Gourmet Dressings'],
    specifications: {
      'Purity Level': '99.95% / 99.98% Sortex Grade',
      'Oil Content': '48% - 50% Min',
      'Moisture Content': '5% Max',
      'Free Fatty Acids (FFA)': '1.0% - 1.5% Max',
    },
    packaging: '25 Kg / 50 Kg 4-ply Paper Bags with PE Liner',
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
    hsCode: '0904.21',
    varieties: ['Sannam S4 (With & Without Stem)', 'Teja / S17 Hot Chilli', 'Byadgi / Kashmiri Deep Color (Low Heat)', 'Pure Cayenne Chilli Powder'],
    harvestSeason: 'January - May',
    shelfLife: '12 Months in dry cold-storage',
    loadingCapacity: '7 MT per 20ft FCL / 14 MT per 40ft High Cube FCL',
    originPort: 'Mundra Port, Gujarat',
    applications: ['Commercial Hot Sauces & Salsas', 'Curry Powders & Spice Rubs', 'Oleoresin Capsicum Extraction', 'Cured Meats & Seasonings'],
    specifications: {
      'Pungency / Heat': '20,000 - 45,000 SHU (Customizable)',
      'Color Value (ASTA)': '80 - 140 ASTA Units',
      'Moisture Content': '10% Max',
      'Broken Chillies / Loose Seed': '2% - 3% Max',
      'Aflatoxin / Ochratoxin': 'Within Strict EU / US FDA Limits',
    },
    packaging: '10 Kg / 25 Kg Export Cartons or Compressed Jute Bales',
    moq: '1 x 20ft Container',
    isFeatured: false,
  }
];
