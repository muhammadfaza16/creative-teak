export const DEFAULT_STUDIO = {
  brand: 'Creative Teak',
  whatsappNumber: '6281234567890',
  location: 'JEPARA / JAKARTA',
  instagram: '@creativeteak.id',
  adminPin: '2026',
}

export const DEFAULT_HERO = {
  image: '/images/hero-credenza.jpg',
  stamp: 'LOOKBOOK 01 — JEPARA WORKSHOP',
  caption: {
    en: '00 / SORA FLUTED CREDENZA — 180 × 45 × 72 CM · TPK PERHUTANI TEAK',
    id: '00 / SORA FLUTED CREDENZA — 180 × 45 × 72 CM · JATI TPK PERHUTANI',
  },
  title: {
    en: 'Solid teak,\nminus the nostalgia.',
    id: 'Jati solid,\ntanpa rasa kuno.',
  },
  sub: {
    en: 'Grade-A Perhutani heartwood, kiln-dried to 10–12% moisture content. Built in Jepara with zero veneer, MDF, or ornate carvings.',
    id: 'Jati teras Perhutani Grade-A, oven 10–12% kadar air agar stabil di ruang ber-AC. Dikerjakan di Jepara tanpa veneer, MDF, atau ukiran.',
  },
  facts: {
    en: ['PERHUTANI GRADE-A · 10–12% MC', 'ZERO VENEER OR MDF', 'DIRECT FROM JEPARA · 3–4 WKS'],
    id: ['JATI PERHUTANI · OVEN 10–12% MC', 'TANPA VENEER / MDF', 'LANGSUNG DARI JEPARA · 3–4 MGG'],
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
      en: 'Slim 32 cm bedside tables and low-profile solid teak frames sized for tight apartment clearances.',
      id: 'Meja samping ramping 32 cm dan rangka jati solid untuk celah kamar apartemen yang ringkas.',
    },
  },
  {
    slug: 'bath',
    code: 'CAT 02',
    tone: 'cobalt',
    cover: '/images/cabinet-closed.jpg',
    name: { en: 'Bath', id: 'Kamar Mandi' },
    desc: {
      en: '24 cm shallow over-toilet cabinets sealed in moisture-resistant matte oil to handle daily bathroom steam.',
      id: 'Kabinet atas kloset kedalaman 24 cm dengan lapisan matte oil tahan uap lembap kamar mandi.',
    },
  },
  {
    slug: 'living',
    code: 'CAT 03',
    tone: 'vermilion',
    cover: '/images/lounge-chair.jpg',
    name: { en: 'Living', id: 'Ruang Tamu' },
    desc: {
      en: 'Mortise-and-tenon lounge seating and fluted credenzas built from 25–30 mm solid teak planks.',
      id: 'Kursi santai sambungan purus dan credenza fluted dari papan jati solid tebal 25–30 mm.',
    },
  },
  {
    slug: 'dining',
    code: 'CAT 04',
    tone: 'sage',
    cover: '/images/dining-set.jpg',
    name: { en: 'Dining', id: 'Ruang Makan' },
    desc: {
      en: '30 mm solid Perhutani teak tables sealed in food-safe matte topcoat against coffee, oil, and heat.',
      id: 'Meja makan jati Perhutani tebal 30 mm dengan lapisan matte food-safe tahan noda kopi dan minyak.',
    },
  },
]

export const CATEGORIES = DEFAULT_CATEGORIES

export const FINISH_SWATCHES = [
  {
    id: 'black',
    name: 'Black',
    hex: '#22201E',
    grain: 'linear-gradient(90deg, #1E1C1A 0%, #2A2825 45%, #1D1B19 72%, #282623 100%)',
    note: {
      en: 'Matte charcoal-black stain with subtle open-pore teak texture still visible',
      id: 'Stain hitam matte dengan pori serat kayu jati halus tetap terasa',
    },
  },
  {
    id: 'clear-coat',
    name: 'Clear Coat',
    hex: '#C6A376',
    grain: 'linear-gradient(90deg, #D9BE96 0%, #B88B58 38%, #C9A678 68%, #9B6E40 100%)',
    note: {
      en: 'Unstained raw teak sealed in matte clear coat — shows natural pale-to-honey grain variation',
      id: 'Jati polos tanpa pewarna dilapisi clear matte — menampilkan variasi serat alami terang hingga madu',
    },
  },
  {
    id: 'salak',
    name: 'Salak',
    hex: '#8C4327',
    grain: 'linear-gradient(90deg, #984B2D 0%, #7C371E 48%, #924628 76%, #74321A 100%)',
    note: {
      en: 'Warm reddish-brown salak stain — rich Indonesian teak character with matte seal',
      id: 'Tone cokelat kemerahan salak yang hangat dan kaya karakter jati Indonesia',
    },
  },
  {
    id: 'walnut-b',
    name: 'Walnut B',
    hex: '#C48B4E',
    grain: 'linear-gradient(90deg, #CFA066 0%, #B87D40 46%, #C89356 74%, #A96F36 100%)',
    note: {
      en: 'Bright golden-honey warm teak — fresh, airy, and pairs effortlessly with cream bouclé or linen',
      id: 'Tone madu keemasan yang cerah dan hangat — serasi dengan bouclé krem atau linen',
    },
  },
  {
    id: 'natural',
    name: 'Natural',
    hex: '#B06735',
    grain: 'linear-gradient(90deg, #BA703B 0%, #9E5929 44%, #B46B38 72%, #925023 100%)',
    note: {
      en: 'Classic warm amber-caramel teak finish — balanced richness without feeling dark',
      id: 'Warna jati natural amber-karamel yang hangat dan seimbang tanpa terasa gelap',
    },
  },
  {
    id: 'rustic-white-glaze',
    name: 'Rustic White Glaze',
    hex: '#6B4F3D',
    grain:
      'repeating-linear-gradient(90deg, #624635 0px, #624635 3px, #856B5B 4px, #5A3F2F 6px, #A5978B 7px, #654938 9px)',
    note: {
      en: 'Deep smoked brown teak with fine whitewashed open-pore glaze for tactile rustic depth',
      id: 'Cokelat tua dengan aksen glaze putih tipis di pori serat untuk tekstur rustik modern',
    },
  },
  {
    id: 'dark-brown',
    name: 'Dark Brown',
    hex: '#4B2C20',
    grain: 'linear-gradient(90deg, #543224 0%, #3E2218 48%, #4F2E21 76%, #3A1F16 100%)',
    note: {
      en: 'Deep roasted espresso-chocolate teak — bold, architectural, and grounded in matte oil',
      id: 'Cokelat espresso gelap panggang yang tegas, arsitektural, dan hangat dalam finishing matte',
    },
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
    indexHint: 'CLICK CARD FOR FULL SPECS · QUICK VIEW FOR PREVIEW',
    piecesUnit: 'PIECES',
    pieceSingle: 'PIECE',
    craftHeading: 'TIMBER & WORKSHOP STANDARDS',
    craftSub: '100% SOLID HEARTWOOD · ZERO MIDDLEMAN',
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
    highlightsLabel: 'Construction & Fit',
    specsHeading: 'Technical Specifications',
    videoLabel: 'Ambient Reel',
    emptyCategory: 'No published pieces in this category yet.',
    customRoomTitle: (roomName) => `Need exact sizing for your ${roomName.toLowerCase()}?`,
    customRoomBody:
      'Send a quick photo and wall measurement on WhatsApp. We adjust width, depth, clearance height, and wood tone directly at our Jepara workshop.',
    customRoomCta: 'Send Dimensions via WA',
    specLabels: {
      dimensions: 'Dimensions',
      material: 'Timber Grade',
      finish: 'Coat & Sealer',
      hardware: 'Joinery & Hardware',
      leadTime: 'Production Time',
      customSizing: 'Custom Range',
      care: 'Maintenance',
      price: 'Estimate',
    },
    craftBand: [
      {
        num: '01',
        title: '10–12% Kiln-Dried Teak',
        body: 'Grade-A Perhutani heartwood dried to 10–12% MC so boards stay flat in AC apartments and humid rooms. Finished in open-pore matte oil—no thick glossy lacquer.',
        tag: 'TIMBER SPEC',
      },
      {
        num: '02',
        title: 'Exact Room Clearance',
        body: 'Tight 35 cm bedside gap or specific toilet tank height? Send your wall measurements—every piece is milled to fit your room per centimetre.',
        tag: 'CUSTOM ± CM',
      },
      {
        num: '03',
        title: 'Direct Jepara Workshop',
        body: 'No retail markup or rigid cart checkout. Shortlist pieces here, confirm timber tone, and arrange Jabodetabek or nationwide trucking directly on WhatsApp.',
        tag: 'WORKSHOP DIRECT',
      },
    ],
    drawerTitle: 'Saved Lookbook',
    drawerEmpty: 'No pieces saved yet. Tap "Save" on any product to send a combined inquiry on WhatsApp.',
    drawerSendAll: 'Send Selection to WhatsApp',
    drawerClear: 'Clear',
    footerNote:
      'Grade-A Perhutani solid teak, kiln-dried to 10–12% MC and built to order in Jepara. Direct workshop shipping to Jabodetabek and across Indonesia.',
    adminLink: 'Studio Admin',
    waSingleIntro: (item, finishName, url, brand = DEFAULT_STUDIO.brand) =>
      `Hi ${brand}, I'm interested in ${item.code} ${item.name} (${item.dimensions}, ${item.price})${
        finishName ? ` — preferred finish: ${finishName}` : ''
      }.${url ? `\nLink: ${url}` : ''}\n\nCould you share current lead time or custom sizing options?`,
    waMultiIntro: (items, brand = DEFAULT_STUDIO.brand) =>
      `Hi ${brand}, I'd like to inquire about these pieces from your catalog:\n\n${items
        .map(
          (item, i) =>
            `${i + 1}. ${item.code} ${item.name} — ${item.dimensions} (${item.price})\n   ${getProductUrl(item.id)}`
        )
        .join('\n')}\n\nCould you share production lead time, custom sizing, and delivery estimate?`,
    waCustom: (brand = DEFAULT_STUDIO.brand) =>
      `Hi ${brand}, I'd like to discuss a custom solid teak piece (dimensions & timber finish).`,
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
    roomsHint: 'KOLEKSI PER AREA RUANG',
    openCategory: 'Buka Kategori',
    indexLabel: 'KATALOG PILIHAN',
    indexHint: 'KLIK KARTU UNTUK DETAIL · QUICK VIEW UNTUK RINGKASAN',
    piecesUnit: 'PRODUK',
    pieceSingle: 'PRODUK',
    craftHeading: 'STANDAR KAYU & WORKSHOP',
    craftSub: '100% JATI TERAS · LANGSUNG DARI PENGRAJIN',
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
    highlightsLabel: 'Konstruksi & Proporsi',
    specsHeading: 'Spesifikasi Teknis',
    videoLabel: 'Video Detail',
    emptyCategory: 'Belum ada produk terpublikasi di kategori ini.',
    customRoomTitle: (roomName) => `Butuh ukuran presisi untuk ${roomName.toLowerCase()}?`,
    customRoomBody:
      'Kirim foto sudut ruang dan ukuran dinding via WhatsApp. Panjang, lebar, tinggi kolong, dan tone kayu bisa disesuaikan langsung di workshop Jepara.',
    customRoomCta: 'Kirim Ukuran via WA',
    specLabels: {
      dimensions: 'Dimensi',
      material: 'Grade Kayu',
      finish: 'Finishing & Sealer',
      hardware: 'Sambungan & Hardware',
      leadTime: 'Waktu Produksi',
      customSizing: 'Rentang Custom',
      care: 'Perawatan',
      price: 'Kisaran',
    },
    craftBand: [
      {
        num: '01',
        title: 'Jati Oven 10–12% MC',
        body: 'Kayu teras Perhutani Grade-A yang dioven hingga kadar air 10–12% agar papan tidak melengkung di ruang ber-AC. Dilapisi matte oil pori terbuka—tanpa pernis kilap tebal.',
        tag: 'SPEK KAYU',
      },
      {
        num: '02',
        title: 'Presisi Celah Ruang',
        body: 'Celah samping kasur cuma 35 cm atau tinggi tangki kloset khusus? Kirim ukuran dindingmu—setiap unit dipotong menyesuaikan ruang per sentimeter.',
        tag: 'CUSTOM ± CM',
      },
      {
        num: '03',
        title: 'Langsung Workshop Jepara',
        body: 'Tanpa markup showroom atau keranjang belanja kaku. Simpan item incaran di sini, lalu konfirmasi tone kayu & ekspedisi Jabodetabek/luar kota langsung via WhatsApp.',
        tag: 'WORKSHOP DIRECT',
      },
    ],
    drawerTitle: 'Daftar Pilihanmu',
    drawerEmpty: 'Belum ada item tersimpan. Klik "Simpan" di kartu produk mana saja untuk kirim sekaligus ke WA.',
    drawerSendAll: 'Kirim Semua ke WhatsApp',
    drawerClear: 'Hapus',
    footerNote:
      'Jati solid Perhutani Grade-A oven 10–12% MC, diproduksi sesuai pesanan di Jepara. Pengiriman langsung ke Jabodetabek dan seluruh Indonesia.',
    adminLink: 'Studio Admin',
    waSingleIntro: (item, finishName, url, brand = DEFAULT_STUDIO.brand) =>
      `Halo ${brand}, saya tertarik dengan ${item.code} ${item.name} (${item.dimensions}, ${item.price})${
        finishName ? ` — pilihan finishing: ${finishName}` : ''
      }.${url ? `\nLink: ${url}` : ''}\n\nBoleh info estimasi produksi atau opsi custom ukurannya?`,
    waMultiIntro: (items, brand = DEFAULT_STUDIO.brand) =>
      `Halo ${brand}, saya ingin tanya mengenai beberapa produk dari katalog:\n\n${items
        .map(
          (item, i) =>
            `${i + 1}. ${item.code} ${item.name} — ${item.dimensions} (${item.price})\n   ${getProductUrl(item.id)}`
        )
        .join('\n')}\n\nBoleh info estimasi produksi, custom ukuran, dan ongkirnya?`,
    waCustom: (brand = DEFAULT_STUDIO.brand) =>
      `Halo ${brand}, saya ingin diskusi untuk custom furniture kayu jati solid (dimensi & finishing).`,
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
    defaultFinishId: 'natural',
    badge: { en: 'PULL-OUT TRAY', id: 'LACI TARIK' },
    badgeTone: 'chartreuse',
    dimensions: '32 × 42 × 65 CM',
    price: 'Rp 2.850.000',
    material: {
      en: 'TPK Perhutani Solid Teak (18 mm)',
      id: 'Jati Solid TPK Perhutani (18 mm)',
    },
    finish: {
      en: 'Honey Amber Stain + Satin Wax',
      id: 'Honey Amber + Satin Wax',
    },
    hardware: {
      en: 'Solid Brushed Brass Knobs, Wooden Runner Tray',
      id: 'Knob Kuningan Solid, Rel Kayu Tray Tarik',
    },
    leadTime: { en: '2–3 Weeks', id: '2–3 Minggu' },
    customSizing: {
      en: 'Width 28–45 cm · Height 55–72 cm (matches divan height)',
      id: 'Lebar 28–45 cm · Tinggi 55–72 cm (mengikuti tinggi kasur)',
    },
    care: {
      en: 'Dust with dry microfiber cloth; re-buff with beeswax once a year',
      id: 'Lap kain microfiber kering; poles ulang beeswax setahun sekali',
    },
    note: {
      en: '32 cm narrow body built for tight apartment bed-to-wall gaps, with a recessed 18 cm pull-out tray for a morning mug, phone, or glasses without crowding the top.',
      id: 'Lebar ramping 32 cm untuk celah sempit antara ranjang dan dinding, dilengkapi tray tarik 18 cm buat kopi, HP, atau kacamata tanpa bikin atas meja penuh.',
    },
    highlights: {
      en: [
        '32 cm width fits standard 35–40 cm apartment bedside clearances cleanly',
        'Pull-out serving tray extends 18 cm on precision-milled solid wood grooves',
        '65 cm height aligns flush with modern 58–65 cm platform beds; solid brass knobs',
      ],
      id: [
        'Lebar 32 cm masuk rapi di celah samping ranjang apartemen 35–40 cm',
        'Tray tarik keluar 18 cm di jalur kayu solid presisi tanpa rel besi berisik',
        'Tinggi 65 cm sejajar kasur modern 58–65 cm; knob kuningan solid bukan sepuhan',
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
    defaultFinishId: 'dark-brown',
    badge: { en: 'FLUTED DOORS', id: 'PINTU FLUTED' },
    badgeTone: 'cobalt',
    dimensions: '64 × 24 × 168 CM',
    price: 'Rp 4.200.000',
    material: {
      en: 'Kiln-Dried Solid Teak · Deep Walnut',
      id: 'Jati Solid Oven · Deep Walnut',
    },
    finish: {
      en: '3-Coat Moisture-Sealed Matte Oil',
      id: '3 Lapis Matte Oil Tahan Lembap',
    },
    hardware: {
      en: 'Concealed Soft-Close Hinges, Matte Black Ring',
      id: 'Engsel Sendok Soft-Close, Ring Handuk Hitam Matte',
    },
    leadTime: { en: '3–4 Weeks', id: '3–4 Minggu' },
    customSizing: {
      en: 'Lower leg clearance (default 88 cm) tailored to your toilet tank & flush valve',
      id: 'Tinggi kolong (standar 88 cm) disesuaikan tangki kloset & keran air',
    },
    care: {
      en: 'Handles daily shower humidity; wipe direct water splashes dry',
      id: 'Tahan uap lembap kamar mandi; lap kering bila terkena cipratan air langsung',
    },
    note: {
      en: '24 cm shallow depth keeps compact bathrooms unobstructed while straddling standard toilets. CNC-milled vertical fluted doors with a scalloped lower edge hide toiletries cleanly.',
      id: 'Kedalaman ramping 24 cm menjaga ruang kamar mandi tetap lega di atas kloset standar. Pintu fluted vertikal dengan potongan scalloped menyembunyikan stok perlengkapan mandi.',
    },
    highlights: {
      en: [
        '64 cm inner span & 88 cm clearance fits standard TOTO/Kohler toilet tanks',
        '6 mm pitch vertical fluted solid teak doors with concealed soft-close hinges',
        '3-coat moisture-sealed matte oil resists steam swelling; includes side towel ring',
      ],
      id: [
        'Bentang 64 cm & kolong 88 cm pas untuk tangki kloset standar TOTO/Kohler',
        'Pintu jati solid fluted vertikal pitch 6 mm dengan engsel soft-close tersembunyi',
        '3 lapis matte oil tahan uap lembap kamar mandi; termasuk gantungan handuk samping',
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
    defaultFinishId: 'walnut-b',
    badge: { en: 'SIGNATURE', id: 'UNGGULAN' },
    badgeTone: 'vermilion',
    dimensions: '72 × 78 × 74 CM',
    price: 'Rp 5.400.000',
    material: {
      en: 'Solid Teak Frame (40 mm) · 550 gsm Bouclé',
      id: 'Rangka Jati Solid (40 mm) · Bouclé 550 gsm',
    },
    finish: {
      en: 'Open-Pore Natural Plant Oil',
      id: 'Natural Plant Oil Pori Terbuka',
    },
    hardware: {
      en: 'Exposed Mortise-and-Tenon, YKK Zipped Covers',
      id: 'Sambungan Purus Ekspos, Resleting YKK Lepas-Pasang',
    },
    leadTime: { en: '3–4 Weeks', id: '3–4 Minggu' },
    customSizing: {
      en: 'Upholstery choices: Cream Bouclé, Oat Linen, or Sage Heavy Canvas',
      id: 'Pilihan kain: Bouclé Krem, Linen Oat, atau Kanvas Tebal Sage',
    },
    care: {
      en: 'Unzip cushion covers for dry-clean; oil teak frame every 12–18 months',
      id: 'Sarung bantalan bisa dilepas untuk dry-clean; oles oil kayu tiap 12–18 bulan',
    },
    note: {
      en: 'Low 41 cm seat height and a 102° backrest recline built for long reading sessions. Joined with traditional mortise-and-tenon carpentry—zero exposed screws.',
      id: 'Tinggi dudukan 41 cm dengan kemiringan sandaran 102° yang nyaman untuk duduk lama. Dirakit dengan sambungan purus tradisional tanpa sekrup terlihat.',
    },
    highlights: {
      en: [
        '40 mm thick sculpted solid teak arms joined with wedged mortise-and-tenon',
        'High-resilience 32-density foam wrapped in dacron + 550 gsm cream bouclé',
        '41 cm seat height & 102° recline; removable YKK-zipped cushion covers',
      ],
      id: [
        'Sandaran lengan jati solid tebal 40 mm dengan sambungan purus tradisional',
        'Busa HR density 32 lapis dacron + kain bouclé krem tebal 550 gsm',
        'Tinggi duduk 41 cm & recline 102°; sarung bantalan beresleting YKK mudah dilepas',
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
    defaultFinishId: 'natural',
    badge: { en: 'MADE TO ORDER', id: 'CUSTOM UKURAN' },
    badgeTone: 'chartreuse',
    dimensions: '150 × 85 × 75 CM',
    price: 'Rp 9.800.000',
    material: {
      en: 'TPK Perhutani Teak · 30 mm Full-Stave Top',
      id: 'Jati TPK Perhutani · Daun Meja Solid 30 mm',
    },
    finish: {
      en: 'Food-Safe Water-Based Matte Polyurethane',
      id: 'Water-Based Matte PU Food-Safe',
    },
    hardware: {
      en: '45° Chamfered Under-Edge, 4 Steam-Bent Chairs',
      id: 'Pinggiran Chamfer 45°, 4 Kursi Sandaran Lengkung',
    },
    leadTime: { en: '4 Weeks', id: '4 Minggu' },
    customSizing: {
      en: '4-seater (140–160 cm), 6-seater (180–200 cm), or 8-seater (220–240 cm)',
      id: '4 kursi (140–160 cm), 6 kursi (180–200 cm), atau 8 kursi (220–240 cm)',
    },
    care: {
      en: 'Wipe spills with damp cloth; use trivets for cookware directly off the stove',
      id: 'Lap tumpahan dengan kain lembap; gunakan tatakan untuk panci panas langsung dari kompor',
    },
    note: {
      en: '150 × 85 cm seats four comfortably—and six in a pinch—without choking urban dining walkways. A 30 mm solid teak top with a 45° chamfered underside keeps the profile light.',
      id: 'Ukuran 150 × 85 cm nyaman buat 4 orang (hingga 6 orang saat kumpul) tanpa memakan jalur jalan ruang makan. Daun meja jati solid 30 mm dengan chamfer 45° terlihat tipis namun kokoh.',
    },
    highlights: {
      en: [
        '30 mm solid Perhutani teak tabletop with 45° chamfered underside edge',
        'All 4 curved-back chairs tuck fully beneath the 65 cm apron clearance',
        'Non-yellowing food-safe matte sealer resists coffee rings, sambal, and cooking oil',
      ],
      id: [
        'Daun meja jati Perhutani tebal 30 mm dengan potongan chamfer 45° di bagian bawah',
        'Keempat kursi sandaran lengkung masuk penuh di bawah kolong meja 65 cm',
        'Lapisan matte food-safe anti-menguning tahan noda kopi, sambal, dan minyak',
      ],
    },
    images: [{ src: '/images/dining-set.jpg', label: 'angleClosed', customLabel: 'Front' }],
    videoUrl: '',
  },
]

export const PRODUCTS = DEFAULT_PRODUCTS
