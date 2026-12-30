export const DEFAULT_STUDIO = {
  brand: 'rindurumah',
  whatsappNumber: '6281234567890',
  location: 'JEPARA / JAKARTA',
  instagram: '@rindurumah.id',
  adminPin: '2026',
}

export const DEFAULT_HERO = {
  image: '/images/hero-credenza.jpg',
  stamp: {
    en: 'Jepara teak, without the heavy carving',
    id: 'Jati Jepara, tanpa ukiran berat',
  },
  caption: {
    en: 'Sora Fluted Credenza · 180 × 45 × 72 cm · Solid Teak',
    id: 'Sora Fluted Credenza · 180 × 45 × 72 cm · Jati Solid',
  },
  title: {
    en: 'Made so you\nmiss home.',
    id: 'Dibuat supaya kamu\nkangen pulang.',
  },
  sub: {
    en: 'The table for your morning coffee. The chair you always pick. We build what you will miss, in solid Jepara teak with clean lines for modern homes.',
    id: 'Meja tempat kopi pagimu. Kursi yang selalu kamu pilih. Kami membuat yang akan kamu rindukan, dari jati solid Jepara dengan garis bersih untuk rumah modern.',
  },
  facts: {
    en: ['100% solid teak', 'Raw-wood photo check', '1-year warranty'],
    id: ['100% jati solid', 'Cek foto mentahan', 'Garansi 1 tahun'],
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
    code: '01',
    tone: 'chartreuse',
    cover: '/images/nightstand.jpg',
    name: { en: 'Bedroom', id: 'Kamar Tidur' },
    desc: {
      en: 'Silent, rock-solid bed frames, breathable krepyak wardrobes, and slim nightstands for calm mornings and restful nights.',
      id: 'Dipan kokoh tanpa bunyi, lemari krepyak yang menjaga baju tetap segar, dan nakas ramping untuk kamar yang tenang.',
    },
  },
  {
    slug: 'bath',
    code: '02',
    tone: 'cobalt',
    cover: '/images/cabinet-closed.jpg',
    name: { en: 'Bath', id: 'Kamar Mandi' },
    desc: {
      en: 'Naturally oily solid teak sealed against daily steam, warm bathroom storage that won’t swell like particleboard.',
      id: 'Jati solid berminyak alami yang tahan uap mandi harian, storage kamar mandi hangat yang tidak menggelembung seperti MDF.',
    },
  },
  {
    slug: 'living',
    code: '03',
    tone: 'vermilion',
    cover: '/images/lounge-chair.jpg',
    name: { en: 'Living', id: 'Ruang Tamu' },
    desc: {
      en: 'Unwinding chairs, kid-safe rounded coffee tables, compact sofas, and slim shelving built for slow evenings at home.',
      id: 'Kursi santai, meja tamu bulat ramah anak, sofa ringkas, dan rak ramping untuk sore hingga malam santai di rumah.',
    },
  },
  {
    slug: 'dining',
    code: '04',
    tone: 'sage',
    cover: '/images/dining-set.jpg',
    name: { en: 'Dining', id: 'Ruang Makan' },
    desc: {
      en: 'Where morning coffee turns into late dinners. Thick solid teak tables sealed for real everyday meals and spills.',
      id: 'Tempat kopi pagi hingga makan malam berkumpul. Meja makan jati tebal yang aman dilap setelah kopi, minyak, atau sambal.',
    },
  },
]

export const CATEGORIES = DEFAULT_CATEGORIES

export const FURNITURE_TYPES = [
  {
    slug: 'new-arrivals',
    isCurated: true,
    cover: '/images/curated/sora-modular-1.jpg',
    name: { en: 'New Arrivals', id: 'Koleksi Terbaru' },
    desc: {
      en: 'Our latest solid teak designs straight from the Jepara workshop, modular sideboards, drawer chests, shoe cabinets, and dining hutches built for everyday homes.',
      id: 'Rilisan terbaru dari workshop Jepara kami, sideboard modular, drawer chest, lemari sepatu rotan, dan kabinet makan jati solid kering oven.',
    },
    productIds: [
      'sora-modular-sideboard',
      'prana-drawer-chest',
      'kubu-stackable-shelf',
      'sela-c-side-table',
      'mora-rattan-shoe-cabinet',
      'bale-fluted-hutch',
    ],
  },
  {
    slug: 'crowd-favourites',
    isCurated: true,
    cover: '/images/curated/bale-hutch-1.jpg',
    name: { en: 'Crowd Favourites', id: 'Paling Diminati' },
    desc: {
      en: 'The most-requested solid teak pieces across apartments and family homes in Jakarta, Bandung, Surabaya, and Bali.',
      id: 'Koleksi jati solid yang paling sering dipesan untuk apartemen dan rumah keluarga di berbagai kota Indonesia.',
    },
    productIds: [
      'sora-modular-sideboard',
      'bale-fluted-hutch',
      'prana-drawer-chest',
      'danish-multi-desk',
      'safa-marwa-coffee-table',
      'mora-rattan-shoe-cabinet',
      'krepyak-wardrobe',
      'sela-c-side-table',
    ],
  },
  {
    slug: 'tables',
    cover: '/images/curated/safa-marwa-1.jpg',
    name: { en: 'Tables & Desks', id: 'Meja & Meja Kerja' },
    desc: {
      en: 'Dining tables, kid-safe rounded coffee tables, slide-under C-tables, compact WFH desks, and flip-top dressing tables in thick solid teak.',
      id: 'Meja makan, meja tamu bulat ramah anak, meja C samping sofa, meja kerja ringkas, hingga meja rias lipat dari papan jati solid tebal.',
    },
    productIds: [
      'rua-dining',
      'o-round-dining-set',
      'safa-marwa-coffee-table',
      'sela-c-side-table',
      'danish-multi-desk',
      'vani-vanity-set',
    ],
  },
  {
    slug: 'seating',
    cover: '/images/lounge-chair.jpg',
    name: { en: 'Chairs & Sofas', id: 'Kursi & Sofa' },
    desc: {
      en: 'All-wood sculpted dining chairs, bouclé lounge chairs, and space-saving armless sofas framed in solid oven-dried teak.',
      id: 'Kursi makan full kayu, kursi santai bouclé, hingga sofa tanpa lengan yang melapangkan ruang keluarga.',
    },
    productIds: ['loka-lounge', 'golden-armless-sofa', 'hiro-dining-chair'],
  },
  {
    slug: 'storage',
    cover: '/images/curated/prana-chest-1.jpg',
    name: { en: 'Cabinets & Storage', id: 'Lemari & Rak' },
    desc: {
      en: 'Modular stackable sideboards, drawer chests, open cube shelving, rattan shoe cabinets, fluted-glass dining hutches, and breathable krepyak wardrobes.',
      id: 'Sideboard modular, drawer chest, rak kubus terbuka, kabinet sepatu rotan, bufet makan kaca fluted, hingga lemari krepyak jati solid.',
    },
    productIds: [
      'sora-modular-sideboard',
      'prana-drawer-chest',
      'kubu-stackable-shelf',
      'mora-rattan-shoe-cabinet',
      'bale-fluted-hutch',
      'krepyak-wardrobe',
      'nara-cabinet',
      'samii-display-rack',
      'tama-towel-ladder',
    ],
  },
  {
    slug: 'beds',
    cover: '/images/curated/asher-bed-1.jpg',
    name: { en: 'Bed Frames', id: 'Dipan & Ranjang' },
    desc: {
      en: 'Silent, rock-solid teak bed frames engineered with heavy steel knock-down bolts for easy stair and apartment lift access.',
      id: 'Dipan jati solid yang kokoh tanpa bunyi berderit, sistem knock-down baut baja agar mudah naik tangga maupun lift.',
    },
    productIds: ['asher-bed-frame'],
  },
  {
    slug: 'nightstands',
    cover: '/images/nightstand.jpg',
    name: { en: 'Nightstands', id: 'Nakas Samping Kasur' },
    desc: {
      en: 'Slim solid-teak bedside tables with quiet wooden pull-out trays tailored for compact Indonesian bedrooms.',
      id: 'Nakas jati solid ramping dengan tray tarik kayu halus yang pas untuk celah sempit samping tempat tidur.',
    },
    productIds: ['kala-nightstand'],
  },
]

export function getPrimaryTypeSlug(product) {
  if (!product) return 'tables'
  if (product.type) return product.type
  const match = FURNITURE_TYPES.find(
    (ft) => !ft.isCurated && ft.productIds.includes(product.id)
  )
  if (match) return match.slug
  const lower = String(product.name || '').toLowerCase()
  if (lower.includes('bed')) return 'beds'
  if (lower.includes('nightstand')) return 'nightstands'
  if (lower.includes('chair') || lower.includes('sofa') || lower.includes('lounge')) return 'seating'
  if (
    lower.includes('wardrobe') ||
    lower.includes('cabinet') ||
    lower.includes('rack') ||
    lower.includes('ladder') ||
    lower.includes('credenza')
  ) {
    return 'storage'
  }
  return 'tables'
}

export function getProductsByType(products, typeSlug) {
  const ft = FURNITURE_TYPES.find((t) => t.slug === typeSlug)
  if (!ft) return products
  if (ft.isCurated) {
    const idSet = new Set(ft.productIds)
    const picked = products.filter((p) => idSet.has(p.id))
    return picked.length > 0 ? picked : products.slice(0, 6)
  }
  return products.filter(
    (p) => ft.productIds.includes(p.id) || getPrimaryTypeSlug(p) === typeSlug
  )
}

export const FINISH_SWATCHES = [
  {
    id: 'black',
    name: 'Black',
    hex: '#22201E',
    grain: 'linear-gradient(90deg, #1E1C1A 0%, #2A2825 45%, #1D1B19 72%, #282623 100%)',
    note: {
      en: 'Matte black stain that lets the natural teak grain show through instead of looking like flat paint',
      id: 'Hitam doff yang tetap memperlihatkan serat asli jati saat disentuh, tidak terlihat seperti cat plastik rata',
    },
  },
  {
    id: 'clear-coat',
    name: 'Clear Coat',
    hex: '#C6A376',
    grain: 'linear-gradient(90deg, #D9BE96 0%, #B88B58 38%, #C9A678 68%, #9B6E40 100%)',
    note: {
      en: 'No stain at all, just raw teak sealed matte clear. Gently warms into honey gold over the first year',
      id: 'Tanpa pewarna sama sekali, warna jati asli dilapis clear doff tipis. Perlahan makin hangat keemasan seiring waktu',
    },
  },
  {
    id: 'salak',
    name: 'Salak',
    hex: '#8C4327',
    grain: 'linear-gradient(90deg, #984B2D 0%, #7C371E 48%, #924628 76%, #74321A 100%)',
    note: {
      en: 'Warm reddish-brown Indonesian teak tone, kept smooth and matte so it feels grounded, never dated',
      id: 'Cokelat salak kemerahan khas jati Indonesia, dibuat doff halus supaya terasa hangat dan tidak kuno',
    },
  },
  {
    id: 'walnut-b',
    name: 'Walnut B',
    hex: '#C48B4E',
    grain: 'linear-gradient(90deg, #CFA066 0%, #B87D40 46%, #C89356 74%, #A96F36 100%)',
    note: {
      en: 'Light honey-gold tone that brightens compact rooms and pairs effortlessly with cream bouclé or linen',
      id: 'Cokelat madu terang yang bikin ruangan ringkas terasa lebih lega dan mudah masuk ke kain krem atau linen',
    },
  },
  {
    id: 'natural',
    name: 'Natural',
    hex: '#B06735',
    grain: 'linear-gradient(90deg, #BA703B 0%, #9E5929 44%, #B46B38 72%, #925023 100%)',
    note: {
      en: 'Our most-loved everyday warm amber finish, balanced, calm, and easy to match across rooms',
      id: 'Warna favorit harian, cokelat amber hangat yang seimbang dan gampang dipadukan di semua ruangan',
    },
  },
  {
    id: 'rustic-white-glaze',
    name: 'Rustic White Glaze',
    hex: '#6B4F3D',
    grain:
      'repeating-linear-gradient(90deg, #624635 0px, #624635 3px, #856B5B 4px, #5A3F2F 6px, #A5978B 7px, #654938 9px)',
    note: {
      en: 'Deep brown teak with a soft white glaze nestled in the grain for relaxed, lived-in texture',
      id: 'Cokelat tua dengan sapuan putih halus di pori serat untuk karakter kayu yang lebih santai dan bertekstur',
    },
  },
  {
    id: 'dark-brown',
    name: 'Dark Brown',
    hex: '#4B2C20',
    grain: 'linear-gradient(90deg, #543224 0%, #3E2218 48%, #4F2E21 76%, #3A1F16 100%)',
    note: {
      en: 'Deep roasted coffee brown in velvety matte, anchors bright white or plastered walls effortlessly',
      id: 'Cokelat kopi gelap dalam finishing doff halus, tampil tegas dan tenang di depan dinding putih atau plester',
    },
  },
]

export const COPY = {
  en: {
    tagline: 'SOLID TEAK · JEPARA',
    home: 'Home',
    saved: 'Saved',
    waDirect: 'WhatsApp',
    heroCta: 'Explore collection',
    heroSecondary: 'Our story',
    roomsHeading: 'Start with one corner of home',
    roomsHint: '',
    openCategory: 'View room',
    indexLabel: 'Pieces worth coming home to',
    indexHint: '',
    piecesUnit: 'pieces',
    pieceSingle: 'piece',
    craftHeading: 'Why solid teak',
    craftSub: '',
    angleClosed: 'Closed',
    angleOpen: 'Open',
    saveBtn: 'Save',
    savedBtn: 'Saved',
    quickViewBtn: 'Quick View',
    fullPageBtn: 'View piece',
    inquireBtn: 'Ask on WhatsApp',
    zoomBtn: 'Zoom',
    backToCatalog: 'Catalog',
    otherRooms: 'Other rooms',
    relatedHeading: 'You may also like',
    relatedHint: '',
    selectFinish: 'Wood finish',
    highlightsLabel: 'Why we love it',
    specsHeading: 'Details & sizing',
    videoLabel: 'Video',
    emptyCategory: 'No pieces in this room yet.',
    customRoomTitle: (roomName) => `Need a different size for your ${roomName.toLowerCase()}?`,
    customRoomBody:
      'Send a quick photo and rough measurements on WhatsApp. We adjust width, height, clearance, or wood tone right at our Jepara bench, no-obligation quote.',
    customRoomCta: 'Request a custom quote',
    specLabels: {
      dimensions: 'Dimensions',
      material: 'Main material',
      finish: 'Finishing',
      hardware: 'Joinery & details',
      leadTime: 'Production time',
      customSizing: 'Custom options',
      care: 'Everyday care',
      price: 'Price',
    },
    craftBand: [
      {
        num: '01',
        title: 'Grows familiar with you',
        body: 'Real aged teak can be sanded, re-oiled, and cared for decades later, keeping the warmth of home instead of ending up replaced when veneer peels.',
        tag: 'LONGEVITY',
      },
      {
        num: '02',
        title: 'Healthier air to come home to',
        body: '100% solid oven-dried wood inside and out, with zero formaldehyde-heavy MDF or particleboard fumes lingering in closed AC bedrooms.',
        tag: 'CLEAN AIR',
      },
      {
        num: '03',
        title: 'Sized for your actual walls',
        body: 'Resize any piece to your room, inspect raw-wood photos straight from our Jepara bench before staining, and receive it safely in a wooden crate.',
        tag: 'JEPARA DIRECT',
      },
    ],
    pdpTrustBadges: [
      '100% solid teak · zero MDF',
      'Raw-wood photo check before stain',
      '1-year structural warranty',
      'Foam + wooden crate delivery',
    ],
    pdpTimelineTitle: 'What happens after you order',
    pdpTimelineSteps: [
      { title: 'Confirm on WA', sub: 'Size, stain & shipping quote' },
      { title: 'Raw-wood check', sub: 'Photos straight from Jepara' },
      { title: 'Matte finishing', sub: 'Hand-sanded & cured clean' },
      { title: 'Crated delivery', sub: 'Foam + wood crate to your door' },
    ],
    pdpAccordions: {
      details: 'Product details & dimensions',
      shipping: 'Production & crated delivery',
      goodToKnow: 'Good to know before ordering',
      care: 'Care & 1-year warranty',
    },
    pdpShippingNote: (leadTime) =>
      `Each piece is built to order in Jepara (${leadTime}). Before it enters finishing, we send raw-wood photos on WhatsApp so you can inspect the grain yourself. Finished pieces are wrapped in thick foam, packed in a solid wood crate, and shipped via dedicated Jepara furniture trucking across Java, Bali, and nationwide.`,
    pdpGoodToKnowIntro:
      'Solid teak is a living natural material, not printed laminate. Slight variations in grain pattern, warm colour shifts, and occasional tight knots are what make every piece genuinely one of a kind, never defects.',
    pdpPatinaLabel: 'How natural teak matures',
    pdpPatinaStages: ['Freshly sanded', '3–6 months in your home', 'Rich warm patina over years'],
    pdpCareBullets: [
      'Wipe along the wood grain with a dry or slightly damp soft cloth.',
      'Use coasters under iced drinks and trivets under hot pots straight off the stove.',
      'Avoid harsh direct afternoon sun so the colour matures evenly across the surface.',
      'Skip chemical sprays or silicone polish, a light coat of beeswax or matte teak oil every 1–2 years refreshes dry grain easily.',
    ],
    pdpWarrantyNote:
      'Backed by our 1-year structural warranty covering solid-wood joinery, major movement, and hardware under normal indoor use.',
    drawerTitle: 'Saved pieces',
    drawerEmpty:
      'Nothing saved yet. Tap the bookmark on any piece to shortlist and ask about them together on WhatsApp.',
    drawerSendAll: 'Ask about saved pieces on WA',
    drawerClear: 'Clear',
    footerNote:
      'Solid Jepara teak furniture for the home you will miss.',
    adminLink: 'Studio Admin',
    waSingleIntro: (item, finishName, url, brand = DEFAULT_STUDIO.brand) =>
      `Hi ${brand}, I'm interested in ${item.name} (${item.dimensions}, ${item.price})${
        finishName ? ` in ${finishName} finish` : ''
      }.${url ? `\nLink: ${url}` : ''}\n\nCould you share the current lead time and shipping quote?`,
    waMultiIntro: (items, brand = DEFAULT_STUDIO.brand) =>
      `Hi ${brand}, I'd like to ask about these pieces:\n\n${items
        .map(
          (item, i) =>
            `${i + 1}. ${item.name}, ${item.dimensions} (${item.price})\n   ${getProductUrl(item.id)}`
        )
        .join('\n')}\n\nCould you share lead time, custom options, and shipping cost?`,
    waCustom: (brand = DEFAULT_STUDIO.brand) =>
      `Hi ${brand}, I'd like to ask about a solid teak piece or custom sizing.`,
    waCategoryCustom: (roomName, brand = DEFAULT_STUDIO.brand) =>
      `Hi ${brand}, I'm looking for a solid teak piece for my ${roomName.toLowerCase()}. Can we chat about sizing and finish?`,
  },
  id: {
    tagline: 'JATI SOLID · JEPARA',
    home: 'Beranda',
    saved: 'Simpan',
    waDirect: 'WhatsApp',
    heroCta: 'Lihat koleksi',
    heroSecondary: 'Cerita kami',
    roomsHeading: 'Mulai dari satu sudut rumah',
    roomsHint: '',
    openCategory: 'Buka koleksi',
    indexLabel: 'Pilihan untuk rumahmu',
    indexHint: '',
    piecesUnit: 'produk',
    pieceSingle: 'produk',
    craftHeading: 'Kenapa kayu jati solid',
    craftSub: '',
    angleClosed: 'Tertutup',
    angleOpen: 'Terbuka',
    saveBtn: 'Simpan',
    savedBtn: 'Tersimpan',
    quickViewBtn: 'Lihat cepat',
    fullPageBtn: 'Lihat detail',
    inquireBtn: 'Tanya via WhatsApp',
    zoomBtn: 'Perbesar',
    backToCatalog: 'Katalog',
    otherRooms: 'Ruangan lainnya',
    relatedHeading: 'Koleksi lain yang serasi',
    relatedHint: '',
    selectFinish: 'Warna finishing',
    highlightsLabel: 'Keunggulan produk ini',
    specsHeading: 'Detail & ukuran',
    videoLabel: 'Video',
    emptyCategory: 'Belum ada produk di ruangan ini.',
    customRoomTitle: (roomName) => `Perlu ukuran khusus untuk ${roomName.toLowerCase()}?`,
    customRoomBody:
      'Kirim foto ruangan dan perkiraan ukurannya lewat WhatsApp. Panjang, tinggi, kolong, hingga warna kayu bisa kami sesuaikan langsung di Jepara, tanya harga dulu gratis.',
    customRoomCta: 'Minta estimasi custom',
    specLabels: {
      dimensions: 'Dimensi',
      material: 'Bahan utama',
      finish: 'Finishing',
      hardware: 'Sambungan & detail',
      leadTime: 'Estimasi pengerjaan',
      customSizing: 'Opsi custom',
      care: 'Perawatan harian',
      price: 'Harga',
    },
    craftBand: [
      {
        num: '01',
        title: 'Makin lama makin akrab',
        body: 'Kayu jati tua asli bisa diamplas ulang dan dirawat kembali bertahun-tahun lagi, menjaga kehangatan rumah tanpa harus ganti saat pelapis mengelupas.',
        tag: 'AWET DIPAKAI',
      },
      {
        num: '02',
        title: 'Udara rumah lebih tenang & sehat',
        body: '100% kayu solid kering oven luar-dalam, tanpa bau lem kimia dari MDF atau particleboard yang sering tertinggal di kamar ber-AC.',
        tag: 'LEBIH SEHAT',
      },
      {
        num: '03',
        title: 'Dibuat pas untuk sudut rumahmu',
        body: 'Ukuran bisa diatur mengikuti dinding rumah, lengkap dengan update foto kayu mentahan dari Jepara sebelum dicat dan pengiriman peti kayu.',
        tag: 'LANGSUNG JEPARA',
      },
    ],
    pdpTrustBadges: [
      '100% jati solid · tanpa MDF',
      'Update foto mentahan sebelum cat',
      'Garansi konstruksi 1 tahun',
      'Packing foam + peti kayu',
    ],
    pdpTimelineTitle: 'Alur pemesanan hingga sampai',
    pdpTimelineSteps: [
      { title: 'Konfirmasi di WA', sub: 'Ukuran, warna & ongkir jelas' },
      { title: 'Cek foto mentahan', sub: 'Foto kayu asli dari Jepara' },
      { title: 'Finishing doff', sub: 'Amplas halus & kering merata' },
      { title: 'Kirim peti kayu', sub: 'Truk mebel sampai depan rumah' },
    ],
    pdpAccordions: {
      details: 'Detail produk & dimensi',
      shipping: 'Pengerjaan & pengiriman peti kayu',
      goodToKnow: 'Yang perlu diketahui sebelum pesan',
      care: 'Perawatan & garansi 1 tahun',
    },
    pdpShippingNote: (leadTime) =>
      `Setiap unit dikerjakan sesuai pesanan di workshop Jepara kami (${leadTime}). Sebelum masuk tahap finishing, kami kirim foto kayu mentahannya dulu lewat WhatsApp supaya kamu bisa cek sendiri serat dan kerapiannya. Unit yang sudah selesai dibungkus foam tebal, dipeti kayu, lalu diantar truk ekspedisi mebel ke Jawa, Bali, hingga luar Jawa.`,
    pdpGoodToKnowIntro:
      'Kayu jati solid adalah bahan alami, bukan laminasi cetak yang seragam. Perbedaan alur serat, gradasi warna alami, dan sesekali mata kayu kecil yang rapat justru tanda keaslian jati solid, bukan cacat.',
    pdpPatinaLabel: 'Perubahan warna alami kayu jati',
    pdpPatinaStages: ['Baru selesai diamplas', '3–6 bulan dipakai', 'Warna hangat bertahun-tahun'],
    pdpCareBullets: [
      'Lap searah serat kayu dengan kain lembut kering atau sedikit lembap.',
      'Gunakan tatakan untuk gelas dingin dan panci panas langsung dari kompor.',
      'Hindari paparan matahari sore langsung terus-menerus agar warna kayu matang merata.',
      'Hindari cairan pembersih keras atau silikon, cukup oles tipis beeswax atau matte teak oil tiap 1–2 tahun bila permukaan mulai kering.',
    ],
    pdpWarrantyNote:
      'Dilindungi garansi konstruksi 1 tahun untuk kestabilan kayu, sambungan struktur, dan hardware pada pemakaian indoor normal.',
    drawerTitle: 'Daftar simpanan',
    drawerEmpty:
      'Belum ada produk yang disimpan. Klik ikon bookmark di produk mana saja untuk menanyakan semuanya sekaligus via WhatsApp.',
    drawerSendAll: 'Tanyakan semua via WhatsApp',
    drawerClear: 'Hapus',
    footerNote:
      'Furnitur jati solid dari Jepara untuk rumah yang akan kamu rindukan.',
    adminLink: 'Studio Admin',
    waSingleIntro: (item, finishName, url, brand = DEFAULT_STUDIO.brand) =>
      `Halo ${brand}, saya tertarik dengan ${item.name} (${item.dimensions}, ${item.price})${
        finishName ? ` warna ${finishName}` : ''
      }.${url ? `\nLink: ${url}` : ''}\n\nBoleh info estimasi pengerjaan dan ongkirnya?`,
    waMultiIntro: (items, brand = DEFAULT_STUDIO.brand) =>
      `Halo ${brand}, saya ingin menanyakan beberapa produk ini:\n\n${items
        .map(
          (item, i) =>
            `${i + 1}. ${item.name}, ${item.dimensions} (${item.price})\n   ${getProductUrl(item.id)}`
        )
        .join('\n')}\n\nBoleh info estimasi pengerjaan, opsi custom, dan ongkirnya?`,
    waCustom: (brand = DEFAULT_STUDIO.brand) =>
      `Halo ${brand}, saya ingin tanya-tanya soal furnitur jati solid atau custom ukuran.`,
    waCategoryCustom: (roomName, brand = DEFAULT_STUDIO.brand) =>
      `Halo ${brand}, saya sedang cari furnitur jati solid untuk ${roomName.toLowerCase()}. Boleh diskusi ukuran dan warnanya?`,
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
    badge: { en: 'PULL-OUT TRAY', id: 'TRAY TARIK' },
    badgeTone: 'chartreuse',
    dimensions: '32 × 42 × 65 cm',
    price: 'Rp 2.850.000',
    material: {
      en: '100% solid oven-dried Perhutani teak',
      id: '100% jati solid Perhutani kering oven',
    },
    finish: {
      en: 'Natural matte wax finish',
      id: 'Finishing doff natural halus',
    },
    hardware: {
      en: 'Solid brass knobs, smooth wood-groove pull-out tray',
      id: 'Knob kuningan asli, tray tarik rel kayu halus',
    },
    leadTime: { en: '2–3 weeks', id: '2–3 minggu' },
    customSizing: {
      en: 'Width 28–45 cm · Height matched to your bed frame & mattress',
      id: 'Lebar 28–45 cm · Tinggi bisa disamakan dengan kasurmu',
    },
    care: {
      en: 'Wipe with a dry soft cloth; light beeswax refresh once a year',
      id: 'Lap kain kering lembut; poles tipis beeswax setahun sekali',
    },
    note: {
      en: 'If your bed sits close to the wall or wardrobe, most nightstands feel too wide. Kala is just 32 cm across, with a quiet pull-out tray tucked under the top whenever you need extra space for morning coffee, glasses, or your phone.',
      id: 'Kalau samping kasurmu mepet ke dinding atau lemari, kebanyakan nakas terasa terlalu lebar. Kala cuma 32 cm, dengan tray tarik tersembunyi di bawah top meja saat butuh tempat ekstra buat kopi pagi, kacamata, atau HP.',
    },
    highlights: {
      en: [
        'Slips cleanly into tight 35–40 cm bedside gaps without blocking wardrobe doors',
        'Pull-out wooden tray slides quietly on solid wood grooves, zero noisy metal rails',
        'Real teak inside the drawers too, finished with solid brass knobs that age well',
      ],
      id: [
        'Masuk rapi di celah sempit 35–40 cm samping kasur tanpa mengganjal pintu lemari',
        'Tray tarik meluncur tenang di jalur kayu solid, tanpa rel besi yang berisik',
        'Bagian dalam laci tetap kayu jati asli, lengkap dengan knob kuningan yang awet',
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
    badge: { en: 'BATHROOM READY', id: 'TAHAN LEMBAP' },
    badgeTone: 'cobalt',
    dimensions: '64 × 24 × 168 cm',
    price: 'Rp 4.200.000',
    material: {
      en: '100% solid oven-dried teak · Deep brown',
      id: '100% jati solid oven · Cokelat tua',
    },
    finish: {
      en: '3-coat moisture-sealed matte oil',
      id: '3 lapis matte oil tahan lembap',
    },
    hardware: {
      en: 'Soft-close concealed hinges, matte side towel ring',
      id: 'Engsel soft-close, gantungan handuk samping',
    },
    leadTime: { en: '3–4 weeks', id: '3–4 minggu' },
    customSizing: {
      en: 'Lower leg clearance (default 88 cm) adjusted to clear your toilet tank & flush button',
      id: 'Tinggi kolong (standar 88 cm) bisa disesuaikan tinggi tangki kloset & keran air',
    },
    care: {
      en: 'Built for daily shower steam; simply wipe direct splashes dry',
      id: 'Aman untuk uap kamar mandi harian; cukup lap kering bila kena cipratan air',
    },
    note: {
      en: 'Most bathroom cabinets swell at the edges within a year because they’re made of MDF. Nara uses naturally oil-rich solid teak at a slim 24 cm depth, turning empty wall space above your toilet into calm storage without drilling a single tile.',
      id: 'Kebanyakan kabinet kamar mandi cepat menggelembung karena berbahan MDF. Nara memakai jati solid berminyak alami dengan kedalaman ramping 24 cm, memanfaatkan ruang kosong di atas kloset tanpa perlu bor keramik.',
    },
    highlights: {
      en: [
        'Clears standard TOTO & Kohler tanks comfortably so top flush buttons stay easy to press',
        'Fluted solid teak doors hide spare toiletries behind quiet soft-close hinges',
        'Includes an open daily shelf plus a side towel ring, zero wall drilling needed',
      ],
      id: [
        'Kolong pas di atas tangki TOTO & Kohler, tombol flush atas tetap lega ditekan',
        'Pintu jati beralur vertikal menyembunyikan stok sabun di balik engsel soft-close',
        'Ada rak terbuka untuk barang harian plus gantungan handuk samping tanpa bor dinding',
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
    badge: { en: 'SIGNATURE', id: 'FAVORIT' },
    badgeTone: 'vermilion',
    dimensions: '72 × 78 × 74 cm',
    price: 'Rp 5.400.000',
    material: {
      en: 'Solid teak frame · Cream bouclé cushions',
      id: 'Rangka jati solid · Bantalan bouclé krem',
    },
    finish: {
      en: 'Hand-rubbed natural matte oil',
      id: 'Matte oil gosok tangan pori terbuka',
    },
    hardware: {
      en: 'Traditional mortise-and-tenon joinery, zipped covers',
      id: 'Sambungan purus tradisional, sarung resleting',
    },
    leadTime: { en: '3–4 weeks', id: '3–4 minggu' },
    customSizing: {
      en: 'Choose Cream Bouclé, Natural Linen, or Sage Canvas · Any of our 7 teak finishes',
      id: 'Bebas pilih kain Bouclé Krem, Linen Natural, atau Kanvas · Pilih dari 7 warna kayu',
    },
    care: {
      en: 'Unzip cushion covers to dry-clean; wipe teak arms with a dry cloth',
      id: 'Lepas resleting sarung untuk dry-clean; lap lengan kayu dengan kain kering',
    },
    note: {
      en: 'The chair you sink into at the end of a long day. Wide hand-sanded teak armrests feel warm under your palms, while traditional wood-on-wood joinery keeps the frame rock-solid and silent for years.',
      id: 'Kursi tempat kamu melepas penat sepulang kerja. Sandaran tangan jati solid yang lebar terasa hangat dan halus di telapak tangan, sementara sambungan kayu purus menjaga rangkanya tetap kencang bertahun-tahun.',
    },
    highlights: {
      en: [
        'Low, easy recline made for reading, slow coffee, or winding down in the evening',
        'Firm, supportive foam that bounces back instead of sagging after a few months',
        'Removable zipped cushion covers make everyday cleaning straightforward',
      ],
      id: [
        'Posisi duduk santai yang enak untuk baca buku, ngopi pelan, atau istirahat sore',
        'Busa dudukan kenyal dan tidak cepat kempes meski dipakai santai setiap hari',
        'Sarung bantalan beresleting mudah dilepas saat ingin dibersihkan',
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
    badge: { en: '4–6 SEATER', id: '4–6 KURSI' },
    badgeTone: 'chartreuse',
    dimensions: '150 × 85 × 75 cm',
    price: 'Rp 9.800.000',
    material: {
      en: 'Solid Perhutani teak · 3 cm thick tabletop',
      id: 'Jati solid Perhutani · Daun meja tebal 3 cm',
    },
    finish: {
      en: 'Food-safe matte topcoat',
      id: 'Topcoat doff food-safe anti-noda',
    },
    hardware: {
      en: 'Soft rounded edges, 4 curved-back chairs included',
      id: 'Tepian halus tidak tajam, termasuk 4 kursi',
    },
    leadTime: { en: '4 weeks', id: '4 minggu' },
    customSizing: {
      en: '4-seater (140–160 cm), 6-seater (180–200 cm), or 8-seater (220–240 cm)',
      id: '4 kursi (140–160 cm), 6 kursi (180–200 cm), atau 8 kursi (220–240 cm)',
    },
    care: {
      en: 'Wipe spills with a damp cloth; use trivets for hot pots straight off the stove',
      id: 'Lap tumpahan pakai kain lembap; pakai tatakan untuk panci panas dari kompor',
    },
    note: {
      en: 'Built for everyday breakfasts, weekday laptops, and Sunday family lunches. At 150 × 85 cm it seats four easily, and fits six when friends drop by, while all four chairs tuck neatly under the table to keep walkways clear.',
      id: 'Dibuat untuk sarapan harian, kerja pakai laptop di hari kerja, hingga makan siang keluarga di akhir pekan. Ukuran 150 × 85 cm lega untuk berempat (muat berenam saat ada tamu) dan keempat kursinya masuk rapi ke bawah meja.',
    },
    highlights: {
      en: [
        'Solid 3 cm thick teak top feels substantial and can be lightly sanded & refinished decades later',
        'Food-safe matte sealer wipes clean after coffee rings, cooking oil, and sambal',
        'All four curved-back chairs slide cleanly beneath the apron when dinner is done',
      ],
      id: [
        'Daun meja jati tebal 3 cm terasa mantap dan masih bisa di-refinish ulang puluhan tahun lagi',
        'Lapisan doff food-safe gampang dilap bersih setelah kopi, minyak, maupun sambal',
        'Keempat kursi masuk penuh ke bawah meja supaya jalur jalan rumah tetap lega',
      ],
    },
    images: [{ src: '/images/dining-set.jpg', label: 'angleClosed', customLabel: 'Front' }],
    videoUrl: '',
  },
  {
    id: 'danish-multi-desk',
    code: 'NO. 05',
    name: 'Danish Ladder Multi-Desk',
    room: 'living',
    status: 'published',
    defaultFinishId: 'natural',
    badge: { en: 'BEST SELLER', id: 'TERLARIS' },
    badgeTone: 'vermilion',
    dimensions: '100 × 50 × 180 cm',
    price: 'Rp 5.175.000',
    material: {
      en: '100% solid oven-dried teak',
      id: '100% kayu jati solid kering oven',
    },
    finish: {
      en: 'Smooth matte NC Natural',
      id: 'Finishing NC Natural doff halus',
    },
    hardware: {
      en: 'Upper sliding-door cabinet, 2 full work drawers',
      id: 'Kabinet pintu geser atas, 2 laci kerja',
    },
    leadTime: { en: '6–8 weeks', id: '6–8 minggu' },
    customSizing: {
      en: 'Width 90–130 cm · Custom desk height or upper shelf spacing available',
      id: 'Lebar 90–130 cm · Tinggi meja dan tata rak atas bisa disesuaikan',
    },
    care: {
      en: 'Wipe with a dry soft cloth; use a coaster for hot mugs or cold glasses',
      id: 'Lap kain kering lembut; gunakan tatakan untuk gelas panas atau dingin',
    },
    note: {
      en: 'Working from home shouldn’t take over the whole living room. Danish packs a comfortable laptop desk, two deep drawers, and a sliding-door upper cabinet into just 100 × 50 cm of wall space, so work clutter disappears the moment you log off.',
      id: 'Kerja dari rumah tidak harus menguasai seluruh ruang keluarga. Danish menggabungkan meja laptop lega, dua laci, dan kabinet pintu geser di atasnya hanya dalam area 100 × 50 cm, begitu selesai kerja, semua dokumen langsung tersimpan rapi.',
    },
    highlights: {
      en: [
        'Only 50 cm deep, sits lightly against narrow living-room or bedroom walls',
        'Overhead sliding cabinet hides routers, notebooks, and cables out of sight',
        'Arrives fully assembled in a wooden crate, just unwrap and start using it',
      ],
      id: [
        'Kedalaman cuma 50 cm, pas di dinding ruang tamu atau kamar yang sempit',
        'Kabinet pintu geser di atas menyembunyikan router, buku catatan, dan kabel',
        'Dikirim utuh sudah terakit dalam peti kayu, tinggal buka dan langsung pakai',
      ],
    },
    images: [
      { src: '/images/curated/danish-desk-1.jpg', label: 'angleClosed', customLabel: 'Editorial' },
      { src: '/images/curated/danish-desk-2.jpg', label: 'angleOpen', customLabel: 'Detail' },
      { src: '/images/curated/danish-desk-3.jpg', customLabel: 'Angle' },
      { src: '/images/curated/danish-desk-4.jpg', customLabel: 'Studio' },
    ],
    videoUrl: '',
  },
  {
    id: 'safa-marwa-coffee-table',
    code: 'NO. 06',
    name: 'Safa Marwa 2-in-1 Coffee Table',
    room: 'living',
    status: 'published',
    defaultFinishId: 'natural',
    badge: { en: '2-IN-1 SET', id: 'SET 2-IN-1' },
    badgeTone: 'chartreuse',
    dimensions: '80 × 80 × 40 cm · 42 × 42 × 50 cm',
    price: 'Rp 6.900.000',
    material: {
      en: '100% solid oven-dried teak',
      id: '100% kayu jati solid kering oven',
    },
    finish: {
      en: 'Smooth matte NC Natural',
      id: 'Finishing NC Natural doff halus',
    },
    hardware: {
      en: 'Solid planked conical bases, raised tray rim',
      id: 'Kaki kerucut solid, bibir meja naik tipis',
    },
    leadTime: { en: '6 weeks', id: '6 minggu' },
    customSizing: {
      en: 'Order as a paired set or individually; custom diameters 60–100 cm available',
      id: 'Bisa dipesan sepaket atau satuan; custom diameter 60–100 cm tersedia',
    },
    care: {
      en: 'Wipe spills with a damp cloth; use coasters for cold drinks',
      id: 'Lap tumpahan dengan kain lembap; pakai tatakan untuk gelas dingin',
    },
    note: {
      en: 'Two round solid teak tables that adapt to however you use the living room, cluster them together for guests, or pull the taller one beside the sofa for evening tea. Every edge is rounded smooth with a subtle raised lip that’s safe around toddlers.',
      id: 'Sepasang meja bundar jati solid yang fleksibel mengikuti aktivitas ruang tamu, rapatkan saat menjamu tamu, atau tarik meja yang lebih tinggi ke samping sofa buat teh sore. Semua tepinya bulat halus dengan bibir naik tipis yang ramah anak kecil.',
    },
    highlights: {
      en: [
        'Low 80 cm center table paired with a taller 42 cm side table for easy reach',
        'No sharp corners, raised rim keeps mugs, remotes, and snacks from sliding off',
        'Weighted solid teak bases feel genuinely sturdy and won’t tip easily',
      ],
      id: [
        'Meja utama diameter 80 cm (T 40 cm) dipadu meja samping 42 cm (T 50 cm) yang praktis',
        'Tanpa sudut tajam, bibir meja naik tipis menjaga cangkir dan remote tidak jatuh',
        'Kaki kerucut jati solid terasa berat, mantap, dan tidak mudah terguling',
      ],
    },
    images: [
      { src: '/images/curated/safa-marwa-1.jpg', label: 'angleClosed', customLabel: 'Living' },
      { src: '/images/curated/safa-marwa-2.jpg', label: 'angleOpen', customLabel: 'Nested' },
      { src: '/images/curated/safa-marwa-3.jpg', customLabel: 'Grain' },
      { src: '/images/curated/safa-marwa-4.jpg', customLabel: 'Studio' },
    ],
    videoUrl: '',
  },
  {
    id: 'samii-display-rack',
    code: 'NO. 07',
    name: 'Samii Slim Display Rack',
    room: 'living',
    status: 'published',
    defaultFinishId: 'walnut-b',
    badge: { en: 'SLIM 30 CM', id: 'RAMPING 30 CM' },
    badgeTone: 'sage',
    dimensions: '30 × 60 × 180 cm',
    price: 'Rp 4.117.500',
    material: {
      en: '100% solid oven-dried teak',
      id: '100% kayu jati solid kering oven',
    },
    finish: {
      en: 'Warm matte NC Natural',
      id: 'Finishing NC Natural doff hangat',
    },
    hardware: {
      en: '3 lower drawers, wooden guard rails on side shelves',
      id: '3 laci bawah, palang kayu pengaman di rak samping',
    },
    leadTime: { en: '6–8 weeks', id: '6–8 minggu' },
    customSizing: {
      en: 'Width 30–45 cm · Height 160–200 cm · Doubles nicely as a light room divider',
      id: 'Lebar 30–45 cm · Tinggi 160–200 cm · Cakep juga dipakai sebagai sekat ruang ringan',
    },
    care: {
      en: 'Dust with a dry soft cloth; keep out of harsh afternoon sunlight',
      id: 'Lap dengan kain kering lembut; hindari sorot matahari sore langsung',
    },
    note: {
      en: 'Only 30 cm wide yet 60 cm deep, made to slip right beside a sofa or work desk without stealing floor space. Open shelves let daylight pass through as a gentle room divider, while three bottom drawers hide everyday clutter.',
      id: 'Lebar cuma 30 cm tapi kedalaman 60 cm, pas diselipkan di samping sofa atau meja kerja tanpa bikin ruangan sempit. Rak terbukanya membiarkan cahaya tetap masuk sebagai penyekat ruang, sementara tiga laci bawah menyembunyikan barang harian.',
    },
    highlights: {
      en: [
        'Accessible from both front and side, display books on one side, keepsakes on the other',
        'Wooden rails keep tall books and ceramics steady on the slim side ledges',
        'Three solid bottom drawers swallow chargers, remotes, and small household clutter',
      ],
      id: [
        'Bisa diakses dari depan dan samping, pajang buku di satu sisi dan koleksi di sisi lain',
        'Palang kayu pengaman menjaga buku tinggi dan keramik tetap aman di rak ramping',
        'Tiga laci bawah solid menampung charger, remote, dan printilan ruang tamu',
      ],
    },
    images: [
      { src: '/images/curated/samii-rack-1.jpg', label: 'angleClosed', customLabel: 'Front' },
      { src: '/images/curated/samii-rack-2.jpg', label: 'angleOpen', customLabel: 'Side' },
      { src: '/images/curated/samii-rack-3.jpg', customLabel: 'Detail' },
      { src: '/images/curated/samii-rack-4.jpg', customLabel: 'Studio' },
    ],
    videoUrl: '',
  },
  {
    id: 'golden-armless-sofa',
    code: 'NO. 08',
    name: 'Golden 3-Seater Armless Sofa',
    room: 'living',
    status: 'published',
    defaultFinishId: 'walnut-b',
    badge: { en: 'CUSTOM FABRIC', id: 'PILIH KAIN' },
    badgeTone: 'cobalt',
    dimensions: '175 × 80 × 76 cm',
    price: 'Rp 5.175.000',
    material: {
      en: 'Solid teak base & legs · High-resilience foam · Custom fabric',
      id: 'Rangka & kaki jati solid · Busa kenyal · Kain custom',
    },
    finish: {
      en: 'NC Natural teak base + brass-capped tapered legs',
      id: 'Rangka NC Natural + kaki tirus ujung kuningan',
    },
    hardware: {
      en: 'Tufted backrest, solid teak lower apron',
      id: 'Sandaran tufted kancing, rangka bawah jati solid',
    },
    leadTime: { en: '6–8 weeks', id: '6–8 minggu' },
    customSizing: {
      en: 'Length 150–210 cm · Choose from Velvet, Linen, Bouclé, or Canvas in dozens of shades',
      id: 'Panjang 150–210 cm · Bebas pilih kain Velvet, Linen, Bouclé, atau Kanvas berbagai warna',
    },
    care: {
      en: 'Vacuum fabric weekly with a soft brush; wipe solid teak rail with a dry cloth',
      id: 'Vakum kain berkala dengan sikat halus; lap rangka jati dengan kain kering',
    },
    note: {
      en: 'If bulky armrests make your living room feel boxed in, an armless sofa changes everything. You get a full 175 cm of seating for three adults inside the compact footprint of a standard two-seater.',
      id: 'Kalau sofa berlengan tebal bikin ruang tamu terasa penuh, sofa tanpa lengan langsung bikin ruangan bernapas. Kamu dapat bentang duduk penuh 175 cm untuk tiga orang dewasa dalam ukuran luar setara sofa dua dudukan.',
    },
    highlights: {
      en: [
        'Keeps sightlines open in apartments and smaller living rooms',
        'Solid teak lower rail and brass-tipped wooden legs, never wobble like thin metal frames',
        'Upholstered in your choice of colour and fabric, from pet-friendly velvet to breezy linen',
      ],
      id: [
        'Menjaga pandangan tetap lapang di apartemen maupun ruang keluarga yang ringkas',
        'Rangka bawah dan kaki jati solid berujung kuningan, jauh lebih kokoh dari rangka besi tipis',
        'Bebas pilih warna dan tekstur kain, dari velvet ramah hewan hingga linen yang adem',
      ],
    },
    images: [
      { src: '/images/curated/golden-sofa-1.jpg', label: 'angleClosed', customLabel: 'Cobalt' },
      { src: '/images/curated/golden-sofa-2.jpg', label: 'angleOpen', customLabel: 'Angle' },
      { src: '/images/curated/golden-sofa-3.jpg', customLabel: 'Blush' },
      { src: '/images/curated/golden-sofa-4.jpg', customLabel: 'Ochre' },
    ],
    videoUrl: '',
  },
  {
    id: 'krepyak-wardrobe',
    code: 'NO. 09',
    name: 'Krepyak 2-Door Wardrobe',
    room: 'bedroom',
    status: 'published',
    defaultFinishId: 'natural',
    badge: { en: 'LOUVERED TEAK', id: 'PINTU KREPYAK' },
    badgeTone: 'chartreuse',
    dimensions: '90 × 50 × 170 cm',
    price: 'Rp 5.175.000',
    material: {
      en: '100% solid oven-dried teak',
      id: '100% kayu jati solid kering oven',
    },
    finish: {
      en: 'Warm matte NC Natural',
      id: 'Finishing NC Natural doff hangat',
    },
    hardware: {
      en: 'Soft-close hinges, carved flush handles, solid teak hanging rod',
      id: 'Engsel soft-close, handle coak kayu, gantungan jati solid',
    },
    leadTime: { en: '6 weeks', id: '6 minggu' },
    customSizing: {
      en: 'Width 90–140 cm · Custom interior split (more hanging room or more folded shelves)',
      id: 'Lebar 90–140 cm · Sekat dalam bisa diatur ulang (lebih banyak gantung atau rak lipat)',
    },
    care: {
      en: 'Dust louver slats with a soft brush; wipe cabinet body with a dry cloth',
      id: 'Bersihkan kisi krepyak dengan kuas lembut; lap bodi lemari pakai kain kering',
    },
    note: {
      en: 'Anyone living in Indonesia knows how quickly closed closets turn musty during rainy season. Traditional krepyak louvered doors let air move naturally through your clothes, raised on tapered legs so sweeping underneath takes seconds.',
      id: 'Tinggal di iklim lembap Indonesia sering bikin lemari tertutup cepat bau apek saat musim hujan. Pintu kisi krepyak membiarkan udara mengalir alami ke dalam lemari, dengan kaki tinggi yang gampang disapu di kolongnya.',
    },
    highlights: {
      en: [
        'Breathable solid teak slats keep shirts and linens fresh without moisture absorbers',
        'Thoughtful layout inside: full hanging bay, 3 folded shelves, and 2 deep base drawers',
        'Soft-close hinges and flush carved pulls, nothing sticking out to snag on clothes',
      ],
      id: [
        'Kisi krepyak jati solid menjaga pakaian tetap segar tanpa harus sering ganti penyerap lembap',
        'Pembagian dalam rapi: ruang gantung baju, 3 rak lipat, plus 2 laci bawah yang luas',
        'Engsel soft-close dan handle coak rata, tidak ada gagang menonjol yang mudah tersangkut',
      ],
    },
    images: [
      { src: '/images/curated/krepyak-wardrobe-1.jpg', label: 'angleClosed', customLabel: 'Closed' },
      { src: '/images/curated/krepyak-wardrobe-2.jpg', label: 'angleOpen', customLabel: 'Open' },
      { src: '/images/curated/krepyak-wardrobe-3.jpg', customLabel: 'Detail' },
      { src: '/images/curated/krepyak-wardrobe-4.jpg', customLabel: 'Studio' },
    ],
    videoUrl: '',
  },
  {
    id: 'asher-bed-frame',
    code: 'NO. 10',
    name: 'Asher Solid Teak Bed Frame',
    room: 'bedroom',
    status: 'published',
    defaultFinishId: 'natural',
    badge: { en: '5 BED SIZES', id: '5 UKURAN' },
    badgeTone: 'vermilion',
    dimensions: '176 × 216 × 100 cm (Queen)',
    price: 'Rp 7.425.000',
    material: {
      en: '100% solid oven-dried teak · Ventilated base board included',
      id: '100% kayu jati solid oven · Termasuk papan alas kasur',
    },
    finish: {
      en: 'Smooth matte NC Natural',
      id: 'Finishing NC Natural doff halus',
    },
    hardware: {
      en: 'Heavy-duty knock-down steel bolts, splayed solid legs',
      id: 'Sistem knock-down baut baja kuat, kaki miring solid',
    },
    leadTime: { en: '6 weeks', id: '6 minggu' },
    customSizing: {
      en: 'Single (90), Single XL (120), Queen (160), King (180), or Super King (200 × 200 cm)',
      id: 'Single (90), Single XL (120), Queen (160), King (180), atau Super King (200 × 200 cm)',
    },
    care: {
      en: 'Wipe headboard & rails with a dry cloth; check corner bolts once a year',
      id: 'Lap headboard dan rangka pakai kain kering; cek kekencangan baut setahun sekali',
    },
    note: {
      en: 'A bed frame you never have to think about again, solid, quiet, and zero creaking when you turn over. Ships knock-down with heavy steel bolts so it climbs tight townhouse stairs and apartment lifts without a scratch.',
      id: 'Dipan yang benar-benar tenang dipakai tidur, kokoh, tidak goyang, dan tidak berderit saat bergeser. Dikirim knock-down dengan baut baja kuat sehingga gampang naik tangga rumah sempit atau lift apartemen.',
    },
    highlights: {
      en: [
        'Clean solid teak headboard showcases unbroken horizontal wood grain across the bed',
        'Heavy steel knock-down bolts assemble in under 20 minutes and stay dead silent',
        'Includes sturdy mattress base board across all 5 standard Indonesian bed sizes',
      ],
      id: [
        'Headboard papan jati solid lebar menampilkan serat kayu alami yang tenang dan utuh',
        'Baut baja knock-down mudah dirakit kurang dari 20 menit dan kuat tidak bunyi',
        'Sudah termasuk alas kasur kuat, tersedia lengkap 5 ukuran kasur standar Indonesia',
      ],
    },
    images: [
      { src: '/images/curated/asher-bed-1.jpg', label: 'angleClosed', customLabel: 'Bedroom' },
      { src: '/images/curated/asher-bed-2.jpg', label: 'angleOpen', customLabel: 'Angle' },
      { src: '/images/curated/asher-bed-3.jpg', customLabel: 'Corner' },
      { src: '/images/curated/asher-bed-4.jpg', customLabel: 'Studio' },
    ],
    videoUrl: '',
  },
  {
    id: 'vani-vanity-set',
    code: 'NO. 11',
    name: 'Vani Flip-Top Vanity Set',
    room: 'bedroom',
    status: 'published',
    defaultFinishId: 'walnut-b',
    badge: { en: '2-IN-1 DESK', id: 'MEJA 2-IN-1' },
    badgeTone: 'sage',
    dimensions: '100 × 40 × 75 cm (+ Stool)',
    price: 'Rp 6.900.000',
    material: {
      en: 'Solid teak · Built-in mirror · Matching upholstered stool',
      id: 'Jati solid · Cermin tanam · Termasuk stool empuk',
    },
    finish: {
      en: 'Warm matte NC Natural',
      id: 'Finishing NC Natural doff hangat',
    },
    hardware: {
      en: 'Smooth flip-top hinges, solid brass knobs, 3 side drawers',
      id: 'Engsel lipat halus, knob kuningan, 3 laci samping',
    },
    leadTime: { en: '6 weeks', id: '6 minggu' },
    customSizing: {
      en: 'Width 90–120 cm · Choose stool fabric (bouclé, linen, or velvet)',
      id: 'Lebar 90–120 cm · Bebas pilih kain stool (bouclé, linen, atau velvet)',
    },
    care: {
      en: 'Clean mirror with glass spray on a cloth; wipe skincare spills off wood promptly',
      id: 'Bersihkan cermin dengan kain lembut; segera lap tumpahan skincare di permukaan kayu',
    },
    note: {
      en: 'Dressing table at 7 AM, calm flat laptop desk by 9 AM. Flip the center lid shut and your mirror, skincare bottles, and jewelry disappear neatly underneath, complete with a matching solid teak stool.',
      id: 'Meja rias jam 7 pagi, langsung berubah jadi meja laptop rata jam 9 pagi. Tutup panel tengahnya, cermin, botol skincare, dan perhiasan langsung tersimpan rapi di dalam. Sudah termasuk stool bundar serasi.',
    },
    highlights: {
      en: [
        'Flip-top lid hides a clear vanity mirror and divided organizer tray inside',
        'Closes completely flush at 75 cm desk height so your bedroom always feels tidy',
        'Includes matching round solid teak stool upholstered in your chosen fabric',
      ],
      id: [
        'Panel tengah lipat menyimpan cermin besar dan kompartemen kosmetik rapi di dalamnya',
        'Tertutup rata di ketinggian kerja 75 cm supaya kamar tidur selalu terasa tenang',
        'Sudah termasuk stool bundar jati solid dengan bantalan empuk pilihan kain custom',
      ],
    },
    images: [
      { src: '/images/curated/vani-vanity-1.jpg', label: 'angleOpen', customLabel: 'Mirror Open' },
      { src: '/images/curated/vani-vanity-2.jpg', label: 'angleClosed', customLabel: 'Desk Mode' },
      { src: '/images/curated/vani-vanity-3.jpg', customLabel: 'Studio' },
    ],
    videoUrl: '',
  },
  {
    id: 'o-round-dining-set',
    code: 'NO. 12',
    name: 'O Round 4-Seater Dining Set',
    room: 'dining',
    status: 'published',
    defaultFinishId: 'natural',
    badge: { en: 'ROUND 100 CM', id: 'BULAT 100 CM' },
    badgeTone: 'chartreuse',
    dimensions: '100 × 100 × 75 cm (4 Chairs)',
    price: 'Rp 7.920.000',
    material: {
      en: 'Solid teak table & 4 chairs · Tie-on seat cushions',
      id: 'Meja & 4 kursi jati solid · Bantalan ikat',
    },
    finish: {
      en: 'Smooth matte NC Natural',
      id: 'Finishing NC Natural doff halus',
    },
    hardware: {
      en: 'Spindle-back solid chairs, removable washable seat pads',
      id: 'Kursi sandaran jari-jari solid, sarung bantalan lepas-pasang',
    },
    leadTime: { en: '6–8 weeks', id: '6–8 minggu' },
    customSizing: {
      en: 'Table diameter 90–120 cm · Custom cushion fabric colour & wood finish',
      id: 'Diameter meja 90–120 cm · Bebas pilih warna kain bantalan & tone kayu',
    },
    care: {
      en: 'Untie seat pads whenever you want to wash covers; wipe tabletop with a damp cloth',
      id: 'Lepas tali bantalan kapan saja saat mau dicuci; lap daun meja pakai kain lembap',
    },
    note: {
      en: 'A round dining table brings everyone closer, no sharp corners to squeeze past in a compact dining corner, and conversation flows naturally across the 100 cm solid teak top.',
      id: 'Meja makan bulat bikin suasana makan terasa lebih akrab, tidak ada sudut tajam di sudut makan yang ringkas, dan obrolan mengalir enak mengelilingi daun meja jati 100 cm.',
    },
    highlights: {
      en: [
        '100 cm round footprint opens up walking space in compact apartment dining nooks',
        'Light spindle-back chairs are easy to pull out yet genuinely sturdy for everyday meals',
        'Tie-on cushions come off in seconds to wash spills or switch colours later',
      ],
      id: [
        'Bentuk bundar 100 cm melapangkan ruang jalan di sudut ruang makan yang ringkas',
        'Kursi jari-jari terasa ringan digeser tapi tetap kokoh untuk pemakaian keluarga harian',
        'Bantalan duduk ikat mudah dilepas saat perlu dicuci atau ganti warna kain',
      ],
    },
    images: [
      { src: '/images/curated/o-dining-1.jpg', label: 'angleClosed', customLabel: 'Dining' },
      { src: '/images/curated/o-dining-2.jpg', label: 'angleOpen', customLabel: 'Warm Neutral' },
      { src: '/images/curated/o-dining-3.jpg', customLabel: 'Angle' },
    ],
    videoUrl: '',
  },
  {
    id: 'hiro-dining-chair',
    code: 'NO. 13',
    name: 'Hiro Sculpted Dining Chair',
    room: 'dining',
    status: 'published',
    defaultFinishId: 'black',
    badge: { en: 'ALL-WOOD', id: 'FULL KAYU' },
    badgeTone: 'cobalt',
    dimensions: '58 × 52 × 80 cm',
    price: 'Rp 1.800.000',
    material: {
      en: '100% solid oven-dried teak (all-wood)',
      id: '100% kayu jati solid oven (full kayu)',
    },
    finish: {
      en: 'Matte black open-pore stain (or Natural)',
      id: 'Hitam doff pori terbuka (atau Natural)',
    },
    hardware: {
      en: 'Hand-shaped curved backrest & gently dished solid seat',
      id: 'Sandaran lengkung halus & dudukan kayu berkontur',
    },
    leadTime: { en: '6–8 weeks', id: '6–8 minggu' },
    customSizing: {
      en: 'Order a single desk chair or a set of 4–8 for dining · Available in all 7 teak tones',
      id: 'Bisa pesan satuan buat meja kerja atau set makan 4–8 unit · Tersedia 7 warna kayu',
    },
    care: {
      en: 'Just wipe with a soft damp cloth, zero fabric or upholstery to worry about',
      id: 'Cukup lap kain lembut lembap, bebas perawatan kain jok sama sekali',
    },
    note: {
      en: 'Proof that an all-wood chair can be genuinely comfortable for hours. Every curve along the backrest and armrests is sanded silky smooth by hand, zero upholstery to stain, equally at home at a dining table or study desk.',
      id: 'Bukti kalau kursi full kayu tetap bisa super nyaman diduduki berjam-jam. Setiap lekukan sandaran dan lengannya diamplas halus manual, tanpa kain yang mudah kotor, cakep di meja makan maupun meja kerja.',
    },
    highlights: {
      en: [
        'One-piece sculpted back and armrest line cradles your shoulders comfortably',
        'Subtly contoured solid teak seat stays comfortable without needing a seat pad',
        'Spills wipe straight off, available in Matte Black, Natural, or any of our 7 finishes',
      ],
      id: [
        'Sandaran punggung dan lengan melengkung menyatu, enak menopang bahu dan tangan',
        'Dudukan kayu berkontur cekung tipis tetap nyaman lama meski tanpa bantalan busa',
        'Tumpahan tinggal dilap, tersedia dalam warna Hitam Doff, Natural, atau 7 warna lainnya',
      ],
    },
    images: [
      { src: '/images/curated/hiro-chair-1.jpg', label: 'angleClosed', customLabel: 'Matte Black' },
      { src: '/images/curated/hiro-chair-2.jpg', label: 'angleOpen', customLabel: 'Profile' },
      { src: '/images/curated/hiro-chair-3.jpg', customLabel: 'Detail' },
      { src: '/images/curated/hiro-chair-4.jpg', customLabel: 'Studio' },
    ],
    videoUrl: '',
  },
  {
    id: 'tama-towel-ladder',
    code: 'NO. 14',
    name: 'Tama Solid Teak Towel Ladder',
    room: 'bath',
    status: 'published',
    defaultFinishId: 'natural',
    badge: { en: 'BATH & POOL', id: 'KAMAR MANDI' },
    badgeTone: 'cobalt',
    dimensions: '45.5 × 47 × 150 cm',
    price: 'Rp 1.606.000',
    material: {
      en: '100% solid oven-dried teak',
      id: '100% kayu jati solid kering oven',
    },
    finish: {
      en: 'Water-resistant matte oil / NC Natural',
      id: 'Matte oil / NC Natural tahan lembap',
    },
    hardware: {
      en: 'Freestanding A-frame, 4 smooth rounded rails + bottom shelf',
      id: 'Berdiri mandiri, 4 palang bulat halus + rak bawah',
    },
    leadTime: { en: '4–6 weeks', id: '4–6 minggu' },
    customSizing: {
      en: 'Width 40–65 cm · Height 140–175 cm · Optional outdoor teak oil for poolside',
      id: 'Lebar 40–65 cm · Tinggi 140–175 cm · Opsi teak oil khusus area kolam outdoor',
    },
    care: {
      en: 'Wipe pooled water dry; light teak oil refresh once a year if used outdoors',
      id: 'Lap kering jika kena genangan air; oles ulang teak oil setahun sekali bila ditaruh outdoor',
    },
    note: {
      en: 'No leaning, no slipping, and zero drilling into bathroom tiles. Tama stands solidly on its own A-frame with four smooth teak rails for bath towels and a bottom shelf that keeps spare towels, baskets, or soaps off wet floors.',
      id: 'Tidak perlu disandarkan, tidak melorot, dan tanpa bor dinding keramik. Tama berdiri kokoh sendiri dengan empat palang jati halus untuk handuk serta rak bawah supaya handuk cadangan atau sabun tetap kering di atas lantai.',
    },
    highlights: {
      en: [
        'Freestanding A-frame moves easily between bathroom, bedroom corner, or poolside',
        'Four smooth rounded teak rungs dry thick bath towels without snagging loops',
        'Built-in bottom deck keeps rolled towels, soaps, or slippers neatly organized',
      ],
      id: [
        'Rangka A-frame berdiri mandiri, gampang dipindah antara kamar mandi, kamar, atau tepi kolam',
        'Empat palang kayu bulat halus mengeringkan handuk tebal tanpa bikin serat tersangkut',
        'Rak bawah terintegrasi menjaga handuk gulung, botol sabun, atau sandal tetap rapi',
      ],
    },
    images: [
      { src: '/images/curated/tama-ladder-1.jpg', label: 'angleClosed', customLabel: 'Standing' },
      { src: '/images/curated/tama-ladder-2.jpg', label: 'angleOpen', customLabel: 'Deck Detail' },
      { src: '/images/curated/tama-ladder-3.jpg', customLabel: 'Angle' },
    ],
    videoUrl: '',
  },
  {
    id: 'sora-modular-sideboard',
    code: 'NO. 15',
    name: 'Sora Stackable Modular Sideboard',
    room: 'living',
    status: 'published',
    defaultFinishId: 'natural',
    badge: { en: 'MODULAR', id: 'MODULAR' },
    badgeTone: 'vermilion',
    dimensions: '80 × 40 × 42 cm (per module)',
    price: 'Rp 4.450.000',
    material: {
      en: '100% solid oven-dried Perhutani teak · Fluted tempered glass',
      id: '100% jati solid Perhutani kering oven · Kaca fluted tempered',
    },
    finish: {
      en: 'Smooth matte NC Natural open-pore',
      id: 'Finishing NC Natural doff pori terbuka',
    },
    hardware: {
      en: 'Sculpted vertical wood pulls, handleless beveled drawers, wooden sliding tracks',
      id: 'Handle kayu vertikal pahat, laci bevel tanpa gagang, rel geser kayu halus',
    },
    leadTime: { en: '4–6 weeks', id: '4–6 minggu' },
    customSizing: {
      en: 'Mix & stack modules: Fluted glass sliding door, 2-door cabinet, 4-compartment open shelf, or 2-drawer cube',
      id: 'Bebas padukan modul: Pintu geser kaca fluted, kabinet 2 pintu, rak 4 kompartemen, atau modul 2 laci',
    },
    care: {
      en: 'Wipe wood with a soft dry cloth; clean fluted glass with mild glass spray on cloth',
      id: 'Lap kayu dengan kain lembut kering; bersihkan kaca fluted memakai kain lembut',
    },
    note: {
      en: 'Storage that grows alongside your home. Each 80 × 40 cm solid teak cube stacks securely vertically or aligns side by side, start with a low TV console today and add fluted-glass modules later as your coffee bar or vinyl shelf expands.',
      id: 'Penyimpanan yang ikut tumbuh bersama rumahmu. Setiap modul jati solid 80 × 40 cm bisa ditumpuk ke atas atau disusun memanjang, mulai dari meja TV hari ini, lalu tambah modul kaca fluted kapan saja untuk coffee bar atau rak koleksi.',
    },
    highlights: {
      en: [
        'Stackable solid teak cubes arrange horizontally as a TV console or vertically as a tall sideboard',
        'Sliding fluted tempered glass doors need zero swing clearance in tight walkways',
        'Traditional wood joinery and smooth recessed drawer fronts built to last decades',
      ],
      id: [
        'Modul jati solid dapat ditumpuk vertikal sebagai sideboard tinggi atau memanjang sebagai meja TV',
        'Pintu geser kaca fluted tidak makan ruang buka di lorong atau ruang tamu ringkas',
        'Sambungan kayu presisi dengan laci bevel tanpa gagang yang bersih dan tahan puluhan tahun',
      ],
    },
    images: [
      { src: '/images/curated/sora-modular-1.jpg', label: 'angleClosed', customLabel: 'Stacked 4-Unit' },
      { src: '/images/hero-credenza.jpg', label: 'angleOpen', customLabel: 'Credenza Detail' },
    ],
    videoUrl: '',
  },
  {
    id: 'prana-drawer-chest',
    code: 'NO. 16',
    name: 'Prana 7-Drawer Solid Teak Chest',
    room: 'bedroom',
    status: 'published',
    defaultFinishId: 'natural',
    badge: { en: '7 DRAWERS', id: '7 LACI' },
    badgeTone: 'chartreuse',
    dimensions: '130 × 40 × 82 cm',
    price: 'Rp 7.850.000',
    material: {
      en: '100% solid oven-dried Perhutani teak (drawers & body)',
      id: '100% kayu jati solid Perhutani kering oven (bodi & laci)',
    },
    finish: {
      en: 'Warm matte NC Natural',
      id: 'Finishing NC Natural doff hangat',
    },
    hardware: {
      en: 'Solid round brass knobs, splayed mid-century tapered legs, soft rounded corners',
      id: 'Knob bulat kuningan solid, kaki tirus miring kokoh, sudut rangka membulat halus',
    },
    leadTime: { en: '5–6 weeks', id: '5–6 minggu' },
    customSizing: {
      en: 'Available in 5-drawer tall (85 cm), 7-drawer (130 cm), or 9-drawer wide (160 cm) · Slim 40 cm depth',
      id: 'Tersedia konfigurasi 5 laci (85 cm), 7 laci (130 cm), atau 9 laci (160 cm) · Kedalaman ramping 40 cm',
    },
    care: {
      en: 'Dust with a soft dry cloth; refresh dry grain with natural beeswax every 1–2 years',
      id: 'Lap dengan kain kering lembut; segarkan serat kayu dengan beeswax tiap 1–2 tahun',
    },
    note: {
      en: 'Generous folded storage at a calm, slim 40 cm depth that never crowds the foot of your bed. Seven solid-teak drawers keep daily clothes, linens, and keepsakes effortlessly sorted behind softly rounded outer edges and warm brass knobs.',
      id: 'Kapasitas laci lega dengan kedalaman ramping 40 cm sehingga tidak membuat area kamar terasa sempit. Tujuh laci jati solid menjaga pakaian lipat dan sprei tertata rapi di balik tepian kayu membulat halus dan knob kuningan hangat.',
    },
    highlights: {
      en: [
        'Slim 40 cm depth keeps bedroom walkways wide while offering 7 full solid-teak drawers',
        'Real solid wood inside every drawer box, zero thin MDF bottoms that sag over time',
        'Elevated on splayed tapered legs so sweeping and robot vacuums pass cleanly underneath',
      ],
      id: [
        'Kedalaman ramping 40 cm menjaga jalur kamar tetap lega dengan 7 laci jati solid',
        'Bagian dalam laci tetap kayu solid asli, tanpa alas MDF tipis yang mudah melengkung',
        'Kaki tirus tinggi memudahkan sapu maupun robot vacuum membersihkan area kolong',
      ],
    },
    images: [{ src: '/images/curated/prana-chest-1.jpg', label: 'angleClosed', customLabel: 'Front' }],
    videoUrl: '',
  },
  {
    id: 'kubu-stackable-shelf',
    code: 'NO. 17',
    name: 'Kubu 8-Cube Stackable Sideboard',
    room: 'living',
    status: 'published',
    defaultFinishId: 'natural',
    badge: { en: 'SLIM 30 CM', id: 'RAMPING 30 CM' },
    badgeTone: 'sage',
    dimensions: '138 × 30 × 85 cm',
    price: 'Rp 6.200.000',
    material: {
      en: '100% solid oven-dried Perhutani teak',
      id: '100% kayu jati solid Perhutani kering oven',
    },
    finish: {
      en: 'Smooth matte NC Natural',
      id: 'Finishing NC Natural doff halus',
    },
    hardware: {
      en: 'Removable 15 cm tapered legs with center support, optional solid wood backboard',
      id: 'Kaki tirus 15 cm lepas-pasang dengan penopang tengah, opsi papan belakang solid',
    },
    leadTime: { en: '4–5 weeks', id: '4–5 minggu' },
    customSizing: {
      en: 'Choose 4-cube (70 cm), 6-cube (105 cm), 8-cube (138 cm), or 10-cube (172 cm) · Horizontal or vertical',
      id: 'Pilihan 4 kubus (70 cm), 6 kubus (105 cm), 8 kubus (138 cm), atau 10 kubus (172 cm) · Horizontal atau vertikal',
    },
    care: {
      en: 'Wipe with a dry soft cloth; keep away from harsh direct afternoon sun',
      id: 'Lap dengan kain kering lembut; hindari paparan matahari sore langsung terus-menerus',
    },
    note: {
      en: 'An airy, ultra-slim 30 cm open-cube sideboard built for art books, ceramics, and everyday baskets. Each 32 × 29 × 32 cm compartment holds tall hardcovers easily, and removable legs let you stack a second unit on top whenever your collection grows.',
      id: 'Rak kubus terbuka super ramping 30 cm untuk buku, keramik, hingga keranjang penyimpanan harian. Setiap kotak 32 × 29 × 32 cm muat buku besar dengan lega, dan kakinya bisa dilepas saat ingin menumpuk unit tambahan ke atas.',
    },
    highlights: {
      en: [
        'Ultra-trim 30 cm depth sits lightly along hallway, living, or study walls',
        'Removable 15 cm legs allow stacking additional cube units vertically later on',
        'Order open-backed as a light room divider or with a solid teak backboard',
      ],
      id: [
        'Kedalaman ramping 30 cm pas di sepanjang dinding koridor, ruang tamu, atau ruang kerja',
        'Kaki 15 cm lepas-pasang memudahkan penumpukan unit tambahan saat koleksi makin banyak',
        'Bisa dipesan tanpa papan belakang sebagai sekat ruang ringan atau dengan papan belakang solid',
      ],
    },
    images: [{ src: '/images/curated/kubu-shelf-1.jpg', label: 'angleClosed', customLabel: 'Horizontal 8-Cube' }],
    videoUrl: '',
  },
  {
    id: 'sela-c-side-table',
    code: 'NO. 18',
    name: 'Sela 2-Way Solid Teak C-Table',
    room: 'living',
    status: 'published',
    defaultFinishId: 'natural',
    badge: { en: 'SLIDE-UNDER', id: 'SELIP SOFA' },
    badgeTone: 'chartreuse',
    dimensions: '35 × 25 × 62 cm',
    price: 'Rp 1.950.000',
    material: {
      en: '100% solid oven-dried Perhutani teak planks',
      id: '100% papan kayu jati solid Perhutani kering oven',
    },
    finish: {
      en: 'Hand-sanded matte NC Natural',
      id: 'Amplas halus finishing NC Natural doff',
    },
    hardware: {
      en: 'Continuous cantilevered C-frame with smoothly rounded corner joinery',
      id: 'Profil huruf C menerus dengan sambungan sudut membulat halus',
    },
    leadTime: { en: '2–3 weeks', id: '2–3 minggu' },
    customSizing: {
      en: 'Height 55–68 cm matched to your sofa armrest or mattress · Available in all 7 teak finishes',
      id: 'Tinggi 55–68 cm dapat disesuaikan tinggi lengan sofa atau kasur · Tersedia 7 warna jati',
    },
    care: {
      en: 'Use coasters for iced drinks; wipe spills promptly with a damp soft cloth',
      id: 'Gunakan tatakan untuk minuman dingin; lap tumpahan dengan kain lembap lembut',
    },
    note: {
      en: 'The smallest piece you’ll use ten times a day. Sela’s cantilevered solid teak C-frame glides smoothly under your sofa or bed so morning coffee, a book, or a laptop sits right at hand, without needing space for a full side table.',
      id: 'Furnitur paling ringkas yang paling sering dipakai setiap hari. Rangka C jati solid Sela meluncur mulus ke kolong sofa atau kasur sehingga kopi pagi, buku, atau laptop selalu dekat di jangkauan tanpa memakan ruang samping.',
    },
    highlights: {
      en: [
        'Slides cleanly beneath sofas and beds to double as a coffee ledge or portable laptop desk',
        'Trim 35 × 25 cm footprint keeps compact living rooms uncluttered and airy',
        'Thick solid teak planks give reassuring weight so the cantilever never feels tippy',
      ],
      id: [
        'Menyelip rapi ke bawah sofa maupun kasur sebagai meja kopi atau meja laptop portabel',
        'Ukuran ringkas 35 × 25 cm menjaga ruang tamu kecil tetap lega dan tidak penuh',
        'Papan jati solid tebal memberi bobot mantap sehingga meja tetap stabil saat dipakai',
      ],
    },
    images: [{ src: '/images/curated/sela-ctable-1.jpg', label: 'angleClosed', customLabel: 'Living Room' }],
    videoUrl: '',
  },
  {
    id: 'mora-rattan-shoe-cabinet',
    code: 'NO. 19',
    name: 'Mora Teak & Rattan Shoe Cabinet',
    room: 'living',
    status: 'published',
    defaultFinishId: 'natural',
    badge: { en: 'FOYER READY', id: 'ROTAN ASLI' },
    badgeTone: 'vermilion',
    dimensions: '90 × 36 × 116 cm',
    price: 'Rp 6.850.000',
    material: {
      en: 'Solid oven-dried teak · Woven Indonesian rattan · Matte white sintered stone top',
      id: 'Jati solid kering oven · Anyaman rotan asli Indonesia · Top sintered stone putih doff',
    },
    finish: {
      en: 'Warm matte NC Natural',
      id: 'Finishing NC Natural doff hangat',
    },
    hardware: {
      en: 'Rounded vertical pillars, handleless top key drawer, adjustable flat/inclined shelves',
      id: 'Pilar sudut membulat, laci kunci tanpa gagang, rak dalam bisa dipasang datar/miring',
    },
    leadTime: { en: '5–6 weeks', id: '5–6 minggu' },
    customSizing: {
      en: 'Choose 50 cm slim or 90 cm family width · Optional matching 50 cm foyer bench · Rattan or full-teak doors',
      id: 'Pilihan lebar 50 cm atau 90 cm · Opsi bangku foyer serasi 50 cm · Pintu rotan atau full jati',
    },
    care: {
      en: 'Wipe sintered stone top with damp cloth; dust rattan weave gently with a soft brush',
      id: 'Lap top sintered stone dengan kain lembap; bersihkan anyaman rotan dengan kuas halus',
    },
    note: {
      en: 'A calm first impression the moment you open your front door. At just 36 cm deep, Mora still fits shoes up to EU size 45 behind breathable woven rattan doors, complete with a top key drawer, two open lower tiers for everyday sandals, and a scratch-proof white stone top.',
      id: 'Kesan hangat pertama begitu kamu membuka pintu rumah. Kedalamannya cuma 36 cm tapi tetap muat sepatu hingga ukuran EU 45 di balik pintu rotan yang bernapas, lengkap dengan laci kunci atas, dua rak bawah terbuka untuk sandal harian, dan top batu putih anti-gores.',
    },
    highlights: {
      en: [
        'Breathable natural Indonesian rattan doors keep stored shoes fresh in tropical humidity',
        'Two open lower shelves hold daily slippers and sneakers neatly off the foyer floor',
        'Scratch- and moisture-resistant white sintered stone top handles keys, bags, and sanitiser',
      ],
      id: [
        'Pintu anyaman rotan asli menjaga sirkulasi udara sepatu tetap segar tanpa bau apek',
        'Dua rak terbuka di bagian bawah menampung sandal dan sepatu harian dengan rapi',
        'Permukaan top sintered stone putih tahan gores dan air untuk kunci, dompet, hingga hand sanitiser',
      ],
    },
    images: [{ src: '/images/curated/mora-shoe-1.jpg', label: 'angleClosed', customLabel: 'Foyer 90 cm' }],
    videoUrl: '',
  },
  {
    id: 'bale-fluted-hutch',
    code: 'NO. 20',
    name: 'Bale Fluted-Glass Dining Sideboard & Hutch',
    room: 'dining',
    status: 'published',
    defaultFinishId: 'natural',
    badge: { en: 'COFFEE BAR', id: 'BUFET & HUTCH' },
    badgeTone: 'cobalt',
    dimensions: '125 × 40 × 172 cm',
    price: 'Rp 9.450.000',
    material: {
      en: '100% solid oven-dried Perhutani teak · Fluted tempered glass',
      id: '100% jati solid Perhutani kering oven · Kaca fluted tempered',
    },
    finish: {
      en: 'Food-safe matte NC Natural',
      id: 'Finishing NC Natural doff food-safe',
    },
    hardware: {
      en: 'Zero-swing sliding fluted glass doors, 3 drawers with solid brass knobs, tapered legs',
      id: 'Pintu geser kaca fluted hemat ruang, 3 laci knob kuningan solid, kaki tirus kokoh',
    },
    leadTime: { en: '6–7 weeks', id: '6–7 minggu' },
    customSizing: {
      en: 'Width 90–180 cm · Order with upper hutch (172 cm H) or as a low sideboard only (81 cm H)',
      id: 'Lebar 90–180 cm · Bisa dipesan lengkap dengan kabinet atas (T 172 cm) atau bufet bawah saja (T 81 cm)',
    },
    care: {
      en: 'Wipe spills on the coffee counter promptly; clean fluted glass with a soft microfiber cloth',
      id: 'Segera lap tumpahan di meja kopi tengah; bersihkan kaca fluted memakai kain microfiber lembut',
    },
    note: {
      en: 'All the storage of built-in pantry carpentry without weighing down your dining room. Bale pairs a generous coffee-and-kettle counter with sliding fluted glass cabinets above and below, keeping mugs, plates, and dry goods dust-free yet softly visible.',
      id: 'Kapasitas penyimpanan setara kitchen set tanpa membuat ruang makan terasa penuh. Bale memadukan area coffee bar di tengah dengan kabinet kaca fluted geser di atas dan bawah, menjaga cangkir, piring, dan stok dapur bebas debu namun tetap hangat dilihat.',
    },
    highlights: {
      en: [
        'Sliding fluted tempered glass doors open smoothly without blocking dining chairs behind you',
        'Open waist-height counter turns easily into a dedicated home coffee or tea station',
        'Three solid-teak drawers with brass knobs neatly organize cutlery, linens, and coffee tools',
      ],
      id: [
        'Pintu geser kaca fluted terbuka mulus tanpa mentok kursi makan di belakangnya',
        'Meja tengah terbuka pas dijadikan sudut coffee bar, teko listrik, atau toaster harian',
        'Tiga laci jati solid ber-knob kuningan merapikan alat makan, taplak, dan perlengkapan kopi',
      ],
    },
    images: [{ src: '/images/curated/bale-hutch-1.jpg', label: 'angleClosed', customLabel: 'With Upper Hutch' }],
    videoUrl: '',
  },
]

export const PRODUCTS = DEFAULT_PRODUCTS
