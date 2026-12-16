// =========================================================
// BUMDes Bondalem Mart - Default Catalog & Store Data
// =========================================================

// Helper generator untuk ilustrasi produk SVG crisp & offline-ready
function createProductSvg(bg1, bg2, accent, label, badgeText) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="240" viewBox="0 0 320 240">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bg1}"/>
        <stop offset="100%" stop-color="${bg2}"/>
      </linearGradient>
    </defs>
    <rect width="320" height="240" rx="20" fill="url(#g)"/>
    <circle cx="265" cy="45" r="55" fill="${accent}" fill-opacity="0.14"/>
    <circle cx="55" cy="200" r="65" fill="${accent}" fill-opacity="0.10"/>
    <rect x="96" y="44" width="128" height="122" rx="22" fill="#ffffff" fill-opacity="0.92"/>
    <rect x="116" y="64" width="88" height="14" rx="7" fill="${accent}" fill-opacity="0.25"/>
    <text x="160" y="114" font-family="sans-serif" font-size="22" font-weight="800" fill="${accent}" text-anchor="middle">${label}</text>
    <rect x="118" y="132" width="84" height="20" rx="10" fill="${accent}"/>
    <text x="160" y="146" font-family="sans-serif" font-size="10" font-weight="700" fill="#ffffff" text-anchor="middle">${badgeText}</text>
    <text x="160" y="202" font-family="sans-serif" font-size="11" font-weight="700" fill="${accent}" fill-opacity="0.75" text-anchor="middle">BUMDES BONDALEM MART</text>
  </svg>`;
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

const DEFAULT_STORE_SETTINGS = {
  storeName: "BUMDes Bondalem Mart",
  tagline: "Belanja Kebutuhan Rumah Tangga Mudah & Hemat",
  whatsappNumber: "6281234567890",
  storeAddress: "Jl. Raya Bondalem, Kec. Tejakula, Kab. Buleleng, Bali",
  operationalHours: "Senin - Sabtu, 08.00 - 20.00 WITA",
  deliveryNote: "Pesan sebelum jam 14.00 dikirim di hari yang sama",
  adminPin: "1234"
};

const CATEGORIES = [
  { id: "Semua", label: "Semua Produk", icon: "layout-grid" },
  { id: "Sembako", label: "Sembako & Beras", icon: "wheat" },
  { id: "Minyak & Bumbu", label: "Minyak & Bumbu", icon: "droplets" },
  { id: "Mie & Instan", label: "Mie & Makanan Instan", icon: "soup" },
  { id: "Minuman", label: "Minuman & Susu", icon: "cup-soda" },
  { id: "Biskuit & Snack", label: "Biskuit & Snack", icon: "cookie" },
  { id: "Kebutuhan Rumah", label: "Perlengkapan Rumah", icon: "sparkles" },
  { id: "Paket Hemat", label: "Paket Hemat", icon: "package-check" }
];

const DEFAULT_PRODUCTS = [
  {
    id: "PRD-001",
    code: "8992628022156",
    name: "Bimoli Minyak Goreng Klasik 1 Liter",
    description: "Minyak goreng kelapa sawit pouch 1000 ml jernih & sehat.",
    category: "Minyak & Bumbu",
    unitBase: "Pcs",
    priceBase: 21500,
    unitBulk: "Karton",
    bulkQty: 12,
    priceBulk: 252000,
    minOrder: 1,
    maxOrder: 10,
    isPromo: false,
    image: createProductSvg("#fef3c7", "#fde68a", "#d97706", "BIMOLI", "1 LITER")
  },
  {
    id: "PRD-002",
    code: "8992628020152",
    name: "Bimoli Minyak Goreng Klasik 2 Liter",
    description: "Kemasan pouch hemat 2000 ml cocok untuk kebutuhan dapur keluarga.",
    category: "Minyak & Bumbu",
    unitBase: "Pcs",
    priceBase: 41500,
    unitBulk: "Karton",
    bulkQty: 6,
    priceBulk: 244000,
    minOrder: 1,
    maxOrder: 10,
    isPromo: false,
    image: createProductSvg("#fef3c7", "#fcd34d", "#b45309", "BIMOLI", "2 LITER")
  },
  {
    id: "PRD-003",
    code: "300710042",
    name: "Beras SPHP Bulog Premium 5 Kg",
    description: "Beras medium putih pulen bersih kemasan karung 5 kg.",
    category: "Sembako",
    unitBase: "Sak",
    priceBase: 62500,
    unitBulk: "Bal (5 Sak)",
    bulkQty: 5,
    priceBulk: 310000,
    minOrder: 1,
    maxOrder: 10,
    isPromo: true,
    image: createProductSvg("#ecfdf5", "#d1fae5", "#059669", "BERAS SPHP", "5 KG")
  },
  {
    id: "PRD-004",
    code: "8992826122337",
    name: "Minyakita Refill 2 Liter Sinarmas",
    description: "Minyak goreng kemasan bantal resmi 2 liter berkualitas.",
    category: "Minyak & Bumbu",
    unitBase: "Pcs",
    priceBase: 34000,
    unitBulk: "Karton",
    bulkQty: 6,
    priceBulk: 198000,
    minOrder: 1,
    maxOrder: 6,
    isPromo: false,
    image: createProductSvg("#fef9c3", "#fef08a", "#ca8a04", "MINYAKITA", "2 LITER")
  },
  {
    id: "PRD-005",
    code: "8992846532785",
    name: "Minyak Rizki Botol 800 ml",
    description: "Minyak goreng kemasan botol praktis mudah disimpan.",
    category: "Minyak & Bumbu",
    unitBase: "Botol",
    priceBase: 17500,
    unitBulk: "Karton",
    bulkQty: 12,
    priceBulk: 204000,
    minOrder: 1,
    maxOrder: 15,
    isPromo: false,
    image: createProductSvg("#ffedd5", "#fed7aa", "#ea580c", "RIZKI", "800 ML")
  },
  {
    id: "PRD-006",
    code: "899100210112",
    name: "Gula Pasir Gulaku Putih Premium 1 Kg",
    description: "Gula tebu asli kristal putih higienis kemasan 1000 gram.",
    category: "Sembako",
    unitBase: "Pcs",
    priceBase: 18500,
    unitBulk: "Karton",
    bulkQty: 24,
    priceBulk: 432000,
    minOrder: 1,
    maxOrder: 20,
    isPromo: false,
    image: createProductSvg("#d1fae5", "#a7f3d0", "#047857", "GULAKU", "1 KG")
  },
  {
    id: "PRD-007",
    code: "8992388111206",
    name: "ABC Mie Instan Selera Pedas Gulai Ayam",
    description: "Mie kuah rasa gulai ayam pedas nikmat siap saji.",
    category: "Mie & Makanan Instan",
    unitBase: "Pcs",
    priceBase: 2800,
    unitBulk: "Karton",
    bulkQty: 40,
    priceBulk: 106000,
    minOrder: 3,
    maxOrder: 20,
    isPromo: false,
    image: createProductSvg("#fee2e2", "#fecaca", "#dc2626", "ABC PEDAS", "GULAI AYAM")
  },
  {
    id: "PRD-008",
    code: "8992388111237",
    name: "ABC Mie Instan Soup Ayam Bawang",
    description: "Mie kuah klasik kaldu ayam bawang gurih 70 gram.",
    category: "Mie & Makanan Instan",
    unitBase: "Pcs",
    priceBase: 2600,
    unitBulk: "Karton",
    bulkQty: 40,
    priceBulk: 98000,
    minOrder: 3,
    maxOrder: 20,
    isPromo: false,
    image: createProductSvg("#fce7f3", "#fbcfe8", "#db2777", "ABC SOUP", "AYAM BAWANG")
  },
  {
    id: "PRD-009",
    code: "899886620031",
    name: "Indomie Goreng Spesial Original 85g",
    description: "Mie goreng favorit keluarga lengkap dengan bumbu & bawang goreng.",
    category: "Mie & Makanan Instan",
    unitBase: "Pcs",
    priceBase: 3200,
    unitBulk: "Karton",
    bulkQty: 40,
    priceBulk: 122000,
    minOrder: 3,
    maxOrder: 25,
    isPromo: false,
    image: createProductSvg("#fef3c7", "#fde68a", "#b45309", "INDOMIE", "GORENG")
  },
  {
    id: "PRD-010",
    code: "899110220301",
    name: "Telur Ayam Negeri Segar 1 Krat (30 Butir)",
    description: "Telur ayam lokal segar langsung dari peternak desa Bondalem.",
    category: "Sembako",
    unitBase: "Krat",
    priceBase: 54000,
    unitBulk: "Ikat (5 Krat)",
    bulkQty: 5,
    priceBulk: 265000,
    minOrder: 1,
    maxOrder: 10,
    isPromo: false,
    image: createProductSvg("#ffedd5", "#fed7aa", "#c2410c", "TELUR SEGAR", "30 BUTIR")
  },
  {
    id: "PRD-011",
    code: "899276113401",
    name: "Tepung Terigu Segitiga Biru 1 Kg",
    description: "Tepung terigu protein sedang serbaguna untuk kue dan gorengan.",
    category: "Sembako",
    unitBase: "Pcs",
    priceBase: 13500,
    unitBulk: "Karton",
    bulkQty: 12,
    priceBulk: 156000,
    minOrder: 1,
    maxOrder: 15,
    isPromo: false,
    image: createProductSvg("#dbeafe", "#bfdbfe", "#1d4ed8", "SEGITIGA", "1 KG")
  },
  {
    id: "PRD-012",
    code: "899999900412",
    name: "Bango Kecap Manis Refill 520 ml",
    description: "Kecap manis kedelai hitam pilihan kemasan pouch isi ulang.",
    category: "Minyak & Bumbu",
    unitBase: "Pcs",
    priceBase: 24500,
    unitBulk: "Karton",
    bulkQty: 12,
    priceBulk: 285000,
    minOrder: 1,
    maxOrder: 12,
    isPromo: false,
    image: createProductSvg("#f3e8ff", "#e9d5ff", "#6d28d9", "BANGO", "520 ML")
  },
  {
    id: "PRD-013",
    code: "899600130101",
    name: "Kopi Kapal Api Special Mix 1 Renceng",
    description: "Kopi bubuk plus gula praktis isi 10 sachet @ 24 gram.",
    category: "Minuman",
    unitBase: "Renceng",
    priceBase: 15500,
    unitBulk: "Karton",
    bulkQty: 12,
    priceBulk: 180000,
    minOrder: 1,
    maxOrder: 15,
    isPromo: false,
    image: createProductSvg("#fee2e2", "#fecaca", "#991b1b", "KAPAL API", "10 SACHET")
  },
  {
    id: "PRD-014",
    code: "899274511092",
    name: "Frisian Flag Kental Manis Putih 545g",
    description: "Susu kental manis nikmat untuk campuran minuman dan roti.",
    category: "Minuman",
    unitBase: "Pouch",
    priceBase: 17000,
    unitBulk: "Karton",
    bulkQty: 12,
    priceBulk: 198000,
    minOrder: 1,
    maxOrder: 12,
    isPromo: false,
    image: createProductSvg("#e0f2fe", "#bae6fd", "#0369a1", "FRISIAN FLAG", "545 GRAM")
  },
  {
    id: "PRD-015",
    code: "899888812004",
    name: "Aqua Air Mineral Gelas 220 ml (1 Dus)",
    description: "Air mineral pegunungan higienis kemasan cup isi 48 gelas.",
    category: "Minuman",
    unitBase: "Dus",
    priceBase: 36000,
    unitBulk: "Grosir (5 Dus)",
    bulkQty: 5,
    priceBulk: 175000,
    minOrder: 1,
    maxOrder: 20,
    isPromo: false,
    image: createProductSvg("#cffafe", "#a5f3fc", "#0e7490", "AQUA CUP", "ISI 48")
  },
  {
    id: "PRD-016",
    code: "899600141023",
    name: "Roma Malkist Crackers Kelapa 135g",
    description: "Biskuit renyah tabur gula dan kelapa gurih teman minum teh.",
    category: "Biskuit & Snack",
    unitBase: "Pcs",
    priceBase: 8500,
    unitBulk: "Karton",
    bulkQty: 24,
    priceBulk: 194000,
    minOrder: 1,
    maxOrder: 20,
    isPromo: false,
    image: createProductSvg("#fef3c7", "#fde68a", "#d97706", "ROMA MALKIST", "135 GRAM")
  },
  {
    id: "PRD-017",
    code: "899999951822",
    name: "Sunlight Jeruk Nipis Refill 650 ml",
    description: "Sabun cuci piring ekstrak jeruk nipis ampuh angkat lemak.",
    category: "Kebutuhan Rumah",
    unitBase: "Pouch",
    priceBase: 13500,
    unitBulk: "Karton",
    bulkQty: 12,
    priceBulk: 156000,
    minOrder: 1,
    maxOrder: 15,
    isPromo: false,
    image: createProductSvg("#d1fae5", "#6ee7b7", "#047857", "SUNLIGHT", "650 ML")
  },
  {
    id: "PRD-018",
    code: "899999934119",
    name: "Rinso Anti Noda Molto 770 gram",
    description: "Deterjen bubuk wangi segar membersihkan noda membandel.",
    category: "Kebutuhan Rumah",
    unitBase: "Pcs",
    priceBase: 21000,
    unitBulk: "Karton",
    bulkQty: 12,
    priceBulk: 242000,
    minOrder: 1,
    maxOrder: 12,
    isPromo: false,
    image: createProductSvg("#e0e7ff", "#c7d2fe", "#4338ca", "RINSO MOLTO", "770 GRAM")
  },
  {
    id: "PRD-019",
    code: "PKT-HEMAT-01",
    name: "Paket Sembako Keluarga Hemat A",
    description: "Isi: Beras SPHP 5 Kg + Minyak Goreng 2L + Gula Pasir 1 Kg.",
    category: "Paket Hemat",
    unitBase: "Paket",
    priceBase: 118000,
    unitBulk: "Grosir (5 Paket)",
    bulkQty: 5,
    priceBulk: 575000,
    minOrder: 1,
    maxOrder: 10,
    isPromo: true,
    image: createProductSvg("#ecfdf5", "#a7f3d0", "#059669", "PAKET A", "HEMAT 4.500")
  },
  {
    id: "PRD-020",
    code: "PKT-HEMAT-02",
    name: "Paket Sembako Komplit BUMDes B",
    description: "Isi: Beras 5 Kg + Minyak 2L + Telur 1 Krat + Mie Instan 10 Pcs.",
    category: "Paket Hemat",
    unitBase: "Paket",
    priceBase: 175000,
    unitBulk: "Grosir (5 Paket)",
    bulkQty: 5,
    priceBulk: 855000,
    minOrder: 1,
    maxOrder: 10,
    isPromo: true,
    image: createProductSvg("#d1fae5", "#6ee7b7", "#065f46", "PAKET B", "KOMPLIT")
  }
];
