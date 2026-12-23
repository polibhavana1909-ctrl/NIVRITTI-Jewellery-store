import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, 'public', 'images', 'catalog');
fs.mkdirSync(OUT_DIR, { recursive: true });

// Diverse Indian skin tones & styling presets (rotated fairly across all products)
const SKIN_TONES = [
  { label: 'Deep brown Indian skin tone', hex: '#5C3825', shade: '#432719', highlight: '#7B4E37' },
  { label: 'Medium brown Indian skin tone', hex: '#8F6041', shade: '#70482F', highlight: '#B07B58' },
  { label: 'Light brown Indian skin tone', hex: '#C6956E', shade: '#A67752', highlight: '#DFB38D' },
];

const OUTFIT_STYLES = [
  { label: 'South Indian Kanjeevaram silk saree', garment: '#6B1228', trim: '#C6A15B', neckline: 'round' },
  { label: 'Traditional bridal silk saree with zari border', garment: '#490F20', trim: '#D8B46C', neckline: 'sweetheart' },
  { label: 'North Indian embroidered lehenga', garment: '#7E2A32', trim: '#E0BE78', neckline: 'scoop' },
  { label: 'Contemporary Indian drape outfit', garment: '#38221D', trim: '#C6A15B', neckline: 'vneck' },
  { label: 'Elegant modern evening dress', garment: '#2B0915', trim: '#DFC388', neckline: 'strapless' },
  { label: 'Contemporary diamond-styling silhouette', garment: '#1F1016', trim: '#FAF5EB', neckline: 'boat' },
];

// Unified NIVRITTI background studio gradients (no separate navy world)
const BACKGROUNDS = [
  ['#490F20', '#2B0915', '#681A31'],
  ['#3B0D1B', '#20060F', '#59162B'],
  ['#FAF5EB', '#E8DAC2', '#FFFDF8'],
  ['#38221D', '#211310', '#54352D'],
  ['#F2EBDD', '#DFD0B7', '#FAF6EE'],
];

const GEM_PALETTES = [
  { name: 'kemp ruby', color: '#8A1632', highlight: '#D84A69' },
  { name: 'temple emerald', color: '#1F5C43', highlight: '#4FA37E' },
  { name: 'South Sea pearl', color: '#FAF5EB', highlight: '#FFFFFF' },
  { name: 'antique garnet', color: '#641325', highlight: '#A8324C' },
  { name: 'deep coral', color: '#A84231', highlight: '#E07966' },
];

const FASTENING_INFO = {
  necklace: { name: 'Adjustable Silk Dori & Antique S-Hook', code: 'S-HOOK / DORI' },
  haram: { name: 'Braided Zari Dori Cord with Gold Bell Tips', code: 'ZARI DORI' },
  waist: { name: 'Multi-Ring Extension Chain & Side Latch', code: 'EXT. CLASP' },
  armlet: { name: 'Contoured Hinge Band with Silk Tie Loops', code: 'TIE / HINGE' },
  bangle: { name: 'Hidden Screw-Pin Hinge Lock & Comfort Rim', code: 'SCREW HINGE' },
  earring: { name: 'Traditional South Indian Screw-Back Post', code: 'SCREW POST' },
  ring: { name: 'Comfort-Fit Inner Shank & Cathedral Gallery', code: 'CATHEDRAL' },
  bracelet: { name: 'Concealed Box Clasp with Twin Safety Loops', code: 'BOX CLASP' },
  hair: { name: 'Dual Curved Hairpin Loops & Braid Anchor Eyelets', code: 'HAIRPIN LOOPS' },
};

// Complete 23 Categories with 4-5 completely distinct products each (97 products total)
const CATEGORY_DEFS = [
  {
    category: 'Temple Jewellery',
    prefix: 'TH',
    collection: 'gold',
    shape: 'necklace',
    fastening: 'haram',
    purity: '22K Antique Gold (Demo Spec)',
    tryOnType: 'necklace',
    tryOnStyle: 'temple',
    items: [
      { id: 'niv-gld-001', sku: 'NIV-TH-1001', name: 'Padmavathi Lakshmi Temple Haram', weight: 118.4, making: 16, stoneVal: 48000, best: true, realImg: './images/gold-temple-haram.jpg', motif: 'lotus', gem: 0 },
      { name: 'Brihadeeswara Gopuram Pendant Set', weight: 94.2, making: 17, stoneVal: 36000, motif: 'arch', gem: 1 },
      { name: 'Meenakshi Peacock Nakshi Haar', weight: 108.6, making: 16, stoneVal: 42000, motif: 'peacock', gem: 0 },
      { name: 'Srinivasa Ashtalakshmi Coin Haram', weight: 126.0, making: 17, stoneVal: 54000, motif: 'coin', gem: 3 },
      { name: 'Kaveri Lotus Mandapam Necklace', weight: 86.5, making: 15, stoneVal: 31000, motif: 'lotus', gem: 2 },
    ],
  },
  {
    category: 'Bridal Harams',
    prefix: 'BH',
    collection: 'bridal',
    shape: 'haram',
    fastening: 'haram',
    purity: '22K Antique Gold (Demo Spec)',
    tryOnType: 'necklace',
    tryOnStyle: 'haram',
    items: [
      { id: 'niv-gld-002', sku: 'NIV-BH-1006', name: 'Rajalakshmi Bridal Long Haram', weight: 142.0, making: 17, stoneVal: 62000, best: true, realImg: './images/hero-editorial.jpg', motif: 'peacock', gem: 0 },
      { id: 'niv-brd-002', name: 'Tirumala Ceremonial Wedding Haram', weight: 152.5, making: 17, stoneVal: 74000, motif: 'arch', gem: 0 },
      { name: 'Arundhati Layered Mango Haram', weight: 134.8, making: 16, stoneVal: 58000, motif: 'mango', gem: 1 },
      { name: 'Maharani Kanchipuram Grand Haram', weight: 168.0, making: 18, stoneVal: 82000, motif: 'lotus', gem: 3 },
      { name: 'Vijayanagara Kemp Bridal Haram', weight: 146.2, making: 17, stoneVal: 69000, motif: 'coin', gem: 0 },
    ],
  },
  {
    category: 'Kasula Peru',
    prefix: 'KP',
    collection: 'gold',
    shape: 'kasula',
    fastening: 'necklace',
    purity: '22K Antique Gold (Demo Spec)',
    tryOnType: 'necklace',
    tryOnStyle: 'kasula',
    items: [
      { id: 'niv-gld-003', sku: 'NIV-KP-1011', name: 'Svarna Sovereign Kasula Peru', weight: 84.5, making: 14, stoneVal: 26000, best: true, motif: 'coin', gem: 0 },
      { name: 'Godavari Overlapping Coin Kasula', weight: 76.0, making: 14, stoneVal: 18000, motif: 'coin', gem: 2 },
      { name: 'Madurai Lakshmi Two-Tier Kasula', weight: 102.4, making: 15, stoneVal: 32000, motif: 'coin', gem: 1 },
      { name: 'Vijayawada Ruby-Rim Kasula Haar', weight: 91.8, making: 15, stoneVal: 38000, motif: 'coin', gem: 3 },
    ],
  },
  {
    category: 'Short Necklaces',
    prefix: 'SN',
    collection: 'gold',
    shape: 'choker',
    fastening: 'necklace',
    purity: '22K Antique Gold (Demo Spec)',
    tryOnType: 'necklace',
    tryOnStyle: 'temple',
    items: [
      { name: 'Pavitra Kemp Collar Choker', weight: 46.2, making: 15, stoneVal: 24000, motif: 'lotus', gem: 0 },
      { name: 'Amrutha Pearl-Fringe Kanthi', weight: 38.8, making: 14, stoneVal: 19000, motif: 'pearl', gem: 2 },
      { name: 'Chola Mango-Bud Short Necklace', weight: 52.0, making: 16, stoneVal: 28000, motif: 'mango', gem: 1 },
      { name: 'Laya Antique Filigree Addigai', weight: 41.5, making: 15, stoneVal: 16500, motif: 'arch', gem: 3 },
    ],
  },
  {
    category: 'Long Necklaces',
    prefix: 'LN',
    collection: 'bridal',
    shape: 'haram',
    fastening: 'haram',
    purity: '22K Antique Gold (Demo Spec)',
    tryOnType: 'necklace',
    tryOnStyle: 'haram',
    items: [
      { name: 'Hampi Pillar Long Chain Haram', weight: 98.4, making: 16, stoneVal: 39000, motif: 'arch', gem: 0 },
      { name: 'Nilgiri Emerald-Drop Mala', weight: 88.0, making: 15, stoneVal: 51000, motif: 'lotus', gem: 1 },
      { name: 'Thanjavur Gutta Pusalu Long Mala', weight: 112.5, making: 17, stoneVal: 46000, motif: 'pearl', gem: 2 },
      { name: 'Deccan Peacock Medallion Mala', weight: 95.6, making: 16, stoneVal: 34000, motif: 'peacock', gem: 4 },
    ],
  },
  {
    category: 'Vaddanam / Oddiyanam',
    prefix: 'VD',
    collection: 'bridal',
    shape: 'vaddanam',
    fastening: 'waist',
    purity: '22K Antique Gold (Demo Spec)',
    items: [
      { id: 'niv-gld-004', sku: 'NIV-VD-1023', name: 'Mayura Heritage Vaddanam', weight: 165.0, making: 18, stoneVal: 55000, motif: 'peacock', gem: 0 },
      { id: 'niv-brd-003', name: 'Kanchana Bridal Vaddanam', weight: 178.0, making: 18, stoneVal: 68000, motif: 'lotus', gem: 3 },
      { name: 'Lakshmi Gajalakshmi Oddiyanam', weight: 192.4, making: 18, stoneVal: 74000, motif: 'arch', gem: 0 },
      { name: 'Surya-Vine Beaded Waist Belt', weight: 148.0, making: 17, stoneVal: 46000, motif: 'mango', gem: 1 },
    ],
  },
  {
    category: 'Vanki / Vankilu Armlets',
    prefix: 'VK',
    collection: 'bridal',
    shape: 'vanki',
    fastening: 'armlet',
    purity: '22K Antique Gold (Demo Spec)',
    items: [
      { name: 'Naga-Padma Inverted Vanki Armlet', weight: 42.6, making: 16, stoneVal: 22000, motif: 'arch', gem: 0 },
      { name: 'Mayuri Kemp Bajubandh Pair', weight: 58.2, making: 17, stoneVal: 31000, motif: 'peacock', gem: 1 },
      { name: 'Tanjore Lotus Chevron Vankilu', weight: 46.8, making: 16, stoneVal: 25000, motif: 'lotus', gem: 2 },
      { name: 'Rukmini Coin-Drop Bridal Armlet', weight: 51.0, making: 16, stoneVal: 28000, motif: 'coin', gem: 3 },
    ],
  },
  {
    category: 'Traditional Bangles',
    prefix: 'TB',
    collection: 'gold',
    shape: 'bangle',
    fastening: 'bangle',
    purity: '22K Antique Gold (Demo Spec)',
    items: [
      { id: 'niv-gld-005', sku: 'NIV-TB-1031', name: 'Kamala Nakshi Kada Bangles', weight: 56.8, making: 15, stoneVal: 18500, best: true, realImg: './images/gold-bangles.jpg', motif: 'lotus', gem: 0 },
      { name: 'Kaveri Rava-Beaded Gold Bangles', weight: 44.2, making: 13, stoneVal: 9500, motif: 'coin', gem: 2 },
      { name: 'Sankha Floral Scallop Pair', weight: 48.0, making: 14, stoneVal: 14000, motif: 'arch', gem: 1 },
      { name: 'Annapurna Ruby-Trim Bridal Bangles', weight: 52.4, making: 15, stoneVal: 22000, motif: 'mango', gem: 3 },
    ],
  },
  {
    category: 'Antique Bangles',
    prefix: 'AB',
    collection: 'gold',
    shape: 'bangle',
    fastening: 'bangle',
    purity: '22K Antique Gold (Demo Spec)',
    items: [
      { name: 'Chera Deep-Carved Antique Pair', weight: 62.0, making: 16, stoneVal: 21000, motif: 'peacock', gem: 0 },
      { name: 'Kemp Matte Temple Bangle Duo', weight: 54.5, making: 15, stoneVal: 26000, motif: 'lotus', gem: 3 },
      { name: 'Pattamalai Granulated Heritage Bangles', weight: 49.8, making: 15, stoneVal: 16000, motif: 'coin', gem: 4 },
      { name: 'Vellinadu Emerald-Line Antique Bangles', weight: 58.6, making: 16, stoneVal: 29500, motif: 'arch', gem: 1 },
    ],
  },
  {
    category: 'Kadas',
    prefix: 'KD',
    collection: 'gold',
    shape: 'kada',
    fastening: 'bangle',
    purity: '22K Antique Gold (Demo Spec)',
    items: [
      { name: 'Narasimha Sculpted Hinged Kada', weight: 68.4, making: 17, stoneVal: 24000, motif: 'arch', gem: 0 },
      { name: 'Mayura Twin-Head Temple Kada', weight: 61.2, making: 16, stoneVal: 29000, motif: 'peacock', gem: 1 },
      { name: 'Gajendra Elephant-Relief Broad Kada', weight: 74.0, making: 18, stoneVal: 31000, motif: 'lotus', gem: 3 },
      { name: 'Hoysala Filigree Statement Kada', weight: 55.6, making: 16, stoneVal: 18000, motif: 'mango', gem: 2 },
    ],
  },
  {
    category: 'Jhumkas',
    prefix: 'JH',
    collection: 'gold',
    shape: 'jhumka',
    fastening: 'earring',
    purity: '22K Antique Gold (Demo Spec)',
    tryOnType: 'earring',
    tryOnStyle: 'jhumka',
    items: [
      { id: 'niv-gld-006', sku: 'NIV-JH-1043', name: 'Kalyani Temple Bell Jhumkas', weight: 34.2, making: 15, stoneVal: 14000, best: true, motif: 'lotus', gem: 2 },
      { id: 'niv-brd-005', name: 'Subha Double-Tier Bridal Jhumkas', weight: 42.0, making: 16, stoneVal: 21000, motif: 'peacock', gem: 0 },
      { name: 'Kaveri Pearl-Chandelier Jhumkas', weight: 31.6, making: 15, stoneVal: 16500, motif: 'pearl', gem: 2 },
      { name: 'Tiruchi Kemp Dome Jhumkas', weight: 28.4, making: 14, stoneVal: 18000, motif: 'arch', gem: 3 },
      { name: 'Narmada Emerald-Drop Jhumkas', weight: 36.8, making: 16, stoneVal: 24500, motif: 'mango', gem: 1 },
    ],
  },
  {
    category: 'Chandbalis',
    prefix: 'CH',
    collection: 'gold',
    shape: 'chandbali',
    fastening: 'earring',
    purity: '22K Antique Gold (Demo Spec)',
    tryOnType: 'earring',
    tryOnStyle: 'chandbali',
    items: [
      { id: 'niv-gld-007', sku: 'NIV-CH-1048', name: 'Nandini Crescent Chandbalis', weight: 28.6, making: 15, stoneVal: 22000, realImg: './images/gold-chandbalis.jpg', motif: 'lotus', gem: 0 },
      { name: 'Nizam Pearl-Arc Chandbalis', weight: 32.0, making: 16, stoneVal: 26500, motif: 'pearl', gem: 2 },
      { name: 'Meera Emerald-Fringe Chandbalis', weight: 29.4, making: 15, stoneVal: 28000, motif: 'peacock', gem: 1 },
      { name: 'Tara Double-Moon Antique Chandbalis', weight: 35.2, making: 16, stoneVal: 24000, motif: 'arch', gem: 3 },
    ],
  },
  {
    category: 'Stud Earrings',
    prefix: 'SE',
    collection: 'gold',
    shape: 'stud',
    fastening: 'earring',
    purity: '22K Antique Gold (Demo Spec)',
    tryOnType: 'earring',
    tryOnStyle: 'chandbali',
    items: [
      { name: 'Mallika Seven-Stone Kemp Studs', weight: 12.4, making: 13, stoneVal: 9500, motif: 'lotus', gem: 0 },
      { name: 'Padma Nakshi Disc Ear Studs', weight: 14.8, making: 14, stoneVal: 8200, motif: 'coin', gem: 2 },
      { name: 'Ahalya Emerald-Center Floral Studs', weight: 11.2, making: 14, stoneVal: 14500, motif: 'lotus', gem: 1 },
      { name: 'Suvarna Sunburst Heritage Studs', weight: 13.6, making: 13, stoneVal: 11000, motif: 'arch', gem: 3 },
    ],
  },
  {
    category: 'Drop Earrings',
    prefix: 'DE',
    collection: 'gold',
    shape: 'drop',
    fastening: 'earring',
    purity: '22K Antique Gold (Demo Spec)',
    tryOnType: 'earring',
    tryOnStyle: 'diamond',
    items: [
      { name: 'Yamini Pearl-Cascade Gold Drops', weight: 18.6, making: 14, stoneVal: 12800, motif: 'pearl', gem: 2 },
      { name: 'Ranjani Peacock-Feather Drops', weight: 21.4, making: 15, stoneVal: 15600, motif: 'peacock', gem: 1 },
      { name: 'Sangeetha Kemp Teardrop Earrings', weight: 19.8, making: 14, stoneVal: 17200, motif: 'mango', gem: 0 },
      { name: 'Kavya Articulated Coin Drops', weight: 17.2, making: 14, stoneVal: 10500, motif: 'coin', gem: 3 },
    ],
  },
  {
    category: 'Chandra Surya Ornaments',
    prefix: 'CS',
    collection: 'bridal',
    shape: 'chandrasurya',
    fastening: 'hair',
    purity: '22K Antique Gold (Demo Spec)',
    items: [
      { id: 'niv-gld-008', sku: 'NIV-CS-1060', name: 'Surya Chandra Bridal Hair Set', weight: 24.0, making: 16, stoneVal: 11500, motif: 'arch', gem: 0 },
      { name: 'Adithya Kemp Sun-Moon Pair', weight: 27.6, making: 16, stoneVal: 15800, motif: 'lotus', gem: 3 },
      { name: 'Soma Pearl-Rimmed Celestial Set', weight: 22.8, making: 15, stoneVal: 13200, motif: 'pearl', gem: 2 },
      { name: 'Bhaskara Temple Ray Hair Pair', weight: 29.4, making: 17, stoneVal: 17400, motif: 'peacock', gem: 1 },
    ],
  },
  {
    category: 'Jada Kuchulu',
    prefix: 'JK',
    collection: 'bridal',
    shape: 'jadakuchulu',
    fastening: 'hair',
    purity: '22K Antique Gold (Demo Spec)',
    items: [
      { name: 'Kaveri Silk-Tassel Jada Kuchulu', weight: 32.5, making: 15, stoneVal: 14000, motif: 'pearl', gem: 2 },
      { name: 'Padmavathi Bell-Cluster Kuchulu', weight: 38.0, making: 16, stoneVal: 19500, motif: 'lotus', gem: 0 },
      { name: 'Madhavi Ruby-Cap Braid Tassels', weight: 34.8, making: 16, stoneVal: 17800, motif: 'mango', gem: 3 },
      { name: 'Vaidehi Emerald-Bead Jada Kuchulu', weight: 36.2, making: 16, stoneVal: 21500, motif: 'peacock', gem: 1 },
    ],
  },
  {
    category: 'Jada Billalu',
    prefix: 'JB',
    collection: 'bridal',
    shape: 'jada',
    fastening: 'hair',
    purity: '22K Antique Gold (Demo Spec)',
    items: [
      { id: 'niv-gld-009', sku: 'NIV-JB-1068', name: 'Devasena Bridal Jada Billa Suite', weight: 92.5, making: 17, stoneVal: 34000, realImg: './images/gold-jada.jpg', motif: 'lotus', gem: 0 },
      { name: 'Kanthi Nine-Disc Temple Jada Billalu', weight: 88.0, making: 17, stoneVal: 31000, motif: 'coin', gem: 3 },
      { name: 'Shankari Lakshmi Graduated Billalu', weight: 104.2, making: 18, stoneVal: 42000, motif: 'arch', gem: 0 },
      { name: 'Manjari Kemp-Lotus Braid Discs', weight: 82.6, making: 16, stoneVal: 28500, motif: 'mango', gem: 1 },
    ],
  },
  {
    category: 'Bridal Hair Ornaments',
    prefix: 'BHX',
    collection: 'bridal',
    shape: 'hair',
    fastening: 'hair',
    purity: '22K Antique Gold (Demo Spec)',
    items: [
      { name: 'Gopika Nethi Chutti Forehead Ornament', weight: 26.4, making: 15, stoneVal: 16500, motif: 'lotus', gem: 2 },
      { name: 'Savitri Bridal Rakkodi Hair Crown', weight: 39.8, making: 17, stoneVal: 24500, motif: 'arch', gem: 0 },
      { name: 'Nalini Peacock Hairpin Trio', weight: 22.0, making: 15, stoneVal: 13800, motif: 'peacock', gem: 1 },
      { name: 'Anasuya Pearl-Line Maang Tikka', weight: 24.6, making: 15, stoneVal: 18200, motif: 'pearl', gem: 2 },
    ],
  },
  {
    category: 'Diamond Necklaces',
    prefix: 'DN',
    collection: 'diamond',
    shape: 'diamondnecklace',
    fastening: 'necklace',
    purity: '18K White Gold (Demo Spec)',
    tryOnType: 'necklace',
    tryOnStyle: 'diamond',
    diamond: true,
    items: [
      { id: 'niv-dia-001', sku: 'NIV-DN-2001', name: 'Tara Scalloped Diamond Necklace', weight: 46.2, making: 19, stoneVal: 645000, best: true, realImg: './images/diamond-necklace.jpg', carat: '11.40 ct', clarity: 'VVS1–VVS2', colour: 'E–F' },
      { name: 'Aira Heritage Diamond Collar', weight: 52.0, making: 19, stoneVal: 710000, carat: '12.60 ct', clarity: 'VVS1', colour: 'E' },
      { name: 'Kavitha Layered Rivière Necklace', weight: 38.4, making: 18, stoneVal: 520000, carat: '9.20 ct', clarity: 'VVS2', colour: 'F' },
      { name: 'Nitya Floral Lattice Diamond Choker', weight: 44.8, making: 19, stoneVal: 615000, carat: '10.80 ct', clarity: 'VVS1', colour: 'D–E' },
      { name: 'Reya Pear-Drop Reception Necklace', weight: 49.5, making: 19, stoneVal: 685000, carat: '11.95 ct', clarity: 'VVS2', colour: 'E' },
    ],
  },
  {
    category: 'Diamond Earrings',
    prefix: 'DER',
    collection: 'diamond',
    shape: 'diamondearring',
    fastening: 'earring',
    purity: '18K White Gold (Demo Spec)',
    tryOnType: 'earring',
    tryOnStyle: 'diamond',
    diamond: true,
    items: [
      { id: 'niv-dia-002', sku: 'NIV-DER-2006', name: 'Nila Cascading Diamond Drops', weight: 16.8, making: 18, stoneVal: 265000, best: true, carat: '4.60 ct', clarity: 'VVS2', colour: 'E' },
      { name: 'Ira Marquise Chandelier Earrings', weight: 19.2, making: 18, stoneVal: 318000, carat: '5.40 ct', clarity: 'VVS1', colour: 'E–F' },
      { name: 'Zoya Floral Cluster Diamond Studs', weight: 9.4, making: 17, stoneVal: 162000, carat: '2.80 ct', clarity: 'IF–VVS1', colour: 'D' },
      { name: 'Maya Pear-Halo Bridal Drops', weight: 15.6, making: 18, stoneVal: 242000, carat: '4.10 ct', clarity: 'VVS2', colour: 'E' },
    ],
  },
  {
    category: 'Diamond Rings',
    prefix: 'DR',
    collection: 'diamond',
    shape: 'ring',
    fastening: 'ring',
    purity: 'Platinum 950 (Demo Spec)',
    diamond: true,
    items: [
      { id: 'niv-dia-003', sku: 'NIV-DR-2010', name: 'Veda Halo Solitaire Ring', weight: 6.4, making: 16, stoneVal: 198000, carat: '1.85 ct', clarity: 'IF–VVS1', colour: 'D–E' },
      { name: 'Avani Emerald-Cut Trilogy Ring', weight: 7.2, making: 16, stoneVal: 245000, carat: '2.20 ct', clarity: 'VVS1', colour: 'E' },
      { name: 'Dhriti Vintage Pavé Band', weight: 5.1, making: 15, stoneVal: 112000, carat: '1.15 ct', clarity: 'VVS2', colour: 'F' },
      { name: 'Saanvi Lotus-Crown Engagement Ring', weight: 6.8, making: 16, stoneVal: 224000, carat: '2.05 ct', clarity: 'VVS1', colour: 'D' },
    ],
  },
  {
    category: 'Diamond Bracelets',
    prefix: 'DB',
    collection: 'diamond',
    shape: 'bracelet',
    fastening: 'bracelet',
    purity: '18K White Gold (Demo Spec)',
    diamond: true,
    items: [
      { id: 'niv-dia-004', sku: 'NIV-DB-2014', name: 'Chandra Cluster Diamond Bracelet', weight: 19.5, making: 17, stoneVal: 325000, carat: '6.20 ct', clarity: 'VVS2', colour: 'E–F' },
      { name: 'Noor Classic Tennis Line Bracelet', weight: 16.2, making: 17, stoneVal: 285000, carat: '5.50 ct', clarity: 'VVS1', colour: 'E' },
      { name: 'Aanya Hinged Diamond Cuff', weight: 24.8, making: 18, stoneVal: 412000, carat: '7.40 ct', clarity: 'VVS1', colour: 'E' },
      { name: 'Riva Marquise Link Bracelet', weight: 18.0, making: 17, stoneVal: 304000, carat: '5.80 ct', clarity: 'VVS2', colour: 'F' },
    ],
  },
  {
    category: 'Contemporary Jewellery',
    prefix: 'CJ',
    collection: 'diamond',
    shape: 'contemporary',
    fastening: 'necklace',
    purity: '18K Rose & White Gold (Demo Spec)',
    tryOnType: 'necklace',
    tryOnStyle: 'diamond',
    diamond: true,
    items: [
      { id: 'niv-dia-005', sku: 'NIV-CJ-2018', name: 'Meera Contemporary Diamond Suite', weight: 58.0, making: 19, stoneVal: 740000, best: true, carat: '13.80 ct', clarity: 'VVS1–VVS2', colour: 'E' },
      { name: 'Aria Sculptural Open Choker', weight: 26.4, making: 18, stoneVal: 295000, carat: '4.80 ct', clarity: 'VVS2', colour: 'E–F' },
      { name: 'Elara Geometric Lariat Necklace', weight: 18.8, making: 17, stoneVal: 215000, carat: '3.40 ct', clarity: 'VVS1', colour: 'E' },
      { name: 'Ishani Minimalist Solitaire Suite', weight: 22.0, making: 18, stoneVal: 268000, carat: '4.10 ct', clarity: 'VVS1', colour: 'D–E' },
      { name: 'Navya Modernist Pearl-Diamond Collar', weight: 31.2, making: 18, stoneVal: 342000, carat: '5.60 ct', clarity: 'VVS2', colour: 'E' },
    ],
  },
];

function svgShell(title, subtitle, bg, bodySvg, footerLabel) {
  const [c1, c2, c3] = bg;
  const isLight = c1.startsWith('#F');
  const txt = isLight ? '#38221D' : '#FAF5EB';
  const sub = isLight ? '#6B4E44' : '#DFC388';
  const border = isLight ? 'rgba(73,15,32,0.2)' : 'rgba(198,161,91,0.34)';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="600" height="600">
  <defs>
    <radialGradient id="bg" cx="50%" cy="38%" r="70%">
      <stop offset="0%" stop-color="${c3}"/>
      <stop offset="55%" stop-color="${c1}"/>
      <stop offset="100%" stop-color="${c2}"/>
    </radialGradient>
    <linearGradient id="gold" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#F2DC9B"/>
      <stop offset="45%" stop-color="#C6A15B"/>
      <stop offset="100%" stop-color="#8C6629"/>
    </linearGradient>
    <linearGradient id="silver" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="50%" stop-color="#E7E1D4"/>
      <stop offset="100%" stop-color="#B8AE9B"/>
    </linearGradient>
    <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="10" stdDeviation="12" flood-color="#1A050C" flood-opacity="0.38"/>
    </filter>
  </defs>
  <rect width="600" height="600" fill="url(#bg)"/>
  <rect x="22" y="22" width="556" height="556" fill="none" stroke="${border}" stroke-width="1"/>
  <rect x="30" y="30" width="540" height="540" fill="none" stroke="${border}" stroke-width="0.6" stroke-dasharray="4 6"/>
  <text x="300" y="64" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11" letter-spacing="4" fill="${sub}">${subtitle.toUpperCase()}</text>
  <g filter="url(#glow)">
    ${bodySvg}
  </g>
  <text x="300" y="530" text-anchor="middle" font-family="Cormorant Garamond, Georgia, serif" font-size="22" fill="${txt}">${title}</text>
  <text x="300" y="556" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10" letter-spacing="2.2" fill="${sub}" opacity="0.85">${footerLabel}</text>
</svg>`;
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildJewelleryFrontBody(shape, isDiamond, gem, seed) {
  const metal = isDiamond ? 'url(#silver)' : 'url(#gold)';
  const stroke = isDiamond ? '#6E6354' : '#38221D';
  const accent = isDiamond ? '#FFFFFF' : gem.color;
  const rot = (seed % 3) * 4 - 4;

  switch (shape) {
    case 'necklace':
    case 'haram':
    case 'choker':
    case 'diamondnecklace':
    case 'contemporary': {
      const deep = shape === 'haram' ? 395 : shape === 'choker' || shape === 'diamondnecklace' ? 320 : 350;
      const beads = [-115, -88, -60, -32, 0, 32, 60, 88, 115];
      return `<g transform="translate(0,${shape === 'choker' ? 20 : 0})">
        <path d="M130 140 Q300 ${deep + 70} 470 140" fill="none" stroke="${metal}" stroke-width="${shape === 'choker' ? 18 : 13}" stroke-linecap="round"/>
        <path d="M145 152 Q300 ${deep + 48} 455 152" fill="none" stroke="${stroke}" stroke-width="1.2" stroke-dasharray="5 5" opacity="0.5"/>
        ${beads.map((dx, i) => {
          const t = dx / 115;
          const y = deep - t * t * (shape === 'haram' ? 128 : 96);
          const r = i === 4 ? (shape === 'contemporary' ? 24 : 30) : 11 + (4 - Math.abs(i - 4)) * 2;
          return `<circle cx="${300 + dx}" cy="${y}" r="${r}" fill="${metal}" stroke="${stroke}" stroke-width="1.2"/>
            <circle cx="${300 + dx}" cy="${y}" r="${r * 0.42}" fill="${accent}" opacity="0.92"/>`;
        }).join('')}
        ${shape === 'diamondnecklace' || shape === 'contemporary'
          ? `<polygon points="300,${deep + 28} 320,${deep + 62} 300,${deep + 94} 280,${deep + 62}" fill="#FFFFFF" stroke="${stroke}" stroke-width="1"/>`
          : [-22, -10, 0, 10, 22].map((dx) => `<circle cx="${300 + dx}" cy="${deep + 42 + (Math.abs(dx) === 0 ? 10 : 0)}" r="5" fill="#FAF5EB"/>`).join('')}
      </g>`;
    }
    case 'kasula': {
      const coins = [];
      for (let i = -7; i <= 7; i += 1) {
        const angle = (i / 8.5) * (Math.PI * 0.56);
        const cx = 300 + Math.sin(angle) * 162;
        const cy = 225 + Math.cos(angle) * 138;
        coins.push(`<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="20" fill="${metal}" stroke="${stroke}" stroke-width="1.3"/>
          <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="6" fill="${accent}"/>`);
      }
      return `<path d="M138 220 Q300 410 462 220" fill="none" stroke="${metal}" stroke-width="12"/>${coins.join('')}`;
    }
    case 'vaddanam':
    case 'vanki': {
      const curve = shape === 'vanki' ? 160 : 285;
      return `<g transform="translate(0,18)">
        <path d="M88 ${shape === 'vanki' ? 350 : 265} Q300 ${curve} 512 ${shape === 'vanki' ? 350 : 265} L486 ${shape === 'vanki' ? 395 : 326} Q300 ${curve + 62} 114 ${shape === 'vanki' ? 395 : 326} Z" fill="${metal}" stroke="${stroke}" stroke-width="1.5"/>
        <circle cx="300" cy="${shape === 'vanki' ? 270 : 302}" r="40" fill="${metal}" stroke="${stroke}" stroke-width="1.5"/>
        <circle cx="300" cy="${shape === 'vanki' ? 270 : 302}" r="18" fill="${accent}"/>
        ${[-120, -68, 68, 120].map((dx) => `<circle cx="${300 + dx}" cy="${shape === 'vanki' ? 304 : 308}" r="12" fill="${accent}" stroke="${stroke}" stroke-width="1"/>`).join('')}
        ${[-90, -60, -30, 0, 30, 60, 90].map((dx) => `<circle cx="${300 + dx}" cy="${shape === 'vanki' ? 344 : 352}" r="5.5" fill="#FAF5EB"/>`).join('')}
      </g>`;
    }
    case 'bangle':
    case 'kada': {
      const thick = shape === 'kada' ? 34 : 20;
      return `<g transform="rotate(${rot}, 300, 295)">
        <ellipse cx="268" cy="296" rx="105" ry="122" fill="none" stroke="${metal}" stroke-width="${thick}"/>
        <ellipse cx="332" cy="296" rx="105" ry="122" fill="none" stroke="${metal}" stroke-width="${thick}" opacity="0.92"/>
        ${[-70, -30, 10, 50, 90].map((dy) => `<circle cx="${268 + (dy % 20)}" cy="${296 + dy}" r="6" fill="${accent}"/>`).join('')}
        ${[-70, -30, 10, 50, 90].map((dy) => `<circle cx="${332 - (dy % 20)}" cy="${296 + dy}" r="6" fill="${accent}"/>`).join('')}
      </g>`;
    }
    case 'jhumka':
    case 'chandbali':
    case 'stud':
    case 'drop':
    case 'diamondearring': {
      const pair = [215, 385].map((cx) => {
        if (shape === 'stud') {
          return `<circle cx="${cx}" cy="295" r="46" fill="${metal}" stroke="${stroke}" stroke-width="1.4"/>
            <circle cx="${cx}" cy="295" r="20" fill="${accent}"/>
            ${[0, 60, 120, 180, 240, 300].map((a) => {
              const rad = (a * Math.PI) / 180;
              return `<circle cx="${(cx + Math.cos(rad) * 32).toFixed(1)}" cy="${(295 + Math.sin(rad) * 32).toFixed(1)}" r="5" fill="#FAF5EB"/>`;
            }).join('')}`;
        }
        if (shape === 'chandbali') {
          return `<circle cx="${cx}" cy="212" r="20" fill="${metal}" stroke="${stroke}" stroke-width="1.2"/>
            <circle cx="${cx}" cy="212" r="8" fill="${accent}"/>
            <path d="M${cx - 52} 285 A54 54 0 1 0 ${cx + 52} 285 A36 36 0 1 1 ${cx - 52} 285 Z" fill="${metal}" stroke="${stroke}" stroke-width="1.4"/>
            ${[-30, -15, 0, 15, 30].map((dx) => `<circle cx="${cx + dx}" cy="${356 + (Math.abs(dx) === 0 ? 7 : 0)}" r="6" fill="#FAF5EB"/>`).join('')}`;
        }
        if (shape === 'drop' || shape === 'diamondearring') {
          return `<circle cx="${cx}" cy="196" r="18" fill="${metal}" stroke="${stroke}" stroke-width="1.2"/>
            <polygon points="${cx},230 ${cx + 28},302 ${cx},374 ${cx - 28},302" fill="${isDiamond ? '#FFFFFF' : metal}" stroke="${stroke}" stroke-width="1.2"/>
            <polygon points="${cx},250 ${cx + 15},302 ${cx},352 ${cx - 15},302" fill="${accent}" opacity="0.88"/>
            <circle cx="${cx}" cy="390" r="9" fill="#FAF5EB"/>`;
        }
        // jhumka
        return `<circle cx="${cx}" cy="204" r="24" fill="${metal}" stroke="${stroke}" stroke-width="1.3"/>
          <circle cx="${cx}" cy="204" r="9" fill="${accent}"/>
          <path d="M${cx - 50} 348 Q${cx - 48} 248 ${cx} 248 Q${cx + 48} 248 ${cx + 50} 348 Z" fill="${metal}" stroke="${stroke}" stroke-width="1.4"/>
          <line x1="${cx - 42}" y1="304" x2="${cx + 42}" y2="304" stroke="${accent}" stroke-width="6" stroke-dasharray="6 6"/>
          ${[-34, -17, 0, 17, 34].map((dx) => `<circle cx="${cx + dx}" cy="364" r="6" fill="#FAF5EB"/>`).join('')}`;
      });
      return pair.join('');
    }
    case 'chandrasurya':
      return `<g>
        <path d="M180 220 A72 72 0 1 0 260 340 A54 54 0 1 1 180 220 Z" fill="${metal}" stroke="${stroke}" stroke-width="1.5"/>
        <circle cx="385" cy="295" r="54" fill="${metal}" stroke="${stroke}" stroke-width="1.5"/>
        <circle cx="385" cy="295" r="22" fill="${accent}"/>
        ${Array.from({ length: 12 }, (_, i) => {
          const a = (i / 12) * Math.PI * 2;
          return `<line x1="${(385 + Math.cos(a) * 58).toFixed(1)}" y1="${(295 + Math.sin(a) * 58).toFixed(1)}" x2="${(385 + Math.cos(a) * 84).toFixed(1)}" y2="${(295 + Math.sin(a) * 84).toFixed(1)}" stroke="${metal}" stroke-width="4"/>`;
        }).join('')}
      </g>`;
    case 'jada':
    case 'jadakuchulu':
    case 'hair': {
      const discs = [48, 42, 36, 30, 25];
      let y = 148;
      return discs.map((r, i) => {
        const el = `<circle cx="300" cy="${y}" r="${r}" fill="${metal}" stroke="${stroke}" stroke-width="1.4"/>
          <circle cx="300" cy="${y}" r="${r * 0.4}" fill="${accent}"/>`;
        y += r * 1.48 + 10;
        if (i === discs.length - 1 && shape === 'jadakuchulu') {
          return `${el}<line x1="286" y1="${y - 24}" x2="278" y2="470" stroke="#C6A15B" stroke-width="5"/>
            <line x1="300" y1="${y - 24}" x2="300" y2="478" stroke="#6B1228" stroke-width="6"/>
            <line x1="314" y1="${y - 24}" x2="322" y2="470" stroke="#C6A15B" stroke-width="5"/>`;
        }
        return el;
      }).join('');
    }
    case 'ring':
      return `<g>
        <ellipse cx="300" cy="336" rx="88" ry="86" fill="none" stroke="url(#silver)" stroke-width="18"/>
        <circle cx="300" cy="236" r="46" fill="url(#silver)" stroke="${stroke}" stroke-width="1.4"/>
        <polygon points="300,192 332,236 300,278 268,236" fill="#FFFFFF" stroke="#8C8070" stroke-width="1.2"/>
        <polygon points="300,204 318,236 300,266 282,236" fill="#F2EBDD" opacity="0.55"/>
      </g>`;
    case 'bracelet':
      return `<g transform="rotate(-14, 300, 295)">
        <ellipse cx="300" cy="295" rx="158" ry="96" fill="none" stroke="url(#silver)" stroke-width="16"/>
        ${Array.from({ length: 14 }, (_, i) => {
          const a = (i / 14) * Math.PI * 2;
          return `<circle cx="${(300 + Math.cos(a) * 158).toFixed(1)}" cy="${(295 + Math.sin(a) * 96).toFixed(1)}" r="10" fill="#FFFFFF" stroke="#7A7062" stroke-width="1"/>`;
        }).join('')}
      </g>`;
    default:
      return `<circle cx="300" cy="295" r="90" fill="${metal}" stroke="${stroke}" stroke-width="2"/>`;
  }
}

function buildBackClaspBody(fasteningKey, isDiamond) {
  const metal = isDiamond ? 'url(#silver)' : 'url(#gold)';
  const f = FASTENING_INFO[fasteningKey] || FASTENING_INFO.necklace;
  return `<g>
    <rect x="115" y="155" width="370" height="270" rx="4" fill="none" stroke="#C6A15B" stroke-opacity="0.32" stroke-dasharray="4 6"/>
    <path d="M165 290 H265" stroke="${metal}" stroke-width="10" stroke-linecap="round"/>
    <path d="M335 290 H435" stroke="${metal}" stroke-width="10" stroke-linecap="round"/>
    <circle cx="272" cy="290" r="18" fill="none" stroke="${metal}" stroke-width="8"/>
    <circle cx="328" cy="290" r="18" fill="none" stroke="${metal}" stroke-width="8"/>
    <path d="M286 278 C302 260, 302 320, 318 302" fill="none" stroke="#FAF5EB" stroke-width="4" stroke-linecap="round"/>
    <text x="300" y="378" text-anchor="middle" font-family="Manrope, sans-serif" font-size="13" font-weight="600" letter-spacing="2" fill="#DFC388">${escapeXml(f.code)}</text>
    <text x="300" y="400" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11" fill="#FAF5EB" opacity="0.82">${escapeXml(f.name)}</text>
    <text x="300" y="205" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10" letter-spacing="2.2" fill="#DFC388" opacity="0.72">REVERSE &amp; FASTENING SCHEMATIC</text>
  </g>`;
}

function buildSideProfileBody(shape, isDiamond) {
  const metal = isDiamond ? 'url(#silver)' : 'url(#gold)';
  return `<g>
    <line x1="110" y1="365" x2="490" y2="365" stroke="#C6A15B" stroke-opacity="0.35" stroke-dasharray="3 5"/>
    <path d="M150 365 Q300 175 450 365 Z" fill="${metal}" opacity="0.26" stroke="${metal}" stroke-width="3"/>
    <path d="M190 365 Q300 225 410 365" fill="none" stroke="${metal}" stroke-width="7"/>
    <circle cx="300" cy="222" r="22" fill="${isDiamond ? '#FFFFFF' : '#8A1632'}" stroke="${metal}" stroke-width="5"/>
    <line x1="478" y1="220" x2="478" y2="365" stroke="#DFC388" stroke-width="1.2"/>
    <line x1="470" y1="220" x2="486" y2="220" stroke="#DFC388" stroke-width="1.2"/>
    <line x1="470" y1="365" x2="486" y2="365" stroke="#DFC388" stroke-width="1.2"/>
    <text x="300" y="410" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11" letter-spacing="2" fill="#FAF5EB" opacity="0.82">ELEVATION &amp; RELIEF DEPTH (${escapeXml(shape.toUpperCase())})</text>
  </g>`;
}

function buildCraftDetailBody(isDiamond, gem, purity) {
  const metal = isDiamond ? 'url(#silver)' : 'url(#gold)';
  const accent = isDiamond ? '#FFFFFF' : gem.color;
  return `<g>
    <circle cx="300" cy="292" r="142" fill="none" stroke="#C6A15B" stroke-width="1.4" stroke-dasharray="4 6"/>
    <circle cx="300" cy="292" r="118" fill="${metal}" opacity="0.92" stroke="#38221D" stroke-width="2"/>
    ${Array.from({ length: 16 }, (_, i) => {
      const a = (i / 16) * Math.PI * 2;
      return `<circle cx="${(300 + Math.cos(a) * 94).toFixed(1)}" cy="${(292 + Math.sin(a) * 94).toFixed(1)}" r="10" fill="#FAF5EB" opacity="0.88"/>`;
    }).join('')}
    <polygon points="300,224 352,292 300,360 248,292" fill="${accent}" stroke="#38221D" stroke-width="1.8"/>
    <polygon points="300,248 328,292 300,336 272,292" fill="${isDiamond ? '#F2EBDD' : gem.highlight}" opacity="0.58"/>
    <text x="300" y="468" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10.5" letter-spacing="1.8" fill="#DFC388">${escapeXml(purity.replace(' (Demo Spec)', ''))} · ${escapeXml(isDiamond ? 'FACETED BRILLIANCE' : gem.name.toUpperCase())}</text>
  </g>`;
}

function buildModelStylingBody(shape, isDiamond, gem, skin, outfit) {
  const metal = isDiamond ? 'url(#silver)' : 'url(#gold)';
  const accent = isDiamond ? '#FFFFFF' : gem.color;
  const isEarring = ['jhumka', 'chandbali', 'stud', 'drop', 'diamondearring'].includes(shape);
  const isHair = ['jada', 'jadakuchulu', 'chandrasurya', 'hair'].includes(shape);
  const isWrist = ['bangle', 'kada', 'bracelet', 'ring'].includes(shape);

  // Jewellery-first bust/portrait styling with diverse Indian skin tones
  return `<g>
    <!-- Garment drape -->
    <path d="M90 500 Q150 375 232 342 L368 342 Q450 375 510 500 Z" fill="${outfit.garment}" stroke="${outfit.trim}" stroke-width="2.5"/>
    <path d="M120 492 Q250 400 410 492" fill="none" stroke="${outfit.trim}" stroke-width="2" opacity="0.7"/>
    <!-- Neck & shoulders (diverse Indian skin tone) -->
    <path d="M250 278 C250 326, 232 356, 178 380 L238 418 Q300 442 362 418 L422 380 C368 356, 350 326, 350 278 Z" fill="${skin.hex}"/>
    <ellipse cx="300" cy="212" rx="68" ry="82" fill="${skin.hex}"/>
    <!-- Hair frame -->
    <path d="M228 214 C224 134, 260 112, 300 112 C340 112, 376 134, 372 214 C354 176, 332 162, 300 162 C268 162, 246 176, 228 214 Z" fill="#1F1210"/>
    <!-- Subtle skin highlight -->
    <ellipse cx="288" cy="200" rx="18" ry="30" fill="${skin.highlight}" opacity="0.2"/>
    <!-- Subtle editorial minimal features -->
    <circle cx="300" cy="182" r="4" fill="#8A1632"/>
    <!-- Highlighted Jewellery Focal Piece -->
    ${isHair
      ? `<circle cx="242" cy="154" r="14" fill="${metal}"/><circle cx="358" cy="154" r="14" fill="${metal}"/>
         <circle cx="300" cy="152" r="11" fill="${metal}"/><circle cx="300" cy="152" r="5" fill="${accent}"/>`
      : ''}
    ${isEarring
      ? `<circle cx="230" cy="236" r="11" fill="${metal}"/><path d="M214 274 Q214 246 230 246 Q246 246 246 274 Z" fill="${metal}" stroke="#38221D" stroke-width="0.8"/>
         <circle cx="370" cy="236" r="11" fill="${metal}"/><path d="M354 274 Q354 246 370 246 Q386 246 386 274 Z" fill="${metal}" stroke="#38221D" stroke-width="0.8"/>`
      : ''}
    ${!isWrist
      ? `<path d="M238 338 Q300 434 362 338" fill="none" stroke="${metal}" stroke-width="10" stroke-linecap="round"/>
         <circle cx="300" cy="392" r="16" fill="${metal}" stroke="#38221D" stroke-width="1"/>
         <circle cx="300" cy="392" r="7" fill="${accent}"/>`
      : `<rect x="218" y="388" width="164" height="32" rx="16" fill="${metal}" stroke="#38221D" stroke-width="1.2"/>
         <circle cx="300" cy="404" r="10" fill="${accent}"/>`}
    <rect x="78" y="458" width="444" height="44" fill="rgba(43,9,21,0.72)" stroke="${outfit.trim}" stroke-opacity="0.5"/>
    <text x="300" y="485" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10.5" letter-spacing="1.4" fill="#FAF5EB">${escapeXml(skin.label)} · ${escapeXml(outfit.label)}</text>
  </g>`;
}

const generatedProducts = [];
let globalIdx = 0;

for (const def of CATEGORY_DEFS) {
  def.items.forEach((item, localIdx) => {
    globalIdx += 1;
    const sku = item.sku || `NIV-${def.prefix}-${String(1000 + globalIdx).slice(1)}`;
    const id = item.id || `niv-${def.prefix.toLowerCase()}-${String(globalIdx).padStart(3, '0')}`;
    const gem = GEM_PALETTES[(item.gem ?? localIdx) % GEM_PALETTES.length];
    const bg = BACKGROUNDS[(globalIdx + localIdx) % BACKGROUNDS.length];
    const darkBg = BACKGROUNDS[globalIdx % 2 === 0 ? 0 : 1];
    const skin = SKIN_TONES[(globalIdx + localIdx) % SKIN_TONES.length];
    const outfit = def.diamond
      ? OUTFIT_STYLES[globalIdx % 2 === 0 ? 5 : 4]
      : OUTFIT_STYLES[(globalIdx + localIdx) % 4];
    const fastening = FASTENING_INFO[def.fastening] || FASTENING_INFO.necklace;

    // 1. Front View (use real AI photo ONLY for its exact matching piece, else unique local SVG)
    const frontPath = item.realImg || `./images/catalog/${sku}-front.svg`;
    if (!item.realImg) {
      fs.writeFileSync(
        path.join(OUT_DIR, `${sku}-front.svg`),
        svgShell(
          escapeXml(item.name),
          `${def.category} · Front View`,
          bg,
          buildJewelleryFrontBody(def.shape, Boolean(def.diamond), gem, globalIdx),
          `CONCEPT PLATE · ${sku} · DEMO DATA`
        )
      );
    }

    // 2. Back / Clasp Fastening View
    const backPath = `./images/catalog/${sku}-back.svg`;
    fs.writeFileSync(
      path.join(OUT_DIR, `${sku}-back.svg`),
      svgShell(
        escapeXml(item.name),
        'Back View & Fastening',
        darkBg,
        buildBackClaspBody(def.fastening, Boolean(def.diamond)),
        `CLASP SCHEMATIC · ${sku}`
      )
    );

    // 3. Side Profile View
    const sidePath = `./images/catalog/${sku}-side.svg`;
    fs.writeFileSync(
      path.join(OUT_DIR, `${sku}-side.svg`),
      svgShell(
        escapeXml(item.name),
        'Side Profile View',
        bg,
        buildSideProfileBody(def.shape, Boolean(def.diamond)),
        `SIDE ELEVATION · ${sku}`
      )
    );

    // 4. Close-Up Craft & Stone Detail
    const detailPath = `./images/catalog/${sku}-detail.svg`;
    fs.writeFileSync(
      path.join(OUT_DIR, `${sku}-detail.svg`),
      svgShell(
        escapeXml(item.name),
        'Craft & Stone Detail',
        darkBg,
        buildCraftDetailBody(Boolean(def.diamond), gem, def.purity),
        `MACRO STUDY · ${sku}`
      )
    );

    // 5. Diverse Model Styling View
    const modelPath = `./images/catalog/${sku}-model.svg`;
    fs.writeFileSync(
      path.join(OUT_DIR, `${sku}-model.svg`),
      svgShell(
        escapeXml(item.name),
        'Model Styling View',
        BACKGROUNDS[2],
        buildModelStylingBody(def.shape, Boolean(def.diamond), gem, skin, outfit),
        'CONCEPT STYLING ILLUSTRATION · DEMO'
      )
    );

    const product = {
      id,
      sku,
      name: item.name,
      collection: def.collection,
      category: def.category,
      isBestseller: Boolean(item.best),
      purity: def.purity,
      weightGrams: item.weight,
      makingChargePercent: item.making,
      stoneValue: item.stoneVal,
      stoneDetails: def.diamond
        ? `Illustrative colourless diamond brilliance (${item.carat} demo spec)`
        : `Illustrative ${gem.name} accents & heritage antique finish`,
      diamondInfo: def.diamond
        ? {
            totalCarat: `${item.carat} (Demo Spec)`,
            clarity: `${item.clarity} (Illustrative)`,
            colour: `${item.colour} (Illustrative)`,
            cut: 'Excellent Brilliant & Pear (Demo)',
          }
        : null,
      image: frontPath,
      gallery: [
        { src: frontPath, label: item.realImg ? 'Front Studio View' : 'Front View (Concept Plate)', shortLabel: 'Front' },
        { src: backPath, label: `Back View — ${fastening.name}`, shortLabel: 'Back' },
        { src: sidePath, label: 'Side Profile & Relief Depth', shortLabel: 'Side' },
        { src: detailPath, label: 'Close-Up Craft & Stone Detail', shortLabel: 'Details' },
        {
          src: modelPath,
          label: 'Model-Wearing View (Concept Illustration)',
          shortLabel: 'On Model',
          stylingNote: `${skin.label} · Styled with ${outfit.label} (illustrative concept plate, not a verified photo).`,
        },
      ],
      description: def.diamond
        ? `${item.name} unites precision diamond symmetry with timeless NIVRITTI heritage poise—crafted as an illustrative concept showcase styled across traditional and contemporary wardrobes.`
        : `${item.name} celebrates classical South Indian ${def.category.toLowerCase()} artistry finished in warm antique tones with illustrative ${gem.name} highlights for ceremonial and heirloom wear.`,
      craftNotes: [
        `Fastening / structure: ${fastening.name} (concept schematic)`,
        def.diamond
          ? `Illustrative diamond grade: ${item.carat}, ${item.clarity}, ${item.colour}`
          : `Inspired by traditional ${def.category.toLowerCase()} & ${gem.name} craftsmanship`,
        `Model styling concept: ${skin.label}, ${outfit.label}`,
      ],
      tryOnType: def.tryOnType || null,
      tryOnStyle: def.tryOnStyle || null,
      availability: 'Illustrative Demo Piece',
    };

    generatedProducts.push(product);
  });
}

const fileContent = `/**
 * NIVRITTI — Expanded Concept Product Catalog (DEMO DATA ONLY)
 * Generated locally with ${generatedProducts.length} distinct products across ${CATEGORY_DEFS.length} categories.
 *
 * IMPORTANT:
 * - All product specifications, weights, purities, diamond grades, SKUs,
 *   making charges, and pricing are ILLUSTRATIVE DEMO DATA for academic showcase.
 * - Real generated studio photographs are mapped only to their exact matching signature pieces.
 * - Additional gallery angles and model-wearing views use bespoke local SVG concept plates
 *   stored in public/images/catalog/ so every product loads reliably with zero broken images.
 */

export const PRODUCTS = ${JSON.stringify(generatedProducts, null, 2)};
`;

fs.writeFileSync(path.join(ROOT, 'src', 'data', 'products.js'), fileContent);

console.log(`Generated ${generatedProducts.length} products across ${CATEGORY_DEFS.length} categories.`);
console.log(`Generated SVG assets in public/images/catalog: ${fs.readdirSync(OUT_DIR).length}`);
