export const DEFAULT_STUDIO = {
  brand: 'Creative Teak',
  whatsappNumber: '6281234567890',
  location: 'JEPARA / JAKARTA',
  instagram: '@creativeteak.id',
  adminPin: '2026',
}

export const DEFAULT_HERO = {
  image: '/images/hero-credenza.jpg',
  stamp: 'LOOKBOOK 01 — 2026',
  caption: {
    en: '00 / SORA FLUTED CREDENZA — SOLID PERHUTANI TEAK',
    id: '00 / SORA FLUTED CREDENZA — JATI SOLID PERHUTANI',
  },
  title: {
    en: 'Solid teak,\nminus the nostalgia.',
    id: 'Jati solid,\ntanpa rasa kuno.',
  },
  sub: {
    en: 'Clean silhouettes, honest joinery, built for modern living spaces.',
    id: 'Siluet bersih, sambungan presisi, dibuat buat ruang hidup masa kini.',
  },
  facts: {
    en: ['KILN-DRIED TEAK', 'NO ORNATE CARVINGS', 'CUSTOM · 3–4 WEEKS'],
    id: ['JATI SOLID OVEN', 'TANPA UKIRAN RAMAI', 'CUSTOM · 3–4 MINGGU'],
  },
}

// Keep backward-compatible alias
export const STUDIO_CONFIG = DEFAULT_STUDIO

export function buildWaLink(text, phoneNumber = DEFAULT_STUDIO.whatsappNumber) {
  const cleanPhone = String(phoneNumber || DEFAULT_STUDIO.whatsappNumber).replace(/[^\d]/g, '')
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`
}

export function getProductUrl(id) {
  if (typeof window === 'undefined') return `/product/${id}`
  return `${window.location.origin}/product/${id}`
}

export const DEFAULT_CATEGORIES = [
  {
    slug: 'bedroom',
    code: 'CAT 01',
    tone: 'chartreuse',
    cover: '/images/nightstand.jpg',
    name: { en: 'Bedroom', id: 'Kamar Tidur' },
    desc: {
      en: 'Compact bedside tables and warm teak pieces scaled for quiet urban bedrooms.',
      id: 'Meja samping tempat tidur ramping dan objek jati hangat untuk kamar modern.',
    },
  },
  {
    slug: 'bath',
    code: 'CAT 02',
    tone: 'cobalt',
    cover: '/images/cabinet-closed.jpg',
    name: { en: 'Bath', id: 'Kamar Mandi' },
    desc: {
      en: 'Moisture-sealed solid teak storage with vertical fluted doors and clean profiles.',
      id: 'Storage jati solid tahan lembap dengan pintu fluted dan proporsi hemat ruang.',
    },
  },
  {
    slug: 'living',
    code: 'CAT 03',
    tone: 'vermilion',
    cover: '/images/lounge-chair.jpg',
    name: { en: 'Living', id: 'Ruang Tamu' },
    desc: {
      en: 'Low-slung lounge seating and sculptural credenzas with exposed joinery.',
      id: 'Kursi santai proporsi rendah dan credenza dengan sambungan kayu ekspos.',
    },
  },
  {
    slug: 'dining',
    code: 'CAT 04',
    tone: 'sage',
    cover: '/images/dining-set.jpg',
    name: { en: 'Dining', id: 'Ruang Makan' },
    desc: {
      en: 'Solid Perhutani teak tables and curved chairs proportioned for modern dining rooms.',
      id: 'Meja makan jati solid Perhutani dan kursi lengkung untuk ruang makan masa kini.',
    },
  },
]

export const CATEGORIES = DEFAULT_CATEGORIES

export const FINISH_SWATCHES = [
  {
    id: 'natural',
    name: 'Natural Oil',
    hex: '#B9804A',
    note: { en: 'Warm raw honey grain, matte finish', id: 'Serat madu natural, hasil matte' },
  },
  {
    id: 'honey',
    name: 'Honey Amber',
    hex: '#9E5E31',
    note: { en: 'Rich golden teak with soft satin wax', id: 'Cokelat madu hangat dengan kilap satin tipis' },
  },
  {
    id: 'walnut',
    name: 'Deep Walnut',
    hex: '#5D3A24',
    note: { en: 'Deep roasted walnut tone, matte oil', id: 'Tone walnut gelap hangat, matte oil' },
  },
]

export const COPY = {
  en: {
    tagline: 'MODERN SOLID TEAK',
    home: 'Home',
    saved: 'Saved',
    waDirect: 'WhatsApp',
    heroCta: 'Explore Catalog',
    heroSecondary: 'Custom Size via WA',
    roomsHeading: 'BROWSE BY CATEGORY',
    roomsHint: 'DEDICATED ROOM COLLECTIONS',
    openCategory: 'Open Category',
    indexLabel: 'CURATED CATALOG',
    indexHint: 'QUICK VIEW OR OPEN FULL PRODUCT PAGE',
    piecesUnit: 'PIECES',
    pieceSingle: 'PIECE',
    craftHeading: 'MATERIAL & PROCESS',
    craftSub: 'SIMPLE, HONEST, DIRECT TO WORKSHOP',
    angleClosed: 'Closed',
    angleOpen: 'Open',
    saveBtn: 'Save',
    savedBtn: 'Saved',
    quickViewBtn: 'Quick View',
    fullPageBtn: 'Full Product Page',
    inquireBtn: 'Ask on WhatsApp',
    zoomBtn: 'Zoom Photo',
    backToCatalog: 'Back to Home',
    otherRooms: 'OTHER CATEGORIES',
    relatedHeading: 'MORE FROM CREATIVE TEAK',
    relatedHint: 'EXPLORE OTHER SOLID TEAK PIECES',
    selectFinish: 'Preferred Timber Finish',
    highlightsLabel: 'Key Details',
    specsHeading: 'Technical Specifications',
    videoLabel: 'Ambient Reel',
    emptyCategory: 'No published pieces in this category yet.',
    customRoomTitle: (roomName) => `Need a custom ${roomName.toLowerCase()} piece?`,
    customRoomBody:
      'Send a quick photo of your corner or wall dimensions on WhatsApp — we adjust length, depth, height, and wood tone to fit.',
    customRoomCta: 'Send Room Dimensions via WA',
    specLabels: {
      dimensions: 'Dimensions',
      material: 'Timber',
      finish: 'Default Finish',
      hardware: 'Hardware & Details',
      leadTime: 'Lead Time',
      customSizing: 'Custom Sizing',
      care: 'Care',
      price: 'Estimate',
    },
    craftBand: [
      {
        num: '01',
        title: 'Honest Timber',
        body: 'Grade-A kiln-dried solid teak sealed in matte natural oil so the wood grain stays tactile.',
        tag: 'FINISH SWATCHES',
      },
      {
        num: '02',
        title: 'Room-Fit Sizing',
        body: 'Compact apartment corner or wide wall? Every piece can be tailored to your centimetre.',
        tag: 'CUSTOM ± CM',
      },
      {
        num: '03',
        title: 'Direct via WA',
        body: 'No checkout hoops. Save your favorite pieces and send them straight to our workshop on WhatsApp.',
        tag: 'DIRECT STUDIO',
      },
    ],
    drawerTitle: 'Saved Lookbook',
    drawerEmpty: 'No pieces saved yet. Tap "Save" on any product to send a single inquiry on WhatsApp.',
    drawerSendAll: 'Send Selection to WhatsApp',
    drawerClear: 'Clear',
    footerNote: 'Modern solid teak furniture crafted in small batches. Visuals first, honest specs, direct conversation.',
    adminLink: 'Studio Admin',
    waSingleIntro: (item, finishName, url, brand = DEFAULT_STUDIO.brand) =>
      `Hi ${brand}, I'm interested in ${item.code} ${item.name} (${item.dimensions}, ${item.price})${
        finishName ? ` — preferred finish: ${finishName}` : ''
      }.${url ? `\nLink: ${url}` : ''}\n\nCould you share availability or custom sizing info?`,
    waMultiIntro: (items, brand = DEFAULT_STUDIO.brand) =>
      `Hi ${brand}, I'd like to inquire about these pieces from your lookbook:\n\n${items
        .map(
          (item, i) =>
            `${i + 1}. ${item.code} ${item.name} — ${item.dimensions} (${item.price})\n   ${getProductUrl(item.id)}`
        )
        .join('\n')}\n\nCould you share availability & custom finish options?`,
    waCustom: (brand = DEFAULT_STUDIO.brand) =>
      `Hi ${brand}, I'd like to discuss a custom solid teak furniture piece.`,
    waCategoryCustom: (roomName, brand = DEFAULT_STUDIO.brand) =>
      `Hi ${brand}, I'm looking for a custom ${roomName} piece in solid teak. Can we discuss dimensions and finishing?`,
  },
  id: {
    tagline: 'JATI SOLID MODERN',
    home: 'Beranda',
    saved: 'Pilihan',
    waDirect: 'Chat WA',
    heroCta: 'Lihat Katalog',
    heroSecondary: 'Custom Ukuran via WA',
    roomsHeading: 'KATEGORI RUANGAN',
    roomsHint: 'HALAMAN KOLEKSI PER RUANG',
    openCategory: 'Buka Kategori',
    indexLabel: 'KATALOG PILIHAN',
    indexHint: 'QUICK VIEW ATAU BUKA HALAMAN DETAIL PRODUK',
    piecesUnit: 'PRODUK',
    pieceSingle: 'PRODUK',
    craftHeading: 'MATERIAL & CARA KERJA',
    craftSub: 'SIMPEL, JUJUR, LANGSUNG KE WORKSHOP',
    angleClosed: 'Tertutup',
    angleOpen: 'Terbuka',
    saveBtn: 'Simpan',
    savedBtn: 'Tersimpan',
    quickViewBtn: 'Quick View',
    fullPageBtn: 'Halaman Produk Lengkap',
    inquireBtn: 'Tanya via WhatsApp',
    zoomBtn: 'Perbesar Foto',
    backToCatalog: 'Kembali ke Beranda',
    otherRooms: 'KATEGORI LAINNYA',
    relatedHeading: 'KOLEKSI LAINNYA',
    relatedHint: 'JELAJAHI KARYA JATI SOLID LAIN',
    selectFinish: 'Pilih Tone Finishing',
    highlightsLabel: 'Detail Utama',
    specsHeading: 'Spesifikasi Teknis',
    videoLabel: 'Video Detail',
    emptyCategory: 'Belum ada produk terpublikasi di kategori ini.',
    customRoomTitle: (roomName) => `Butuh ukuran custom untuk ${roomName.toLowerCase()}?`,
    customRoomBody:
      'Kirim foto sudut ruang atau ukuran dinding lewat WhatsApp — panjang, lebar, tinggi, dan warna kayu bisa disesuaikan.',
    customRoomCta: 'Kirim Ukuran Ruang via WA',
    specLabels: {
      dimensions: 'Dimensi',
      material: 'Material',
      finish: 'Finishing Standar',
      hardware: 'Hardware & Detail',
      leadTime: 'Estimasi Produksi',
      customSizing: 'Custom Ukuran',
      care: 'Perawatan',
      price: 'Kisaran',
    },
    craftBand: [
      {
        num: '01',
        title: 'Kayu Jati Jujur',
        body: 'Jati solid oven grade-A dengan finishing matte oil biar tekstur serat aslinya tetap terasa.',
        tag: 'OPSI FINISHING',
      },
      {
        num: '02',
        title: 'Ukuran Pas Ruang',
        body: 'Sudut apartemen sempit atau dinding lega? Dimensi bisa disesuaikan per sentimeter.',
        tag: 'CUSTOM ± CM',
      },
      {
        num: '03',
        title: 'Langsung via WA',
        body: 'Tanpa ribet keranjang belanja. Simpan item favoritmu, lalu kirim semuanya sekali klik ke WA.',
        tag: 'DIRECT STUDIO',
      },
    ],
    drawerTitle: 'Daftar Pilihanmu',
    drawerEmpty: 'Belum ada item tersimpan. Klik "Simpan" di kartu produk mana saja untuk kirim sekaligus ke WA.',
    drawerSendAll: 'Kirim Semua ke WhatsApp',
    drawerClear: 'Hapus',
    footerNote: 'Furniture jati solid modern buatan workshop lokal. Visual berbicara, spesifikasi jujur, ngobrol langsung.',
    adminLink: 'Studio Admin',
    waSingleIntro: (item, finishName, url, brand = DEFAULT_STUDIO.brand) =>
      `Halo ${brand}, saya tertarik dengan ${item.code} ${item.name} (${item.dimensions}, ${item.price})${
        finishName ? ` — pilihan finishing: ${finishName}` : ''
      }.${url ? `\nLink: ${url}` : ''}\n\nBoleh info ketersediaan atau opsi custom ukurannya?`,
    waMultiIntro: (items, brand = DEFAULT_STUDIO.brand) =>
      `Halo ${brand}, saya ingin tanya mengenai beberapa produk dari katalog:\n\n${items
        .map(
          (item, i) =>
            `${i + 1}. ${item.code} ${item.name} — ${item.dimensions} (${item.price})\n   ${getProductUrl(item.id)}`
        )
        .join('\n')}\n\nBoleh info ketersediaan & pilihan finishing-nya?`,
    waCustom: (brand = DEFAULT_STUDIO.brand) =>
      `Halo ${brand}, saya ingin diskusi untuk custom furniture kayu jati solid.`,
    waCategoryCustom: (roomName, brand = DEFAULT_STUDIO.brand) =>
      `Halo ${brand}, saya ingin tanya custom furniture jati solid untuk area ${roomName}.`,
  },
}

export const DEFAULT_PRODUCTS = [
  {
    id: 'kala-nightstand',
    code: 'NO. 01',
    name: 'Kala Slim Nightstand',
    room: 'bedroom',
    status: 'published',
    defaultFinishId: 'honey',
    badge: { en: 'PULL-OUT TRAY', id: 'LACI TARIK' },
    badgeTone: 'chartreuse',
    dimensions: '32 × 42 × 65 CM',
    price: 'Rp 2.850.000',
    material: { en: 'Solid Teak · Honey Matte', id: 'Jati Solid · Honey Matte' },
    finish: { en: 'Natural Satin Wax', id: 'Natural Satin Wax' },
    hardware: { en: 'Brushed Brass Knobs, Sliding Top Tray', id: 'Knob Kuningan, Tray Tarik Atas' },
    leadTime: { en: '2–3 Weeks', id: '2–3 Minggu' },
    customSizing: { en: 'Width 28–45 cm · Height 55–72 cm', id: 'Lebar 28–45 cm · Tinggi 55–72 cm' },
    care: { en: 'Wipe with dry soft cloth; re-wax yearly', id: 'Lap kain lembut kering; re-wax tiap tahun' },
    note: {
      en: 'Narrow footprint for modern bedsides, with a concealed pull-out tray for morning coffee, glasses, or books.',
      id: 'Proporsi ramping buat sisi ranjang modern, dengan tray tarik tersembunyi buat kopi pagi, kacamata, atau buku.',
    },
    highlights: {
      en: [
        'Concealed solid-teak pull-out serving tray under top rim',
        'Two full-depth drawers with solid brushed brass knobs',
        'Tapered solid teak legs with soft rounded upper rails',
      ],
      id: [
        'Tray tarik jati solid tersembunyi di bawah bibir meja atas',
        'Dua laci penuh dengan knob kuningan brushed solid',
        'Kaki tirus jati solid dengan pinggiran atas membulat halus',
      ],
    },
    images: [{ src: '/images/nightstand.jpg', label: 'angleClosed', customLabel: 'Front' }],
    videoUrl: '',
  },
  {
    id: 'nara-cabinet',
    code: 'NO. 02',
    name: 'Nara Scallop Cabinet',
    room: 'bath',
    status: 'published',
    defaultFinishId: 'walnut',
    badge: { en: 'FLUTED DOORS', id: 'PINTU FLUTED' },
    badgeTone: 'cobalt',
    dimensions: '64 × 24 × 168 CM',
    price: 'Rp 4.200.000',
    material: { en: 'Solid Teak · Deep Walnut', id: 'Jati Solid · Deep Walnut' },
    finish: { en: 'Moisture-Sealed Matte Oil', id: 'Matte Oil Tahan Lembap' },
    hardware: { en: 'Soft-Close Hinges, Matte Black Ring', id: 'Engsel Soft-Close, Ring Hitam Matte' },
    leadTime: { en: '3–4 Weeks', id: '3–4 Minggu' },
    customSizing: { en: 'Clearance tailored to your toilet tank height', id: 'Tinggi kolong disesuaikan tinggi tangki kloset' },
    care: { en: 'Splash-resistant; wipe standing water dry', id: 'Tahan cipratan; lap kering bila tergenang air' },
    note: {
      en: 'Vertical reeded doors with a playful scalloped bottom edge. Turns unused bathroom wall space into warm storage.',
      id: 'Pintu beralur vertikal dengan potongan scalloped di bawah. Mengubah area kosong kamar mandi jadi storage hangat.',
    },
    highlights: {
      en: [
        'Precision-milled vertical fluted doors with scalloped hem',
        'Moisture-sealed matte oil engineered for humid bathrooms',
        'Open mid-shelf + two internal compartments + side towel ring',
      ],
      id: [
        'Pintu beralur vertikal presisi dengan potongan bawah scalloped',
        'Finishing matte oil khusus area lembap kamar mandi',
        'Rak tengah terbuka + dua rak dalam + gantungan handuk samping',
      ],
    },
    images: [
      { src: '/images/cabinet-closed.jpg', label: 'angleClosed', customLabel: 'Closed' },
      { src: '/images/cabinet-open.jpg', label: 'angleOpen', customLabel: 'Open' },
    ],
    videoUrl: '',
  },
  {
    id: 'loka-lounge',
    code: 'NO. 03',
    name: 'Loka Bouclé Lounge',
    room: 'living',
    status: 'published',
    defaultFinishId: 'natural',
    badge: { en: 'SIGNATURE', id: 'UNGGULAN' },
    badgeTone: 'vermilion',
    dimensions: '72 × 78 × 74 CM',
    price: 'Rp 5.400.000',
    material: { en: 'Solid Teak · Cream Bouclé', id: 'Jati Solid · Bouclé Krem' },
    finish: { en: 'Hand-Rubbed Matte Oil', id: 'Matte Oil Gosok Tangan' },
    hardware: { en: 'Exposed Mortise & Tenon Joinery', id: 'Sambungan Purus Terbuka' },
    leadTime: { en: '3–4 Weeks', id: '3–4 Minggu' },
    customSizing: { en: 'Fabric options: Cream Bouclé, Linen, Sage Canvas', id: 'Pilihan kain: Bouclé Krem, Linen, Kanvas Sage' },
    care: { en: 'Removable zipped cushion covers for easy cleaning', id: 'Sarung bantalan beresleting mudah dilepas-cuci' },
    note: {
      en: 'Sculpted low armrests and exposed solid teak joinery balanced with soft cream bouclé.',
      id: 'Sandaran lengan melengkung dengan sambungan kayu ekspos, dipadu bantalan bouclé krem yang empuk.',
    },
    highlights: {
      en: [
        'Wide sculpted solid teak armrests with tactile grain',
        'Traditional exposed mortise-and-tenon frame, zero visible screws',
        'High-resilience foam wrapped in heavy cream bouclé',
      ],
      id: [
        'Sandaran tangan jati solid lebar dengan lekuk ergonomis',
        'Rangka sambungan purus tradisional ekspos tanpa sekrup terlihat',
        'Busa density tinggi dibalut kain bouclé krem tebal',
      ],
    },
    images: [{ src: '/images/lounge-chair.jpg', label: 'angleClosed', customLabel: 'Front' }],
    videoUrl: '',
  },
  {
    id: 'rua-dining',
    code: 'NO. 04',
    name: 'Rua Compact Dining',
    room: 'dining',
    status: 'published',
    defaultFinishId: 'honey',
    badge: { en: 'MADE TO ORDER', id: 'CUSTOM UKURAN' },
    badgeTone: 'chartreuse',
    dimensions: '150 × 85 × 75 CM',
    price: 'Rp 9.800.000',
    material: { en: 'Perhutani Teak · Amber', id: 'Jati Perhutani · Amber' },
    finish: { en: 'Food-Safe Water-Based Matte', id: 'Water-Based Matte Aman Makanan' },
    hardware: { en: 'Soft Chamfer Edge, 4 Curved Chairs', id: 'Pinggiran Chamfer, 4 Kursi Lengkung' },
    leadTime: { en: '4 Weeks', id: '4 Minggu' },
    customSizing: { en: 'Available in 4-seater (140 cm) to 8-seater (240 cm)', id: 'Tersedia 4 kursi (140 cm) hingga 8 kursi (240 cm)' },
    care: { en: 'Stain-resistant matte topcoat; use coasters for hot pans', id: 'Topcoat matte tahan noda; gunakan tatakan untuk panci panas' },
    note: {
      en: 'Sized for urban dining spaces without feeling cramped. Soft rounded corners and clean leg geometry.',
      id: 'Proporsi pas untuk ruang makan urban. Sudut membulat halus dengan kaki ramping yang tetap kokoh.',
    },
    highlights: {
      en: [
        'Solid 3 cm Perhutani teak tabletop with gentle chamfered underside',
        'Four curved-back dining chairs that tuck cleanly beneath apron',
        'Food-safe matte sealer that protects against coffee & oil spills',
      ],
      id: [
        'Daun meja jati solid Perhutani tebal 3 cm dengan pinggiran chamfer halus',
        'Empat kursi sandaran lengkung yang masuk rapi di bawah meja',
        'Lapisan matte food-safe tahan tumpahan kopi dan minyak',
      ],
    },
    images: [{ src: '/images/dining-set.jpg', label: 'angleClosed', customLabel: 'Front' }],
    videoUrl: '',
  },
]

export const PRODUCTS = DEFAULT_PRODUCTS
