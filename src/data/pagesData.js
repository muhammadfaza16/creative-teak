export const NAV_COPY = {
  en: {
    catalog: 'Catalog',
    custom: 'Custom',
    materials: 'Materials',
    reviews: 'Reviews',
    about: 'About',
    contact: 'Contact',
    viewAllCatalog: 'View all pieces',
    menu: 'Menu',
    closeMenu: 'Close',
    footerCollections: 'Collections',
    footerStudio: 'Studio',
    footerConnect: 'Connect',
    allProducts: 'All Furniture',
    hours: 'Mon – Sat · 09:00 – 17:00 WIB',
    copyright: (brand) => `© ${new Date().getFullYear()} ${brand}. Handcrafted in Jepara.`,
  },
  id: {
    catalog: 'Katalog',
    custom: 'Custom',
    materials: 'Material',
    reviews: 'Testimoni',
    about: 'Tentang',
    contact: 'Kontak',
    viewAllCatalog: 'Lihat semua produk',
    menu: 'Menu',
    closeMenu: 'Tutup',
    footerCollections: 'Koleksi',
    footerStudio: 'Studio',
    footerConnect: 'Hubungi',
    allProducts: 'Semua Produk',
    hours: 'Senin – Sabtu · 09:00 – 17:00 WIB',
    copyright: (brand) => `© ${new Date().getFullYear()} ${brand}. Dikerjakan di Jepara.`,
  },
}

export const DAY_AT_HOME_COPY = {
  en: {
    kicker: 'The rindurumah lookbook',
    title: 'From morning coffee to coming home',
    subtitle:
      'Missing home always comes down to small routines: breakfast at the dining table, tidy focus hours at midday, unwinding when you walk back through the door, and a calm bedroom at night.',
    moments: [
      {
        time: 'Morning · Dining',
        headline: 'Coffee before the day begins',
        body: 'Thick solid teak tables built for everyday meals, easy to wipe after morning coffee, toast, and sambal.',
        image: '/images/curated/o-dining-1.jpg',
        productId: 'o-round-dining-set',
        productName: 'O Round 4-Seater Dining Set',
        roomSlug: 'dining',
      },
      {
        time: 'Midday · Work & Living',
        headline: 'Quiet focus, tidy corners',
        body: 'Compact vertical desks and slim shelving that hold laptops and books without crowding your living space.',
        image: '/images/curated/danish-desk-1.jpg',
        productId: 'danish-multi-desk',
        productName: 'Danish Ladder Multi-Desk',
        roomSlug: 'living',
      },
      {
        time: 'Evening · Returning Home',
        headline: 'The warmth you missed all day',
        body: 'Rounded kid-safe coffee tables and warm solid teak accents that greet you the moment you set your bag down.',
        image: '/images/curated/safa-marwa-1.jpg',
        productId: 'safa-marwa-coffee-table',
        productName: 'Safa Marwa 2-in-1 Coffee Table',
        roomSlug: 'living',
      },
      {
        time: 'Night · Bedroom',
        headline: 'Restful, solid, zero clutter',
        body: 'Silent solid-teak bed frames, breathable krepyak closets, and flip-top desks that close flat before sleep.',
        image: '/images/curated/krepyak-wardrobe-1.jpg',
        productId: 'krepyak-wardrobe',
        productName: 'Krepyak 2-Door Wardrobe',
        roomSlug: 'bedroom',
      },
    ],
    shopPiece: 'View piece',
  },
  id: {
    kicker: 'Cerita rindurumah',
    title: 'Dari pagi sampai pulang malam',
    subtitle:
      'Rasa rindu rumah selalu berawal dari kebiasaan kecil: kopi pagi di meja makan, fokus bekerja di sudut yang rapi, melepas penat saat baru pulang, hingga kamar tenang sebelum tidur.',
    moments: [
      {
        time: 'Pagi · Ruang Makan',
        headline: 'Kopi pagi sebelum berangkat',
        body: 'Meja jati solid tebal yang siap dipakai harian, gampang dilap bersih setelah kopi, sarapan, hingga sambal.',
        image: '/images/curated/o-dining-1.jpg',
        productId: 'o-round-dining-set',
        productName: 'O Round 4-Seater Dining Set',
        roomSlug: 'dining',
      },
      {
        time: 'Siang · Kerja & Ruang Tamu',
        headline: 'Fokus bekerja, sudut tetap lega',
        body: 'Meja kerja vertikal dan rak ramping yang menampung laptop dan buku tanpa bikin ruang keluarga terasa penuh.',
        image: '/images/curated/danish-desk-1.jpg',
        productId: 'danish-multi-desk',
        productName: 'Danish Ladder Multi-Desk',
        roomSlug: 'living',
      },
      {
        time: 'Sore · Pulang ke Rumah',
        headline: 'Hangatnya ruang saat baru pulang',
        body: 'Meja tamu bulat ramah anak dan sentuhan kayu jati hangat yang langsung menyambut begitu kamu melepas lelah.',
        image: '/images/curated/safa-marwa-1.jpg',
        productId: 'safa-marwa-coffee-table',
        productName: 'Safa Marwa 2-in-1 Coffee Table',
        roomSlug: 'living',
      },
      {
        time: 'Malam · Kamar Tidur',
        headline: 'Kamar tenang, rapi tanpa sesak',
        body: 'Dipan jati solid tanpa bunyi, lemari krepyak yang menjaga baju tetap segar, dan meja rias lipat rata sebelum tidur.',
        image: '/images/curated/krepyak-wardrobe-1.jpg',
        productId: 'krepyak-wardrobe',
        productName: 'Krepyak 2-Door Wardrobe',
        roomSlug: 'bedroom',
      },
    ],
    shopPiece: 'Lihat produk',
  },
}

export const CATALOG_PAGE_COPY = {
  en: {
    kicker: 'Catalog',
    title: 'Solid teak for a home worth missing',
    subtitle:
      'Every piece is made to order from aged, oven-dried Jepara teak. Need a different width, height, or wood stain for your room? Message us anytime, quotes are always free.',
    allRooms: 'All',
    searchPlaceholder: 'Search pieces...',
    sortLabel: 'Sort',
    sortFeatured: 'Featured',
    sortPriceAsc: 'Price: Low to High',
    sortPriceDesc: 'Price: High to Low',
    sortNameAsc: 'Name: A – Z',
    showing: (n) => `${n} ${n === 1 ? 'piece' : 'pieces'}`,
    emptyTitle: 'Nothing matched that search.',
    emptyBody: 'Try resetting the filter, or send us a photo of what you’re looking for on WhatsApp.',
    resetFilters: 'Reset filters',
    tradeNote: 'Working on a home renovation or hospitality project?',
    tradeCta: 'Ask for trade spec sheet on WA',
  },
  id: {
    kicker: 'Katalog',
    title: 'Koleksi untuk ruang yang bikin betah pulang',
    subtitle:
      'Setiap unit dibuat sesuai pesanan dari kayu jati tua kering oven di Jepara. Perlu ubah panjang, tinggi, atau warna kayu untuk rumahmu? Chat saja dulu, tanya estimasi selalu gratis.',
    allRooms: 'Semua',
    searchPlaceholder: 'Cari produk...',
    sortLabel: 'Urutkan',
    sortFeatured: 'Pilihan',
    sortPriceAsc: 'Harga: Terendah',
    sortPriceDesc: 'Harga: Tertinggi',
    sortNameAsc: 'Nama: A – Z',
    showing: (n) => `${n} produk`,
    emptyTitle: 'Produk tidak ditemukan.',
    emptyBody: 'Coba reset filter, atau kirim foto model yang kamu cari lewat WhatsApp.',
    resetFilters: 'Reset filter',
    tradeNote: 'Lagi renovasi rumah atau kerjakan proyek kafe & interior?',
    tradeCta: 'Minta spec sheet proyek via WA',
  },
}

export const CUSTOM_PAGE_COPY = {
  en: {
    kicker: 'Custom furniture',
    title: 'Made to fit the home you’re building.',
    subtitle:
      'Resize one of our designs to fit an awkward wall, or show us a picture of the piece you have in mind. Tell us the rough size and wood tone, and we’ll send a no-obligation quote.',
    waysKicker: 'Two ways to start',
    waysTitle: 'How most custom builds begin',
    ways: [
      {
        num: '01',
        title: 'Adjust one of our designs',
        body: 'Resize width, depth, or leg clearance to clear a toilet tank, skirting board, or tight alcove. Switch any wood stain or rearrange drawers and shelves.',
      },
      {
        num: '02',
        title: 'Send us your own reference',
        body: 'Found a photo you love or sketched something on paper? Share the image plus a quick photo of where it’ll sit — even rough phone measurements are enough to start.',
      },
    ],
    stepsHeading: 'From idea to your home',
    steps: [
      {
        num: '01',
        title: 'Share your space',
        body: 'Send rough dimensions, a photo of the corner, or a link to one of our pieces you want tweaked.',
      },
      {
        num: '02',
        title: 'Free quote in 1–2 days',
        body: 'We reply with a clear layout, wood stain recommendation, lead time, and honest total price including delivery.',
      },
      {
        num: '03',
        title: 'Raw-wood check in Jepara',
        body: 'Before anything enters the finishing room, we send raw-wood photos so you can inspect the grain and joinery yourself.',
      },
      {
        num: '04',
        title: 'Wooden crate delivery',
        body: 'Wrapped in thick foam and crated in solid wood, then shipped via Jepara furniture trucking to your door.',
      },
    ],
    goodToKnowTitle: 'Good to know before you confirm',
    goodToKnowItems: [
      'Quotes are completely free and non-committal — feel free to compare and take your time.',
      'Adjusting the size of an existing catalog piece usually adds only a modest workshop difference, not double the price.',
      'Because custom timber is cut specifically for your home, orders cannot be cancelled once production starts after DP.',
    ],
    builderKicker: 'Quick quote',
    builderTitle: 'Tell us what you have in mind',
    builderSub:
      'Fill in the essentials below — it opens WhatsApp with a clear brief ready for our Jepara workshop team.',
    fieldRoom: 'Room',
    fieldType: 'What are we making?',
    fieldTypePlaceholder: 'e.g. 200 cm TV credenza, 6-seater dining table, over-toilet cabinet',
    fieldDims: 'Rough size (W × D × H cm)',
    fieldDimsPlaceholder: 'e.g. 180 × 45 × 72 cm',
    fieldFinish: 'Wood finish',
    fieldNotes: 'Helpful details (optional)',
    fieldNotesPlaceholder: 'Wall sockets, skirting, toilet tank height, cable holes, fabric colour...',
    submitBtn: 'Send brief on WhatsApp',
    examplesHeading: 'Made for real homes',
    examples: [
      {
        image: '/images/hero-credenza.jpg',
        tag: 'LIVING',
        title: 'Wall-Width Media Credenza',
        spec: '160 – 260 cm wide · Hidden router vents & clean cable channels',
      },
      {
        image: '/images/curated/krepyak-wardrobe-2.jpg',
        tag: 'BEDROOM',
        title: 'Custom-Split Krepyak Wardrobe',
        spec: 'Choose your own mix of hanging space, folded shelves & base drawers',
      },
      {
        image: '/images/cabinet-closed.jpg',
        tag: 'BATH',
        title: 'Exact-Clearance Over-Toilet Cabinet',
        spec: 'Lower legs sized to clear your exact toilet tank & top flush button',
      },
      {
        image: '/images/dining-set.jpg',
        tag: 'DINING',
        title: 'Family-Size Dining Table',
        spec: '6 to 10-seater thick solid teak top sealed against daily meals & spills',
      },
    ],
  },
  id: {
    kicker: 'Pesan custom',
    title: 'Dibuat pas mengikuti sudut rumahmu.',
    subtitle:
      'Sesuaikan ukuran model di katalog agar masuk rapi di dinding rumah, atau kirim foto referensi yang kamu suka. Cukup info bahan dan perkiraan ukurannya — tanya harga dulu gratis, tanpa wajib pesan.',
    waysKicker: 'Dua cara mulai',
    waysTitle: 'Cara paling mudah mulai pesan custom',
    ways: [
      {
        num: '01',
        title: 'Ubah ukuran dari koleksi kami',
        body: 'Atur panjang, kedalaman, atau tinggi kolong agar pas melewati tangki kloset, plint dinding, atau sudut sempit. Bebas pilih warna kayu atau atur ulang laci dan rak.',
      },
      {
        num: '02',
        title: 'Kirim referensi atau sketsa sendiri',
        body: 'Punya foto inspirasi atau coretan ukuran di kertas? Kirim saja fotonya bersama sudut ruanganmu — ukuran perkiraan sudah cukup untuk kami buatkan estimasi.',
      },
    ],
    stepsHeading: 'Dari diskusi sampai ke rumahmu',
    steps: [
      {
        num: '01',
        title: 'Kirim foto & ukuran',
        body: 'Kirim perkiraan dimensi, foto sudut ruangan, atau link produk kami yang ingin disesuaikan.',
      },
      {
        num: '02',
        title: 'Estimasi gratis 1–2 hari',
        body: 'Kami balas dengan rincian ukuran, saran warna finishing, waktu pengerjaan, dan total harga termasuk ongkir.',
      },
      {
        num: '03',
        title: 'Update foto kayu mentahan',
        body: 'Sebelum masuk ruang cat, kami kirim foto kayu mentahnya dari Jepara biar kamu bisa cek langsung serat dan sambungannya.',
      },
      {
        num: '04',
        title: 'Kirim dalam peti kayu',
        body: 'Dibungkus busa tebal plus peti kayu, lalu dikirim via truk ekspedisi mebel langsung ke alamatmu.',
      },
    ],
    goodToKnowTitle: 'Yang perlu diketahui sebelum konfirmasi',
    goodToKnowItems: [
      'Tanya estimasi harga sepenuhnya gratis — santai saja untuk diskusi dan bandingkan dulu.',
      'Menyesuaikan ukuran dari model katalog biasanya hanya menambah selisih wajar sesuai kebutuhan kayu.',
      'Karena kayu dipotong khusus mengikuti ukuran rumahmu, pesanan custom tidak dapat dibatalkan setelah DP masuk produksi.',
    ],
    builderKicker: 'Brief singkat',
    builderTitle: 'Ceritakan kebutuhan ruangmu',
    builderSub:
      'Isi detail singkat di bawah — langsung terbuka di WhatsApp dengan format pesan yang rapi untuk tim workshop kami.',
    fieldRoom: 'Ruangan',
    fieldType: 'Mau buat furnitur apa?',
    fieldTypePlaceholder: 'Mis. Meja TV 200 cm, meja makan 6 kursi, kabinet atas kloset',
    fieldDims: 'Perkiraan ukuran (P × L × T cm)',
    fieldDimsPlaceholder: 'Mis. 180 × 45 × 72 cm',
    fieldFinish: 'Warna finishing',
    fieldNotes: 'Detail tambahan (opsional)',
    fieldNotesPlaceholder: 'Posisi stopkontak, plint dinding, tinggi tangki kloset, lubang kabel, warna kain...',
    submitBtn: 'Kirim brief via WhatsApp',
    examplesHeading: 'Contoh penyesuaian yang sering dipesan',
    examples: [
      {
        image: '/images/hero-credenza.jpg',
        tag: 'RUANG TAMU',
        title: 'Meja TV Pas Lebar Dinding',
        spec: 'Lebar 160 – 260 cm · Lengkap ruang router & lubang kabel rapi',
      },
      {
        image: '/images/curated/krepyak-wardrobe-2.jpg',
        tag: 'KAMAR TIDUR',
        title: 'Lemari Krepyak Sekat Custom',
        spec: 'Atur sendiri porsi ruang gantung, rak lipat, dan jumlah laci bawah',
      },
      {
        image: '/images/cabinet-closed.jpg',
        tag: 'KAMAR MANDI',
        title: 'Kabinet Atas Kloset Presisi',
        spec: 'Tinggi kolong dipotong pas melewati tangki kloset & tombol flush',
      },
      {
        image: '/images/dining-set.jpg',
        tag: 'RUANG MAKAN',
        title: 'Meja Makan Ukuran Keluarga',
        spec: 'Kapasitas 6 – 10 orang dari papan jati tebal tahan noda harian',
      },
    ],
  },
}

export const MATERIALS_PAGE_COPY = {
  en: {
    kicker: 'Materials & care',
    title: 'Real wood grows familiar with time.',
    subtitle:
      'Solid teak isn’t printed plastic — it breathes, warms gently in colour, and keeps your home’s air cleaner than glued MDF. Here’s everything honest to know about finishes, fabrics, and everyday care.',
    finishesKicker: 'Wood finishes',
    finishesTitle: 'Smooth open-pore teak tones',
    finishesNote:
      'Every piece is hand-sanded and sealed matte — never drowned in shiny lacquer that hides the wood or peels off years later.',
    patinaKicker: 'Natural maturation',
    patinaTitle: 'How solid teak changes over time',
    patinaBody:
      'Real aged teak is rich in natural wood oil — that’s why it resists termites and bathroom humidity so well. It’s also why solid white paint can yellow on teak over time, while Clear Coat or Walnut B finishes naturally deepen into a richer honey amber after a few months in your home.',
    patinaStages: [
      { step: 'Day 1', label: 'Freshly sanded & sealed', tone: '#D2B081' },
      { step: '3–6 Months', label: 'Settles into warm honey', tone: '#BC8348' },
      { step: 'Years Lived In', label: 'Deep, calm amber patina', tone: '#9C5C2E' },
    ],
    healthTitle: 'Why solid wood means cleaner indoor air',
    healthBody:
      'Flat-pack MDF and particleboard rely on synthetic glues that can release formaldehyde fumes inside closed air-conditioned bedrooms. Because we build with solid oven-dried teak inside and out, all you notice on day one is a gentle, natural woody scent.',
    fabricsKicker: 'Upholstery',
    fabricsTitle: 'Sofa & chair fabrics',
    fabricsSub:
      'Available across all our upholstered seating. Message us on WhatsApp and we’ll send quick daylight swatch videos so you can see the real texture.',
    fabrics: [
      {
        name: 'Heavy Bouclé',
        swatch: '#EFEAE0',
        feel: 'Soft, cozy, textured',
        petFriendly: 'Moderate',
        care: 'Zip-off dry clean or gentle vacuum',
        desc: 'Warm looped weave that softens clean teak lines — pairs naturally with Natural, Walnut B, or Dark Brown.',
      },
      {
        name: 'Natural Linen',
        swatch: '#DDD3C2',
        feel: 'Cool, breathable, relaxed',
        petFriendly: 'Moderate',
        care: 'Cold gentle wash or spot clean',
        desc: 'Stays cool to sit on even during warm Indonesian afternoons — ideal for everyday lounge seating.',
      },
      {
        name: 'Performance Velvet',
        swatch: '#2C4F7C',
        feel: 'Plush, dense, matte sheen',
        petFriendly: 'High (tight weave)',
        care: 'Brush lightly; wipe spills with damp cloth',
        desc: 'Tightly woven pile resists cat claws well and brings out deep colours like Cobalt, Olive, and Ochre.',
      },
      {
        name: 'Heavy Cotton Canvas',
        swatch: '#7B8A78',
        feel: 'Sturdy, matte, practical',
        petFriendly: 'High',
        care: 'Removable covers; mild soap spot clean',
        desc: 'Everyday workhorse fabric built for family dining chairs, benches, and sunny living rooms.',
      },
      {
        name: 'Matte Vegan Leather',
        swatch: '#8B5A3C',
        feel: 'Smooth, warm, wipe-clean',
        petFriendly: 'High',
        care: 'Wipe clean with a damp cloth',
        desc: 'Fuss-free choice for homes with toddlers or busy dining corners — smooth matte with zero plastic shine.',
      },
    ],
    careKicker: 'Everyday care',
    careTitle: 'It’s simpler than you think',
    careTips: [
      {
        title: 'Just wipe gently',
        body: 'Follow the wood grain with a dry or slightly damp soft cloth. Skip strong chemical sprays or silicone polish.',
      },
      {
        title: 'Coasters & trivets',
        body: 'Use coasters for iced glasses and trivets for hot pans straight off the stove. Wipe splashes dry on bath pieces.',
      },
      {
        title: 'Watch harsh sun',
        body: 'Oven-dried teak handles AC rooms cleanly. Keep it out of direct scorching afternoon sun so it avoids uneven “tan lines”.',
      },
      {
        title: 'Easy refresh years later',
        body: 'Every 1–2 years, rub on a thin coat of natural beeswax or matte teak oil to renew dry grain right at home.',
      },
    ],
    ctaLabel: 'Ask for daylight swatch photos',
  },
  id: {
    kicker: 'Material & perawatan',
    title: 'Kayu asli, makin akrab seiring waktu.',
    subtitle:
      'Kayu jati solid bukan laminasi cetak — seratnya hidup, warnanya makin hangat saat dipakai, dan lebih aman untuk udara ruangan dibanding MDF berlem kimia. Ini panduan ringkas soal finishing, kain, dan perawatannya.',
    finishesKicker: 'Pilihan warna kayu',
    finishesTitle: 'Finishing jati pori terbuka',
    finishesNote:
      'Setiap unit diamplas manual dan dilapis doff halus — bukan pernis kilap tebal yang menutupi serat kayu dan mudah terkelupas.',
    patinaKicker: 'Karakter alami jati',
    patinaTitle: 'Perubahan warna alami seiring pemakaian',
    patinaBody:
      'Kayu jati tua asli kaya minyak alami — itulah sebabnya jati tahan rayap dan uap kamar mandi. Karena minyak alami ini pula, cat duco putih solid rentan menguning di atas jati, sementara warna Clear Coat atau Walnut B justru makin hangat dan matang setelah beberapa bulan dipakai.',
    patinaStages: [
      { step: 'Hari 1', label: 'Baru selesai diamplas', tone: '#D2B081' },
      { step: '3–6 Bulan', label: 'Mulai matang ke rona madu', tone: '#BC8348' },
      { step: 'Bertahun-tahun', label: 'Warna hangat yang tenang', tone: '#9C5C2E' },
    ],
    healthTitle: 'Kenapa kayu solid lebih aman untuk udara rumah',
    healthBody:
      'Furnitur MDF atau particleboard memakai banyak lem sintetis yang kerap meninggalkan bau menyengat di kamar ber-AC tertutup. Dengan jati solid kering oven luar-dalam, yang tercium di hari pertama hanyalah aroma kayu alami yang lembut.',
    fabricsKicker: 'Pilihan kain jok',
    fabricsTitle: 'Pilihan kain sofa & kursi',
    fabricsSub:
      'Tersedia untuk semua furnitur berjok kami. Chat via WhatsApp untuk minta video swatch di cahaya alami supaya tekstur aslinya terlihat jelas.',
    fabrics: [
      {
        name: 'Heavy Bouclé',
        swatch: '#EFEAE0',
        feel: 'Empuk, hangat, bertekstur',
        petFriendly: 'Sedang',
        care: 'Lepas sarung untuk dry-clean atau vakum halus',
        desc: 'Tekstur anyaman lembut yang melembutkan garis tegas jati — cocok dengan Natural, Walnut B, maupun Dark Brown.',
      },
      {
        name: 'Linen Natural',
        swatch: '#DDD3C2',
        feel: 'Adem, ringan, santai',
        petFriendly: 'Sedang',
        care: 'Cuci lembut air dingin atau spot clean',
        desc: 'Tetap terasa adem diduduki di siang hari yang hangat — paling enak untuk kursi santai harian.',
      },
      {
        name: 'Performance Velvet',
        swatch: '#2C4F7C',
        feel: 'Lembut, padat, warna dalam',
        petFriendly: 'Tinggi (anyaman rapat)',
        care: 'Sikat halus; lap tumpahan pakai kain lembap',
        desc: 'Anyamannya rapat sehingga lebih tahan cakaran kucing dan warna seperti biru atau hijau keluar lebih dalam.',
      },
      {
        name: 'Kanvas Katun Tebal',
        swatch: '#7B8A78',
        feel: 'Kuat, doff, praktis',
        petFriendly: 'Tinggi',
        care: 'Sarung lepas-pasang; bersihkan sabun lembut',
        desc: 'Kain tangguh untuk pemakaian ramai sehari-hari di kursi makan keluarga, bangku, dan ruang tamu.',
      },
      {
        name: 'Matte Vegan Leather',
        swatch: '#8B5A3C',
        feel: 'Halus, hangat, tinggal lap',
        petFriendly: 'Tinggi',
        care: 'Cukup dilap pakai kain lembap',
        desc: 'Pilihan paling praktis untuk rumah dengan balita — tampilan doff halus tanpa kilap plastik.',
      },
    ],
    careKicker: 'Perawatan harian',
    careTitle: 'Perawatannya sesimpel ini',
    careTips: [
      {
        title: 'Cukup lap lembut',
        body: 'Lap searah serat kayu memakai kain lembut kering atau sedikit lembap. Hindari cairan pembersih keras atau pengkilap silikon.',
      },
      {
        title: 'Tatakan gelas & panci',
        body: 'Pakai tatakan untuk gelas es dan panci panas dari kompor. Di kamar mandi, lap kering kalau ada genangan air.',
      },
      {
        title: 'Jaga dari matahari terik',
        body: 'Jati oven stabil di ruang AC. Hindari sorot matahari sore langsung terus-menerus supaya warna kayu tidak belang.',
      },
      {
        title: 'Mudah disegarkan kembali',
        body: 'Tiap 1–2 tahun sekali, oles tipis beeswax atau matte teak oil supaya permukaan yang kering kembali hangat.',
      },
    ],
    ctaLabel: 'Minta foto swatch di cahaya alami',
  },
}

export const ABOUT_PAGE_COPY = {
  en: {
    kicker: 'Our story',
    title: 'Built for the feeling\nof coming home.',
    lead:
      'We named ourselves rindurumah, Indonesian for "longing for home," because good furniture should quietly pull you back to your own space at the end of a long day.',
    nameOriginKicker: 'Our name',
    nameOriginWord: 'rindu · rumah',
    nameOriginTitle: 'What does rindurumah mean?',
    nameOriginBody:
      'A home you miss isn’t made by glossy showpieces or passing trends. It’s shaped by familiar surfaces you touch every day: the dining table where mornings start, the chair you sink into after work, the wood grain that warms slightly with every year you spend together. We build with aged, oven-dried Jepara teak so those pieces stay with your family instead of being replaced.',
    storyParagraphs: [
      'Finding honest solid teak shouldn’t force you to choose between heavy carved antiques and flimsy veneer boards that swell after two rainy seasons.',
      'We build every order directly on our workshop floor in Jepara using aged Perhutani teak, solid wood inside the drawers, shelves, and back frames too. No showroom middlemen, no hidden MDF, and honest raw-wood photo updates before a single drop of stain goes on.',
    ],
    stats: [
      { value: '100%', label: 'Aged Solid Teak Inside & Out' },
      { value: 'Zero', label: 'MDF, Veneer or Toxic Glue Fumes' },
      { value: '1 Year', label: 'Structural & Joinery Warranty' },
      { value: 'Direct', label: 'Straight from Our Jepara Bench' },
    ],
    promiseKicker: 'Our workshop promise',
    promiseTitle: 'Buying furniture online can feel like a gamble. Here’s how we take the worry out of it.',
    promises: [
      {
        q: 'What if the wood doesn’t look like the photos?',
        promise: 'Raw-wood photo approval first',
        body: 'Before your piece enters finishing, we send clear photos of the raw sanded wood on WhatsApp — plus daylight finish references so you know what to expect.',
      },
      {
        q: 'What if something gets bumped during shipping?',
        promise: 'Wooden crate packing + fast resolution',
        body: 'Every piece travels wrapped in thick foam inside a solid wood crate via Jepara furniture trucks. If anything ever arrives damaged, we repair, compensate, or replace it quickly.',
      },
      {
        q: 'What if it’s actually thin wood or hidden MDF inside?',
        promise: 'Solid teak through & through + 1-yr warranty',
        body: 'Drawer sides, shelves, and inner rails are real oven-dried teak. If a joint loosens or hardware fails under normal indoor use within a year, we stand behind it.',
      },
      {
        q: 'What if shipping costs surprise me later?',
        promise: 'Clear total quote before you pay anything',
        body: 'Tell us your kecamatan on WhatsApp and we confirm exact production time, crate packing, and trucking cost upfront — zero hidden charges after DP.',
      },
    ],
    ctaTitle: 'Start with one room.',
    ctaSub: 'Browse our collection, or drop us a quick WhatsApp message with your wall measurements.',
    ctaCatalog: 'Shop furniture',
    ctaCustom: 'Custom order',
  },
  id: {
    kicker: 'Cerita kami',
    title: 'Dibuat untuk rasa\nselalu ingin pulang.',
    lead:
      'Nama rindurumah lahir dari perasaan sederhana di tengah hari yang padat: ingin segera pulang ke ruang sendiri yang tenang, akrab, dan hangat.',
    nameOriginKicker: 'Makna nama kami',
    nameOriginWord: 'rindu · rumah',
    nameOriginTitle: 'Kenapa bernama rindurumah?',
    nameOriginBody:
      'Rumah yang bikin rindu bukan soal ruangan besar atau barang serba mewah. Ia hadir dari permukaan akrab yang kita sentuh setiap hari: meja makan tempat pagi dimulai, kursi santai tempat melepas penat sepulang kerja, dan serat kayu jati yang makin hangat seiring tahun berganti. Kami membuat furnitur dari jati tua Jepara agar bagian-bagian rumah itu ikut tumbuh bersama keluargamu, bukan cepat rusak dan diganti.',
    storyParagraphs: [
      'Mencari furnitur jati solid asli seharusnya tidak memaksa kita memilih antara ukiran berat yang terasa kuno atau furnitur tempelan MDF yang cepat menggelembung saat lembap.',
      'Setiap pesanan kami kerjakan langsung di workshop Jepara memakai kayu jati tua Perhutani kering oven, utuh luar sampai ke dalam laci dan rangka belakang. Tanpa perantara showroom, tanpa MDF tersembunyi, dan selalu disertai update foto kayu mentahan sebelum masuk finishing.',
    ],
    stats: [
      { value: '100%', label: 'Jati Tua Solid Luar-Dalam' },
      { value: 'Nol', label: 'MDF, Veneer & Bau Lem Kimia' },
      { value: '1 Tahun', label: 'Garansi Konstruksi & Sambungan' },
      { value: 'Jepara', label: 'Langsung dari Workshop Sendiri' },
    ],
    promiseKicker: 'Komitmen workshop',
    promiseTitle: 'Beli furnitur online wajar bikin ragu. Ini cara kami membuatmu tenang.',
    promises: [
      {
        q: 'Bagaimana kalau kayunya beda jauh dari foto?',
        promise: 'Cek foto kayu mentahan dulu sebelum dicat',
        body: 'Sebelum masuk ruang finishing, kami kirim foto kayu mentah hasil amplas langsung di WhatsApp — plus referensi warna di cahaya alami supaya ekspektasimu pas.',
      },
      {
        q: 'Bagaimana kalau barang lecet di perjalanan?',
        promise: 'Packing peti kayu + penanganan cepat',
        body: 'Semua unit dibungkus foam tebal di dalam peti kayu dan diantar truk mebel Jepara. Jika tetap terjadi kendala di jalan, kami tangani cepat lewat perbaikan atau penggantian.',
      },
      {
        q: 'Bagaimana memastikan dalamnya bukan MDF atau kayu muda?',
        promise: 'Jati solid luar-dalam + garansi 1 tahun',
        body: 'Sisi laci, rak dalam, hingga rangka tetap kayu jati oven asli. Jika sambungan goyang atau hardware bermasalah pada pemakaian normal setahun pertama, kami tanggung.',
      },
      {
        q: 'Bagaimana kalau ongkirnya tiba-tiba membengkak?',
        promise: 'Total biaya jelas sebelum kamu transfer',
        body: 'Cukup sebutkan kecamatanmu di WhatsApp — kami rincikan waktu pengerjaan, peti kayu, dan ongkir truk di awal tanpa biaya kejutan setelah DP.',
      },
    ],
    ctaTitle: 'Mulai dari satu ruangan.',
    ctaSub: 'Lihat koleksi katalog kami, atau kirim ukuran dindingmu lewat WhatsApp untuk diskusi santai.',
    ctaCatalog: 'Lihat koleksi',
    ctaCustom: 'Pesan custom',
  },
}

export const REVIEWS_DATA = [
  {
    id: 'rev-1',
    author: 'Nadia P.',
    city: 'Kebayoran Baru, Jakarta',
    room: 'bedroom',
    productId: 'krepyak-wardrobe',
    productName: 'Krepyak 2-Door Wardrobe',
    rating: 5,
    date: 'Nov 2026',
    quote: {
      en: 'Worth the wait. The louvered krepyak doors keep our bedroom feeling light and clothes never smell musty anymore. Soft-close hinges feel solid, and the Natural matte finish lets the real teak grain show.',
      id: 'Worth the wait. Pintu krepyaknya bikin kamar terasa lebih ringan dan baju tidak pernah bau apek lagi. Engsel soft-close mantap, finishing Natural doff-nya juga masih terasa serat jati aslinya.',
    },
  },
  {
    id: 'rev-2',
    author: 'Raka & Mentari',
    city: 'BSD City, Tangerang',
    room: 'living',
    productId: 'safa-marwa-coffee-table',
    productName: 'Safa Marwa 2-in-1 Coffee Table',
    rating: 5,
    date: 'Oct 2026',
    quote: {
      en: 'We have a toddler, so the rounded raised lip edge sealed it for us. Both bases are genuinely heavy solid teak and arrived packed safely inside a wooden crate.',
      id: 'Karena ada balita di rumah, tepian bulat dengan bibir naik ini jadi penentu utama. Kedua kakinya benar-benar jati solid berat dan sampai super aman dalam peti kayu.',
    },
  },
  {
    id: 'rev-3',
    author: 'Bima Pratama Studio',
    city: 'Kemang, Jakarta',
    room: 'living',
    productId: 'danish-multi-desk',
    productName: 'Danish Ladder Multi-Desk',
    rating: 5,
    date: 'Dec 2026',
    quote: {
      en: 'Ordered three custom-width Danish desks for an apartment project. Joinery was super tidy and getting raw-wood photos before staining made client approval effortless.',
      id: 'Kami pesan tiga unit Danish desk ukuran custom untuk proyek apartemen. Sambungannya rapi sekali dan kiriman foto kayu mentah sebelum finishing bikin approval klien lancar.',
    },
  },
  {
    id: 'rev-4',
    author: 'Dina Kusuma',
    city: 'Menteng, Jakarta',
    room: 'bath',
    productId: 'nara-cabinet',
    productName: 'Nara Scallop Cabinet',
    rating: 5,
    date: 'Nov 2026',
    quote: {
      en: 'Sent a photo of our TOTO tank height on WhatsApp and they raised the legs by 4 cm. Fits like a built-in cabinet without drilling a single bathroom tile.',
      id: 'Cuma kirim foto tinggi tangki TOTO via WhatsApp, kolong bawahnya langsung dinaikkan 4 cm. Pas banget seperti kabinet custom tanpa perlu bor keramik kamar mandi.',
    },
  },
  {
    id: 'rev-5',
    author: 'Hendra Wijaya',
    city: 'Canggu, Bali',
    room: 'dining',
    productId: 'o-round-dining-set',
    productName: 'O Round 4-Seater Dining Set',
    rating: 5,
    date: 'Sep 2026',
    quote: {
      en: 'The 100 cm round table completely opened up our small dining corner. Chairs are surprisingly comfortable and the tie-on cushions wash easily after family dinners.',
      id: 'Meja bulat 100 cm ini langsung bikin sudut makan kami terasa lega. Kursinya nyaman banget diduduki lama dan sarung bantalannya gampang dilepas-cuci.',
    },
  },
  {
    id: 'rev-6',
    author: 'Siti & Arman',
    city: 'Bandung',
    room: 'bedroom',
    productId: 'asher-bed-frame',
    productName: 'Asher Solid Teak Bed Frame',
    rating: 5,
    date: 'Oct 2026',
    quote: {
      en: 'Zero creaking even after months of daily use. Because it ships knock-down, it went straight up our narrow townhouse stairs and took less than 20 minutes to bolt together.',
      id: 'Sama sekali tidak bunyi berderit meski dipakai berbulan-bulan. Karena dikirim sistem knock-down, gampang naik tangga rumah yang sempit dan pasang bautnya tidak sampai 20 menit.',
    },
  },
  {
    id: 'rev-7',
    author: 'Clara Tan',
    city: 'Surabaya',
    room: 'dining',
    productId: 'hiro-dining-chair',
    productName: 'Hiro Sculpted Dining Chair',
    rating: 5,
    date: 'Dec 2026',
    quote: {
      en: 'Ordered six Hiro chairs in Matte Black. The curved backrest is sanded silky smooth and you can still see the subtle wood grain underneath the black finish.',
      id: 'Pesan enam kursi Hiro warna Hitam Doff. Sandaran lengkungnya diamplas super halus dan serat kayu jatinya masih terlihat elegan di balik warna hitamnya.',
    },
  },
  {
    id: 'rev-8',
    author: 'Putri Larasati',
    city: 'Yogyakarta',
    room: 'bedroom',
    productId: 'vani-vanity-set',
    productName: 'Vani Flip-Top Vanity Set',
    rating: 5,
    date: 'Nov 2026',
    quote: {
      en: 'Love that it closes completely flat when I need a calm WFH desk during the day, then flips open into a tidy vanity mirror in the morning. Zero clutter on top.',
      id: 'Suka banget karena bisa ditutup rata saat dipakai WFH siang hari, lalu dibuka jadi meja rias pagi hari. Atas meja jadi selalu terlihat bersih dan tenang.',
    },
  },
]

export const REVIEWS_PAGE_COPY = {
  en: {
    kicker: 'Real homes',
    title: 'Homes people love coming back to.',
    subtitle:
      'Notes from homeowners and interior studios across Indonesia living with rindurumah pieces, from compact apartments to family homes.',
    ratingScore: '4.9',
    ratingMeta: 'Across 140+ crated solid-teak deliveries in Java, Bali & beyond',
    allFilter: 'All rooms',
    viewPiece: 'View piece',
    ctaTitle: 'Have a corner of home in mind?',
    ctaBtn: 'Chat on WhatsApp',
  },
  id: {
    kicker: 'Rumah klien',
    title: 'Ruang yang kini bikin betah pulang.',
    subtitle:
      'Cerita dari pemilik rumah dan studio interior di berbagai kota yang memakai furnitur rindurumah, dari apartemen ringkas hingga rumah keluarga.',
    ratingScore: '4.9',
    ratingMeta: 'Dari 140+ pengiriman peti kayu ke Jawa, Bali & luar Jawa',
    allFilter: 'Semua ruang',
    viewPiece: 'Lihat produk',
    ctaTitle: 'Lagi merencanakan sudut baru di rumah?',
    ctaBtn: 'Chat via WhatsApp',
  },
}

export const CONTACT_PAGE_COPY = {
  en: {
    kicker: 'Contact',
    title: 'Tell our workshop about your home.',
    subtitle:
      'We don’t run a noisy retail showroom — keeping our workshop lean in Jepara is how we keep solid teak honest. Drop us a note on WhatsApp for sizing advice, daylight wood videos, or appointment visits.',
    channels: [
      {
        label: 'WhatsApp',
        value: '+62 812-3456-7890',
        note: 'Fastest way to check sizing, finish photos, custom quotes & trucking cost',
        action: 'Open WhatsApp',
        type: 'wa',
      },
      {
        label: 'Workshop & Visits',
        value: 'Jepara · Jakarta (By Appointment)',
        note: 'Mon – Sat, 09:00 – 17:00 WIB · Drop us a message before visiting',
        action: null,
        type: 'location',
      },
      {
        label: 'Instagram',
        value: '@rindurumah.id',
        note: 'Raw-wood benches, real homes & recent deliveries',
        action: 'View Instagram',
        type: 'ig',
      },
    ],
    howToKicker: 'Ordering',
    howToTitle: 'How to order',
    howToSteps: [
      {
        num: '01',
        title: 'Pick & message us',
        body: 'Save your shortlist or tap WhatsApp on any product page to check sizing, wood finish, and delivery to your city.',
      },
      {
        num: '02',
        title: 'Clear invoice & 50% DP',
        body: 'We send one clear invoice including wooden crate and trucking. Production begins once 50% DP is confirmed.',
      },
      {
        num: '03',
        title: 'Raw-wood photo check',
        body: 'Build takes 3–8 weeks depending on the piece. We send raw-wood and finished QC photos before crating.',
      },
      {
        num: '04',
        title: 'Crate & deliver',
        body: 'Balance is settled right before dispatch. Packed in foam + wooden crate and shipped via furniture trucking.',
      },
    ],
    faqKicker: 'FAQ',
    faqTitle: 'Good to know',
    faqs: [
      {
        q: 'Why does made-to-order take 3–8 weeks?',
        a: 'Because we build from real oven-dried teak rather than pulling flat-pack boxes off a warehouse shelf. Smaller pieces take 2–4 weeks; larger wardrobes, sofas, beds, and dining sets take 4–8 weeks so joints and matte finishes cure properly.',
      },
      {
        q: 'Do you ship outside Jabodetabek and Java?',
        a: 'Yes. Everything is wrapped in thick foam and crated in solid wood, then shipped via Jepara furniture trucking across Java, Bali, Sumatra, Kalimantan, and Sulawesi. Send your kecamatan on WhatsApp for an exact quote.',
      },
      {
        q: 'Will my furniture arrive assembled or knock-down?',
        a: 'Most desks, cabinets, nightstands, chairs, and sofas arrive fully assembled so the joinery stays tight. Large bed frames like Asher ship knock-down with strong steel bolts so they fit easily through apartment lifts and narrow stairs.',
      },
      {
        q: 'Is it normal for solid teak to have slight grain differences or tiny knots?',
        a: 'Yes — that’s how you know it’s real solid wood and not printed laminate. Light finishes also gently warm into a deeper honey colour over time. We send raw-wood photos before finishing so there are never surprises.',
      },
      {
        q: 'Can I customize dimensions, wood stain, or sofa fabric?',
        a: 'Yes. Every catalog design can be stained in any of our 7 finishes, adjusted to your wall size, and upholstered in your choice of bouclé, linen, velvet, canvas, or matte vegan leather.',
      },
      {
        q: 'What does the 1-year warranty cover?',
        a: 'Our 1-year warranty covers structural joinery, major wood movement, and hardware under normal indoor home use.',
      },
    ],
  },
  id: {
    kicker: 'Kontak',
    title: 'Ceritakan rumahmu langsung ke workshop kami.',
    subtitle:
      'Kami tidak membuka showroom retail besar — menjaga operasional tetap ringkas di Jepara membuat harga jati solid tetap wajar. Chat via WhatsApp untuk tanya ukuran, minta video warna kayu, atau atur janji temu.',
    channels: [
      {
        label: 'WhatsApp',
        value: '+62 812-3456-7890',
        note: 'Cara tercepat tanya ukuran, foto finishing, estimasi custom & ongkir truk',
        action: 'Buka WhatsApp',
        type: 'wa',
      },
      {
        label: 'Workshop & Kunjungan',
        value: 'Jepara · Jakarta (Janji Temu)',
        note: 'Senin – Sabtu, 09:00 – 17:00 WIB · Kabari dulu sebelum berkunjung',
        action: null,
        type: 'location',
      },
      {
        label: 'Instagram',
        value: '@rindurumah.id',
        note: 'Proses kayu mentah, rumah klien & pengiriman terbaru',
        action: 'Buka Instagram',
        type: 'ig',
      },
    ],
    howToKicker: 'Cara pesan',
    howToTitle: 'Alur pemesanan',
    howToSteps: [
      {
        num: '01',
        title: 'Pilih & chat WA',
        body: 'Simpan incaranmu atau klik WhatsApp di halaman produk untuk cek ukuran, warna kayu, dan ongkir ke kotamu.',
      },
      {
        num: '02',
        title: 'Invoice jelas & DP 50%',
        body: 'Kami kirim satu invoice rinci termasuk peti kayu dan truk mebel. Produksi mulai setelah DP 50% dikonfirmasi.',
      },
      {
        num: '03',
        title: 'Cek foto kayu mentah',
        body: 'Pengerjaan 3–8 minggu sesuai kerumitan. Kami kirim foto kayu mentah dan hasil akhir QC sebelum dipacking.',
      },
      {
        num: '04',
        title: 'Peti kayu & kirim',
        body: 'Pelunasan dilakukan sebelum unit berangkat. Dipacking foam + peti kayu dan diantar via truk ekspedisi mebel.',
      },
    ],
    faqKicker: 'FAQ',
    faqTitle: 'Yang sering ditanyakan',
    faqs: [
      {
        q: 'Kenapa pengerjaan made-to-order butuh 3–8 minggu?',
        a: 'Karena kami benar-benar membuat dari kayu jati kering oven, bukan ambil stok kardus rakitan dari gudang. Produk ringkas sekitar 2–4 minggu; lemari, sofa, dipan, dan set makan 4–8 minggu agar sambungan dan lapisan doff kering sempurna.',
      },
      {
        q: 'Bisa kirim ke luar Jabodetabek dan luar Jawa?',
        a: 'Bisa. Semua unit dibungkus busa tebal dan dipeti kayu, lalu dikirim pakai truk ekspedisi mebel Jepara ke seluruh Jawa, Bali, Sumatra, Kalimantan, dan Sulawesi. Kirim nama kecamatan di WA untuk cek ongkir pastinya.',
      },
      {
        q: 'Barang sampai dalam kondisi utuh atau knock-down?',
        a: 'Sebagian besar meja, lemari, nakas, kursi, dan sofa dikirim utuh supaya sambungan kayunya tetap kencang. Dipan besar seperti Asher dikirim knock-down pakai baut baja kuat agar mudah naik lift apartemen dan tangga sempit.',
      },
      {
        q: 'Apakah wajar kalau serat jati sedikit berbeda atau ada mata kayu kecil?',
        a: 'Wajar sekali — justru itu bukti kayu solid asli, bukan laminasi cetak seragam. Warna kayu terang juga perlahan makin hangat seiring pemakaian. Kami kirim foto kayu mentah sebelum cat biar tidak pernah ada kejutan.',
      },
      {
        q: 'Bisa custom ukuran, warna kayu, atau kain sofa?',
        a: 'Bisa. Semua model katalog bisa pilih salah satu dari 7 warna kayu, ukurannya ikut dinding rumahmu, dan kain jok bebas pilih bouclé, linen, velvet, kanvas, atau matte vegan leather.',
      },
      {
        q: 'Garansi 1 tahun mencakup apa saja?',
        a: 'Garansi 1 tahun mencakup kekuatan sambungan kayu, perubahan bentuk kayu yang ekstrem, dan hardware pada pemakaian indoor normal.',
      },
    ],
  },
}
