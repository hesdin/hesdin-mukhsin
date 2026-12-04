const socialLinks = [
  { name: "Dribbble", href: "#", icon: "dribbble" },
  { name: "GitHub", href: "https://github.com/hesdin/", icon: "github" },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/hesdin-mukhsin/",
    icon: "linkedin",
  },
  { name: "Twitter", href: "https://x.com/edinmukhsin", icon: "twitter" },
];

const contactDetails = [
  { label: "Email", value: "hesdinmukhsin@gmail.com" },
  { label: "Phone", value: "+62 853-9873-7159" },
  { label: "Address", value: "Makassar . Indonesia" },
];

export const content = {
  en: {
    navLinks: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/#services" },
      { label: "My Work", href: "/#projects" },
      { label: "Blog", href: "/blog" },
      { label: "About", href: "/#about" },
    ],
    contactButton: "Contact",
    hero: {
      location: "Makassar, Indonesia",
      headline: "Hi, I'm Hesdin. I build websites and apps for you.",
      description:
        "Need a website, an app, or a system for your business, government office, organization, school, or personal project? I do the work myself, so you talk directly to the person building it, from the first idea until it is ready to use.",
      ctaPrimary: "Chat With Me",
      ctaSecondary: "See My Work",
      techLabel: "What I can build for you",
      freelanceBadge: "Available for new projects",
      freelanceDescription:
        "I work online, so wherever you are is fine. Tell me what you need, even in rough words, and we will figure out the right solution together.",
      hireMe: "Contact Me",
      since: "Since",
      card: { role: "Freelance Web Developer", status: "Open for new projects", statuses: ["Open for new projects", "Happy to chat first", "Working online from Makassar"] },
    },
    techStack: [
      { name: "Website" },
      { name: "Digital System" },
      { name: "Mobile App" },
      { name: "Ordering System" },
      { name: "Stock Management" },
      { name: "Automatic Reports" },
      { name: "Admin Pages" },
      { name: "Online Payment" },
      { name: "WhatsApp Integration" },
      { name: "Consultation" },
    ],
    services: {
      title: "How I Can Help You",
      description:
        "Not sure what you need? That is fine. These are the four main things I can help you with.",
      cta: "Ask Me",
      items: [
        {
          title: "Websites & Systems for Your Needs",
          description:
            "Still using Excel, paper notes, or chat groups to get work done? I build a website or system that fits the way you work, whether for a business, a government office, or an organization: orders, stock, reports, service requests, or data records.",
          icon: "frontend",
        },
        {
          title: "Fast & Safe Behind the Scenes",
          description:
            "Keeps your app from getting slow or crashing when many people use it, protects your data, and connects it with other tools such as online payment or WhatsApp.",
          icon: "backend",
        },
        {
          title: "Phone Apps (Android & iPhone)",
          description:
            "One app that works on both Android and iPhone, so it costs less. Easy to use, smooth, and simple to extend later.",
          icon: "design",
        },
        {
          title: "Consultation: Not Sure Where to Start?",
          description:
            "Let us talk first. I review the website or system you have now and recommend the most suitable next step, without confusing technical terms.",
          icon: "performance",
        },
      ],
    },
    projects: {
      title: "Some of My Work",
      featuredCta: "View demo →",
      items: [
        {
          title: "SmartSchool Disdik Sulsel",
          description:
            "A question bank and online exam app for SmartSchool, a program of the South Sulawesi Provincial Education Office. Teachers write and manage questions, including math formulas and imports from Word, and build practice packages. Students take them online and get their score, ranking, and answer explanations. Teachers can also upload live lesson materials for the studio operator.",
          image: "/images/projects/smartschool.webp",
          link: "https://app-smartschooldisdik.sulselprov.go.id",
          tags: ["Government", "Education", "Online Exam"],
        },
        {
          title: "WZCRM Memberships",
          description:
            "A system for a restaurant chain. Customers can order and collect member points, and dozens of branches run on one single system.",
          image: "/images/projects/wizzmie.webp",
          link: "https://wizzmiecms.devta.id/login",
          tags: ["Restaurant", "Membership", "Ordering"],
        },
        {
          title: "naabsid",
          description:
            "An online fashion store for women. Customers can browse the collection, add items to the cart, pay online, and track their orders. The shop owner manages orders and stock from one admin page.",
          image: "/images/projects/naabsid.webp",
          link: "https://naabs.id",
          tags: ["Online Store", "Fashion", "Online Payment"],
        },
        {
          title: "Frame Update",
          description:
            "An online news website with the latest news, popular topics, and polls. Readers can search, save articles, and receive notifications.",
          image: "/images/projects/frameupdate.webp",
          link: "https://frameupdate.cloud/",
          tags: ["News", "Media", "Readers"],
        },
        {
          title: "Marketplace UMKM",
          description:
            "An online market that connects small businesses and shops with business buyers. It has a product catalog, promos, direct chat, and online payment.",
          image: "/images/projects/marketplace.webp",
          link: "https://pkksulselmart.store/",
          tags: ["Online Store", "Buy & Sell", "Small Business"],
        },
      ],
    },
    gallery: {
      title: "Design Examples",
      counter: "1/4",
      cta: "Learn more →",
      items: [
        {
          title: "Checkout",
          description:
            "A clean payment page for an online store, so buyers feel confident finishing their order.",
          image: "/images/gallery/flower-shop.webp",
        },
        {
          title: "Admin Panel",
          description:
            "A page for managing content and events quickly, no technical skills needed.",
          image: "/images/gallery/cms-wizzmie.webp",
        },
        {
          title: "Umrah Haji",
          description:
            "A promotion page for Umrah & Hajj services with clear packages, schedules, and how to book.",
          image: "/images/gallery/hajj-umrah.webp",
        },
        {
          title: "Mobile UI",
          description:
            "An example of a phone app that is easy to understand and quick to use.",
          image: "/images/gallery/mobile-ui.webp",
        },
      ],
    },
    about: {
      title: "About Me",
      subtitle: "Freelance web developer from Makassar.",
      paragraphs: [
        "Hi, I'm Hesdin, a freelance web developer from Makassar. I help business owners, government offices, organizations, and individuals turn manual work into something digital that is tidy, safe, and easy to use.",
        "I work remotely and keep you updated in plain language, so you always know what I am doing and never have to guess.",
      ],
      stepsTitle: "How we work together",
      steps: [
        { title: "Talk", desc: "Tell me what you need in everyday words." },
        { title: "Design", desc: "I show a plan and a rough look before building." },
        { title: "Build", desc: "I build it and update you along the way." },
        { title: "Launch", desc: "You get a working result, plus help after it goes live." },
      ],
      ctaSecondary: "Contact Me",
    },
    faq: {
      title: "Common Questions",
      subtitle: "Short, simple answers before we start working together.",
      items: [
        {
          question: "I don't understand technology. Can we still work together?",
          answer:
            "Of course. Just tell me about your problem or what you need, in everyday words. I take care of the technical side and explain it in a way that is easy to follow.",
        },
        {
          question: "What is the difference between a website and an app?",
          answer:
            "A website opens in a browser (Chrome, Safari) and suits a profile site, an information page, a catalog, or an online store. A phone app is installed from the Play Store or App Store and suits things your customers use often. If you are unsure, we first decide which one fits best and costs less.",
        },
        {
          question: "How much does it cost and how long does it take?",
          answer:
            "It depends on the features you need. See the packages above for starting prices and typical timelines. Tell me what you need and I will give you a clear estimate.",
        },
        {
          question: "How does the process work from start to finish?",
          answer:
            "First you tell me what you need. Then I send a proposal, a schedule, and a sample design. I build it step by step and you can see progress along the way. Once you approve, it goes live and I help you until you are comfortable using it.",
        },
        {
          question: "Can you fix or extend a system I already have?",
          answer:
            "Yes. If your website or system is slow, messy, or missing features, I can improve or extend it without disturbing your daily operations.",
        },
        {
          question: "What if something goes wrong after it is finished?",
          answer:
            "Several packages already include a maintenance period, which means I fix problems that appear. After that you can add monthly maintenance if you want ongoing support.",
        },
      ],
    },
    contact: {
      label: "Contact me",
      whatsappCta: "Chat on WhatsApp",
      whatsappText: "Hello Hesdin, I would like to discuss a project.",
      title: "Let's talk about your idea",
      description:
        "Tell me what you need, even if it is still a rough idea. I will reply with suggestions, an estimated time, and the next steps.",
      form: {
        fullName: "Full name",
        email: "Email address",
        phone: "WhatsApp number",
        subject: "I'm interested in",
        subjectPlaceholder: "Choose a topic",
        subjectOptions: [
          "A website (business, office, organization, or personal)",
          "An online store",
          "A system for daily operations (orders, stock, reports)",
          "A phone app (Android & iPhone)",
          "Fixing or extending my current system",
          "Not sure yet, I need advice",
        ],
        message: "Tell me what you need",
        cta: "Send Message",
      },
    },
    socialLinks,
    contactDetails,
    footer: {
      brand: "Hesdin Mukhsin",
      description:
        "Hesdin, a freelance web developer who builds websites, apps, and systems for whatever you need.",
      contactTitle: "Contact me",
      menuTitle: "Menu",
      copyright:
        "Copyright © 2026 Hesdin - All rights reserved || Designed By: Hesdin",
    },
    blog: {
      title: "Blog",
      subtitle: "Simple tips for anyone who needs a website, an app, or a digital system.",
      backLink: "← Back to Blog",
      shareTitle: "Share this article",
      shareButton: "Share",
      copied: "Copied!",
      codeCopied: "Copied!",
      allCategories: "All",
      empty: "No articles in this category yet. Check back soon.",
      relatedTitle: "Keep reading",
      readMore: "Read",
      ctaTitle: "Need help with your own project?",
      ctaText: "Tell me what you need in everyday words. No jargon, no pressure.",
      ctaButton: "Chat on WhatsApp",
      ctaMessage: "Hello Hesdin, I just read \"{title}\" and would like to discuss.",
    },
  },
  id: {
    navLinks: [
      { label: "Beranda", href: "/" },
      { label: "Layanan", href: "/#services" },
      { label: "Hasil Kerja", href: "/#projects" },
      { label: "Blog", href: "/blog" },
      { label: "Tentang", href: "/#about" },
    ],
    contactButton: "Hubungi",
    hero: {
      location: "Makassar, Indonesia",
      headline: "Halo, saya Hesdin. Saya bantu bikin website dan aplikasi sesuai kebutuhan Anda.",
      description:
        "Butuh website, aplikasi, atau sistem untuk usaha, instansi pemerintahan, organisasi, sekolah, atau keperluan pribadi? Saya kerjakan sendiri, jadi Anda bicara langsung dengan orang yang membuatnya, dari ide pertama sampai siap dipakai.",
      ctaPrimary: "Chat Saya",
      ctaSecondary: "Lihat Hasil Kerja",
      techLabel: "Yang bisa saya buatkan",
      freelanceBadge: "Terima project baru",
      freelanceDescription:
        "Saya kerja online, jadi Anda di mana pun tidak masalah. Ceritakan saja kebutuhan Anda dengan bahasa sehari-hari, nanti kita cari solusinya bersama.",
      hireMe: "Hubungi Saya",
      since: "Sejak",
      card: { role: "Freelance Web Developer", status: "Terima project baru", statuses: ["Terima project baru", "Siap diajak diskusi", "Kerja online dari Makassar"] },
    },
    techStack: [
      { name: "Website" },
      { name: "Sistem Digital" },
      { name: "Aplikasi Mobile" },
      { name: "Sistem Pemesanan" },
      { name: "Manajemen Stok" },
      { name: "Laporan Otomatis" },
      { name: "Halaman Admin" },
      { name: "Pembayaran Online" },
      { name: "Integrasi WhatsApp" },
      { name: "Konsultasi" },
    ],
    services: {
      title: "Apa yang Bisa Saya Bantu",
      description:
        "Belum tahu butuh apa? Tidak masalah. Ini empat hal utama yang bisa saya bantu.",
      cta: "Tanya Saya",
      items: [
        {
          title: "Website & Sistem sesuai Kebutuhan Anda",
          description:
            "Masih pakai Excel, catatan kertas, atau grup chat untuk mengurus pekerjaan? Saya buatkan website atau sistem yang cocok dengan cara kerja Anda, baik untuk bisnis, instansi pemerintahan, maupun organisasi: pesanan, stok, laporan, layanan masyarakat, atau pendataan.",
          icon: "frontend",
        },
        {
          title: "Cepat & Aman di Balik Layar",
          description:
            "Agar aplikasi Anda tidak lemot atau error saat banyak yang memakai, datanya terlindungi, dan bisa terhubung dengan alat lain seperti pembayaran online atau WhatsApp.",
          icon: "backend",
        },
        {
          title: "Aplikasi Mobile (Android & iPhone)",
          description:
            "Satu aplikasi yang bisa dipakai di Android dan iPhone sekaligus, jadi biayanya lebih hemat. Mudah dipakai, lancar, dan gampang dikembangkan nanti.",
          icon: "design",
        },
        {
          title: "Konsultasi: Bingung Mulai dari Mana?",
          description:
            "Kita ngobrol dulu. Saya cek website atau sistem Anda yang sekarang, lalu sarankan langkah berikutnya yang paling tepat, tanpa istilah teknis yang membingungkan.",
          icon: "performance",
        },
      ],
    },
    projects: {
      title: "Beberapa Hasil Kerja Saya",
      featuredCta: "Lihat demo →",
      items: [
        {
          title: "SmartSchool Disdik Sulsel",
          description:
            "Aplikasi bank soal dan ujian online untuk SmartSchool, program Dinas Pendidikan Provinsi Sulawesi Selatan. Guru menulis dan mengelola soal, termasuk rumus matematika dan impor dari Word, lalu menyusun paket latihan. Siswa mengerjakannya secara online dan mendapat nilai, peringkat, serta pembahasan. Guru juga bisa mengunggah materi Live untuk operator studio.",
          image: "/images/projects/smartschool.webp",
          link: "https://app-smartschooldisdik.sulselprov.go.id",
          tags: ["Pemerintahan", "Pendidikan", "Ujian Online"],
        },
        {
          title: "WZCRM Memberships",
          description:
            "Sistem untuk jaringan restoran. Pelanggan bisa memesan dan mengumpulkan poin member, dan puluhan cabang berjalan dalam satu sistem.",
          image: "/images/projects/wizzmie.webp",
          link: "https://wizzmiecms.devta.id/login",
          tags: ["Restoran", "Member", "Pemesanan"],
        },
        {
          title: "naabsid",
          description:
            "Toko online fashion wanita. Pelanggan bisa melihat koleksi, memasukkan ke keranjang, membayar online, dan memantau pesanannya. Pemilik toko mengelola pesanan dan stok dari satu halaman admin.",
          image: "/images/projects/naabsid.webp",
          link: "https://naabs.id",
          tags: ["Toko Online", "Fashion", "Pembayaran Online"],
        },
        {
          title: "Frame Update",
          description:
            "Situs berita online dengan berita terbaru, topik populer, dan polling. Pembaca bisa mencari, menyimpan artikel, dan menerima notifikasi.",
          image: "/images/projects/frameupdate.webp",
          link: "https://frameupdate.cloud/",
          tags: ["Berita", "Media", "Pembaca"],
        },
        {
          title: "Marketplace UMKM",
          description:
            "Pasar online yang menghubungkan UMKM dan toko dengan pembeli bisnis. Ada katalog produk, promo, chat langsung, dan pembayaran online.",
          image: "/images/projects/marketplace.webp",
          link: "https://pkksulselmart.store/",
          tags: ["Toko Online", "Jual Beli", "UMKM"],
        },
      ],
    },
    gallery: {
      title: "Contoh Desain",
      counter: "1/4",
      cta: "",
      items: [
        {
          title: "Checkout",
          description:
            "Halaman pembayaran toko online yang rapi, supaya pembeli yakin menyelesaikan pesanannya.",
          image: "/images/gallery/flower-shop.webp",
        },
        {
          title: "Admin Panel",
          description:
            "Halaman untuk mengelola konten dan acara dengan cepat, tanpa perlu keahlian teknis.",
          image: "/images/gallery/cms-wizzmie.webp",
        },
        {
          title: "Umrah Haji",
          description:
            "Halaman promosi layanan Umrah & Haji dengan paket, jadwal, dan cara pemesanan yang jelas.",
          image: "/images/gallery/hajj-umrah.webp",
        },
        {
          title: "Mobile UI",
          description:
            "Contoh tampilan aplikasi mobile yang mudah dipahami dan cepat dipakai.",
          image: "/images/gallery/mobile-ui.webp",
        },
      ],
    },
    about: {
      title: "Tentang Saya",
      subtitle: "Freelance web developer dari Makassar.",
      paragraphs: [
        "Halo, saya Hesdin, freelance web developer dari Makassar. Saya membantu pemilik usaha, instansi pemerintahan, organisasi, dan perorangan mengubah pekerjaan manual menjadi sesuatu yang digital, rapi, aman, dan mudah dipakai.",
        "Saya bekerja jarak jauh (remote) dan rutin memberi kabar dengan bahasa yang mudah dipahami, jadi Anda selalu tahu apa yang sedang saya kerjakan dan tidak perlu menebak-nebak.",
      ],
      stepsTitle: "Cara kita bekerja sama",
      steps: [
        { title: "Ngobrol", desc: "Ceritakan kebutuhan Anda dengan bahasa sehari-hari." },
        { title: "Rancang", desc: "Saya tunjukkan rencana dan gambaran tampilan sebelum dibuat." },
        { title: "Bangun", desc: "Saya kerjakan dan rutin memberi kabar perkembangannya." },
        { title: "Rilis", desc: "Hasil siap dipakai, dan saya bantu setelah online." },
      ],
      ctaSecondary: "Hubungi Saya",
    },
    faq: {
      title: "Pertanyaan Umum",
      subtitle: "Jawaban singkat dan sederhana sebelum kita mulai bekerja sama.",
      items: [
        {
          question: "Saya tidak paham teknologi, apa tetap bisa bekerja sama?",
          answer:
            "Tentu bisa. Anda cukup ceritakan masalah atau kebutuhan Anda dengan bahasa sehari-hari. Urusan teknis saya yang atur, dan saya jelaskan dengan cara yang mudah diikuti.",
        },
        {
          question: "Apa bedanya website dan aplikasi?",
          answer:
            "Website dibuka lewat browser (Chrome, Safari) dan cocok untuk profil, halaman informasi, katalog, atau toko online. Aplikasi Mobile dipasang dari Play Store atau App Store dan cocok untuk hal yang sering dipakai pelanggan. Kalau masih bingung, kita bahas dulu mana yang paling pas dan paling hemat.",
        },
        {
          question: "Berapa biaya dan berapa lama pengerjaannya?",
          answer:
            "Tergantung fitur yang dibutuhkan. Lihat paket di atas untuk harga mulai dari dan perkiraan waktunya. Ceritakan kebutuhan Anda, nanti saya berikan perkiraan yang jelas.",
        },
        {
          question: "Bagaimana prosesnya dari awal sampai jadi?",
          answer:
            "Pertama Anda ceritakan kebutuhan. Lalu saya kirim penawaran, jadwal, dan contoh rancangan. Saya kerjakan bertahap dan Anda bisa melihat perkembangannya. Setelah Anda setuju, hasilnya diluncurkan dan saya bantu sampai Anda lancar memakainya.",
        },
        {
          question: "Bisa memperbaiki atau mengembangkan sistem yang sudah ada?",
          answer:
            "Bisa. Kalau website atau sistem Anda lambat, berantakan, atau kurang lengkap, saya bisa memperbaiki atau mengembangkannya tanpa mengganggu kegiatan operasional Anda.",
        },
        {
          question: "Bagaimana kalau ada masalah setelah selesai?",
          answer:
            "Beberapa paket sudah termasuk masa pemeliharaan (maintenance), artinya saya perbaiki jika ada masalah. Setelah itu Anda bisa menambah maintenance bulanan kalau ingin didampingi terus.",
        },
      ],
    },
    contact: {
      label: "Hubungi saya",
      whatsappCta: "Chat via WhatsApp",
      whatsappText: "Halo Hesdin, saya ingin berdiskusi tentang project.",
      title: "Mari bahas ide Anda",
      description:
        "Ceritakan kebutuhan Anda, walaupun masih berupa ide kasar. Saya akan balas dengan saran, perkiraan waktu, dan langkah selanjutnya.",
      form: {
        fullName: "Nama lengkap",
        email: "Alamat email",
        phone: "Nomor WhatsApp",
        subject: "Saya tertarik dengan",
        subjectPlaceholder: "Pilih topik",
        subjectOptions: [
          "Website (usaha, instansi, organisasi, atau pribadi)",
          "Toko online",
          "Sistem untuk operasional (pesanan, stok, laporan)",
          "Aplikasi Mobile (Android & iPhone)",
          "Memperbaiki atau mengembangkan sistem yang sudah ada",
          "Belum tahu, butuh saran",
        ],
        message: "Ceritakan kebutuhan Anda",
        cta: "Kirim Pesan",
      },
    },
    socialLinks,
    contactDetails,
    footer: {
      brand: "Hesdin Mukhsin",
      description:
        "Hesdin, freelance web developer yang membuatkan website, aplikasi, dan sistem sesuai kebutuhan Anda.",
      contactTitle: "Hubungi saya",
      menuTitle: "Menu",
      copyright:
        "Copyright © 2026 Hesdin - All rights reserved || Designed By: Hesdin",
    },
    blog: {
      title: "Blog",
      subtitle: "Tips sederhana untuk siapa saja yang butuh website, aplikasi, atau sistem digital.",
      backLink: "← Kembali ke Blog",
      shareTitle: "Bagikan artikel ini",
      shareButton: "Bagikan",
      copied: "Tersalin!",
      codeCopied: "Tersalin!",
      allCategories: "Semua",
      empty: "Belum ada artikel di kategori ini. Segera hadir.",
      relatedTitle: "Baca juga",
      readMore: "Baca",
      ctaTitle: "Butuh bantuan untuk proyek Anda sendiri?",
      ctaText: "Ceritakan kebutuhan Anda dengan bahasa sehari-hari. Tanpa istilah rumit, tanpa paksaan.",
      ctaButton: "Chat via WhatsApp",
      ctaMessage: "Halo Hesdin, saya baru membaca \"{title}\" dan ingin berdiskusi.",
    },
  },
};
