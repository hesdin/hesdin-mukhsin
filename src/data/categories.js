// Kategori blog. `slug` dipakai di front-matter artikel (category: "...") dan URL /blog/kategori/<slug>.
export const categories = [
  {
    slug: 'teknologi-sehari-hari',
    labels: { id: 'Teknologi Sehari-hari', en: 'Everyday Tech' },
    desc: {
      id: 'Penjelasan tren dan istilah teknologi dengan bahasa yang mudah dipahami.',
      en: 'Tech trends and terms explained in plain language.',
    },
  },
  {
    slug: 'keamanan-digital',
    labels: { id: 'Keamanan Digital', en: 'Digital Security' },
    desc: {
      id: 'Cara menjaga data, akun, dan uang Anda tetap aman di dunia digital.',
      en: 'How to keep your data, accounts, and money safe online.',
    },
  },
  {
    slug: 'tips-panduan',
    labels: { id: 'Tips & Panduan', en: 'Tips & Guides' },
    desc: {
      id: 'Langkah-langkah praktis yang bisa langsung Anda coba.',
      en: 'Practical steps you can try right away.',
    },
  },
  {
    slug: 'bisnis-umkm',
    labels: { id: 'Bisnis & UMKM Digital', en: 'Business & SMEs' },
    desc: {
      id: 'Untuk pemilik usaha, UMKM, dan instansi yang ingin go digital.',
      en: 'For business owners, small businesses, and offices going digital.',
    },
  },
  {
    slug: 'website-aplikasi',
    labels: { id: 'Website & Aplikasi', en: 'Websites & Apps' },
    desc: {
      id: 'Seputar membuat website, aplikasi, dan sistem, dijelaskan tanpa istilah rumit.',
      en: 'Building websites, apps, and systems, explained without the jargon.',
    },
  },
  {
    slug: 'studi-kasus',
    labels: { id: 'Studi Kasus', en: 'Case Studies' },
    desc: {
      id: 'Cerita nyata dari proyek yang sudah saya kerjakan.',
      en: 'Real stories from projects I have built.',
    },
  },
];

export const categorySlugs = categories.map((c) => c.slug);
export const getCategory = (slug) => categories.find((c) => c.slug === slug);
