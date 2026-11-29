export interface TradeRoute {
  id: string;
  destination: string;
  region: string;
  lat: number;
  lng: number;
  tradeTypes: string[];
  status: 'Active Corridor' | 'Target Market' | 'Strategic Hub';
  portsOfCall: string;
  notes: string;
}

export const ORIGIN_INDIA = {
  name: 'Gujarat, India (Origin Hub)',
  lat: 22.8443,
  lng: 69.7036,
  ports: 'Mundra Port & Kandla (Deendayal) Port, Gujarat',
  status: 'Primary Export Base',
};

export const TRADE_DESTINATIONS: TradeRoute[] = [
  {
    id: 'uae',
    destination: 'United Arab Emirates & GCC',
    region: 'Middle East',
    lat: 25.2048,
    lng: 55.2708,
    tradeTypes: ['Magfadi (Groundnuts)', 'Cumin Seeds (Jeera)', 'Spices (Masala)'],
    status: 'Active Corridor',
    portsOfCall: 'Jebel Ali Port, Dubai / Sharjah',
    notes: 'Primary direct shipping route from Mundra Port with short 3-4 day sea transit.',
  },
  {
    id: 'southeast-asia',
    destination: 'Vietnam & SE Asia',
    region: 'Southeast Asia',
    lat: 10.8231,
    lng: 106.6297,
    tradeTypes: ['Groundnuts (Bold & Java)', 'Sesame Seeds', 'Whole Spices'],
    status: 'Target Market',
    portsOfCall: 'Ho Chi Minh Port / Haiphong',
    notes: 'High demand market for Saurashtra groundnuts and oilseed commodities.',
  },
  {
    id: 'indonesia',
    destination: 'Indonesia & Malaysia',
    region: 'Southeast Asia',
    lat: -6.2088,
    lng: 106.8456,
    tradeTypes: ['Groundnuts (Magfadi)', 'Coriander Seeds', 'Chillies'],
    status: 'Target Market',
    portsOfCall: 'Tanjung Priok, Jakarta / Port Klang',
    notes: 'Major buyer corridor for confectionery grade Indian peanuts and masala.',
  },
  {
    id: 'europe',
    destination: 'Rotterdam (Europe Gateway)',
    region: 'Europe',
    lat: 51.9244,
    lng: 4.4777,
    tradeTypes: ['Sortex Cumin (Jeera)', 'Aflatoxin-Controlled Peanuts'],
    status: 'Strategic Hub',
    portsOfCall: 'Port of Rotterdam',
    notes: 'Target corridor for EU-compliant lab certified groundnuts and organic spices.',
  },
  {
    id: 'bangladesh',
    destination: 'Bangladesh & Sri Lanka',
    region: 'South Asia',
    lat: 22.3569,
    lng: 91.7832,
    tradeTypes: ['Jeera (Cumin)', 'Turmeric (Haldi)', 'Magfadi'],
    status: 'Active Corridor',
    portsOfCall: 'Chittagong Port / Colombo Port',
    notes: 'Steady commercial volume corridor for everyday Indian cooking spices.',
  }
];
