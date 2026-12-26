/** Bahasa Indonesia. This file defines the shape that en.ts must follow. */
const id = {
  lang: 'id-ID',
  seo: {
    title: 'Corniche Indonesia | Pakaian Wanita dengan Bahan Lokal Pilihan',
    description:
      'Corniche adalah brand fashion wanita lokal. Temukan pakaian wanita Indonesia yang nyaman untuk setiap hari, dari baju wanita bahan katun hingga tunik dan dress.',
    ogLocale: 'id_ID',
    imageAlt: 'Logo Corniche di samping model yang memakai dress panjang bergaris merah muda',
  },
  a11y: {
    skip: 'Langsung ke konten',
    home: 'Corniche, ke awal halaman',
    mainNav: 'Navigasi utama',
    footerNav: 'Navigasi footer',
    language: 'Pilih bahasa',
    openMenu: 'Buka menu',
    closeMenu: 'Tutup menu',
    newTab: '(buka di tab baru)',
    gallery: 'Galeri lookbook, geser ke samping untuk melihat foto lain',
    previous: 'Foto sebelumnya',
    next: 'Foto berikutnya',
  },
  nav: {
    home: 'Beranda',
    collections: 'Koleksi',
    story: 'Tentang Kami',
    stores: 'Lokasi Toko',
    shop: 'Belanja di Shopee',
  },
  hero: {
    titleLines: ['Nyaman dipakai,', 'hari demi hari.'],
    text: 'Pakaian wanita dari bahan lokal pilihan.',
    explore: 'Jelajahi Koleksi',
  },
  collections: {
    title: 'Potongan longgar, warna lembut.',
    items: {
      dress: 'Dress',
      blouse: 'Blus',
      tunic: 'Tunik',
      skirt: 'Rok',
      casual: 'Kasual',
    },
    itemLink: 'Lihat produk di Shopee',
    cta: 'Lihat semua di Shopee',
  },
  story: {
    title: 'Dari Indonesia, untuk setiap harimu.',
    text: 'Baju yang enak dipakai dari pagi sampai malam. Bahannya dari Indonesia, potongannya leluasa, dan desainnya sederhana, jadi bisa kamu pakai bertahun-tahun.',
  },
  materials: {
    title: 'Kain pilihan, nyaman seharian.',
    items: [
      '100% Bahan Lokal',
      'Katun Berkualitas',
      'Kenyamanan Sehari-hari',
      'Dirancang untuk Tahan Lama',
    ],
  },
  lookbook: {
    title: 'Satu lemari, banyak padanan.',
    cta: 'Temukan padananmu di Shopee',
  },
  stores: {
    title: 'Temukan Corniche',
    onlineTitle: 'Belanja online',
    onlineText: 'Toko resmi kami: corniche173.',
    offlineTitle: 'Kunjungi gerai',
    offlineText: 'Di gerai Matahari dan Yogya tertentu. Ketersediaan produk dapat berbeda di setiap gerai.',
    matahari: 'Cari gerai Matahari',
    yogya: 'Cari gerai Yogya',
  },
  social: {
    title: 'Ikuti Corniche',
    instagram: 'Ikuti di Instagram',
    tiktok: 'Ikuti di TikTok',
  },
  footer: {
    text: 'Pakaian wanita dari Indonesia.',
    explore: 'Jelajahi',
    shop: 'Belanja',
    follow: 'Ikuti kami',
    shopee: 'Shopee',
    matahari: 'Lokasi Matahari',
    yogya: 'Lokasi Yogya',
    rights: 'Hak cipta dilindungi.',
  },
  /** One description for each file in src/assets/photos. */
  photos: {
    'striped-dress-closeup':
      'Model memakai dress panjang bergaris merah muda dengan kancing depan, satu tangan memegang sisi rok',
    'striped-dress-front':
      'Dress panjang bergaris merah muda dengan kancing depan, tampak depan, satu tangan di saku',
    'striped-dress-open':
      'Dress bergaris merah muda dipakai dengan kancing bawah terbuka di atas celana putih',
    'striped-dress-side': 'Dress panjang bergaris merah muda dengan saku samping dan celana putih',
    'plaid-blouse-front':
      'Blus kotak-kotak merah muda berlengan panjang dengan celana putih, tampak depan',
    'plaid-blouse-turn': 'Blus kotak-kotak merah muda dan celana putih, model menoleh ke kamera',
    'plaid-blouse-profile': 'Blus kotak-kotak merah muda dan celana putih, tampak samping',
    'plaid-tunic-front':
      'Tunik kemeja kotak-kotak merah muda dan abu-abu dengan celana krem, tampak depan',
    'plaid-tunic-hair': 'Tunik kemeja kotak-kotak dengan celana krem, model menyentuh rambutnya',
    'plaid-tunic-pose': 'Tunik kemeja kotak-kotak dengan celana krem, satu tangan di pinggang',
    'plaid-tunic-side': 'Tunik kemeja kotak-kotak dengan belahan samping dan celana krem',
    'plaid-skirt-pose':
      'Atasan polos merah muda kecokelatan dengan rok panjang kotak-kotak, satu tangan di pinggang',
    'plaid-skirt-side': 'Atasan polos berlengan panjang dengan rok panjang kotak-kotak berkancing',
    'plaid-skirt-turn': 'Atasan polos dan rok panjang kotak-kotak dengan tepi lebar berkerut',
    'sweatshirt-closeup':
      'Model memakai sweatshirt putih dengan sweatshirt hitam yang disampirkan di bahu',
    'sweatshirt-denim-front':
      'Sweatshirt putih, sweatshirt hitam di bahu, dan celana denim lebar, tampak depan',
    'sweatshirt-denim-walk':
      'Sweatshirt putih dan celana denim lebar, model melihat ke samping dengan satu kaki ditekuk',
    'sweatshirt-denim-side': 'Sweatshirt putih dan celana denim lebar, tangan di belakang badan',
  },
  /** Fabric close-ups in the materials section, in the same order as its items. */
  details: [
    'Detail kancing dan jahitan pinggang pada kain bergaris merah muda',
    'Detail saku dada yang dipotong serong pada kemeja kotak-kotak',
    'Detail bahu sweatshirt putih dengan emblem logam kecil',
    'Detail kancing dan sambungan kerutan pada rok kotak-kotak',
  ],
};

export type Copy = typeof id;
export type PhotoKey = keyof Copy['photos'];
export default id;
