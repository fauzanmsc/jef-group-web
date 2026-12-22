export const agency = "juara.agency@jefgroup.id",
  business = "juara.business@jefgroup.id";

export const map =
  "https://www.google.com/maps/search/?api=1&query=JEF+Group+Agency+Depok&query_place_id=ChIJZ-2nWQDpaS4R85hi7oCrZ58";

export const company = {
  name: "PT. Juara Entertainment Film",
  brand: "JEF Group",
  location: "Sawangan, Depok, Jawa Barat",
  hours: "Senin – Jumat, 09.00 – 18.00 WIB",
  tagline:
    "Ekosistem Creator Network TikTok LIVE, Social Commerce, dan Creative Studio.",
  vision:
    "Menjadi ekosistem kreator dan studio kreatif pilihan utama di Indonesia yang mendorong pertumbuhan talenta secara berkelanjutan sekaligus menghadirkan dampak bisnis nyata bagi brand.",
  missions: [
    "Mendampingi kreator TikTok LIVE membangun format siaran yang konsisten, interaktif, dan bernilai jangka panjang.",
    "Menghubungkan kreator afiliasi dan seller melalui ekosistem JEF Social Commerce (JSC) yang transparan dan terarah.",
    "Memproduksi materi visual, video pendek, dan aset kampanye digital yang relevan dengan ritme audiens masa kini.",
    "Membangun kemitraan strategis bersama brand, seller, dan sub-agency dengan standar operasional yang jelas.",
  ],
  values: [
    {
      title: "Konsistensi",
      desc: "Pertumbuhan di panggung LIVE lahir dari ritme siaran yang terjaga dan perbaikan bertahap di setiap sesi.",
    },
    {
      title: "Kolaborasi",
      desc: "Kreator, tim agency, studio, dan brand bergerak sebagai satu ekosistem untuk hasil yang saling menguatkan.",
    },
    {
      title: "Berbasis Evaluasi",
      desc: "Setiap program ditinjau dari retensi penonton, kualitas interaksi, dan relevansi konten agar arah pengembangan jelas.",
    },
    {
      title: "Autentisitas",
      desc: "Setiap kreator memiliki karakter unik. Kami menjaga ruang kreatif agar tetap jujur dan dekat dengan audiens.",
    },
  ],
  divisions: [
    {
      name: "Agency & Talent",
      desc: "Mengelola jaringan FAMES & TEMA Agency, onboarding kreator LIVE, jadwal, serta pendampingan rutin.",
    },
    {
      name: "JEF Social Commerce (JSC)",
      desc: "Menghubungkan kreator afiliasi dengan seller TikTok Shop melalui kurasi produk dan brief konten.",
    },
    {
      name: "Creative Studio",
      desc: "Konsep kreatif, penulisan naskah, produksi video, penyuntingan, dan pengembangan identitas visual kampanye.",
    },
    {
      name: "Business Development & KOL",
      desc: "Konsultasi strategi kampanye brand, pemilihan profil KOL, pengelolaan jadwal tayang, dan pelaporan.",
    },
    {
      name: "Human Capital",
      desc: "Rekrutmen talenta internal, pengembangan budaya kerja, dan penguatan kapabilitas lintas divisi.",
    },
    {
      name: "Finance, Purchasing & GA",
      desc: "Mendukung kelancaran operasional studio, administrasi kemitraan, dan tata kelola perusahaan.",
    },
  ],
};

export const highlights = [
  {
    value: "4 Pilar",
    label: "Layanan Terpadu",
    detail: "TikTok LIVE, Shop, Studio & KOL",
  },
  {
    value: "2 Agency",
    label: "Jaringan Creator LIVE",
    detail: "FAMES & TEMA Agency",
  },
  {
    value: "1-on-1",
    label: "Pendampingan Aktif",
    detail: "Evaluasi format & interaksi rutin",
  },
  {
    value: "End-to-End",
    label: "Produksi & Kampanye",
    detail: "Dari konsep, siaran hingga laporan",
  },
];

export type Service = {
  slug: string;
  title: string;
  tag: string;
  desc: string;
  longDesc: string;
  forWhom: string[];
  deliverables: string[];
  steps: string[];
  question: string;
  answer: string;
  faqs: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: "creator-network",
    title: "Creator Network",
    tag: "TikTok LIVE",
    desc: "Bangun komunitas loyal lewat siaran TikTok LIVE yang terarah dan konsisten.",
    longDesc:
      "Program pendampingan kreator TikTok LIVE di bawah jaringan FAMES & TEMA Agency. Dirancang agar kreator memiliki arah format, jam tayang yang terjaga, interaksi panggung yang kuat, serta akses ke event komunitas.",
    forWhom: [
      "Kreator pemula yang ingin mulai siaran LIVE dengan struktur yang jelas",
      "Kreator aktif yang ingin menaikkan retensi penonton dan kualitas interaksi",
      "Komunitas dan sub-agency yang membutuhkan sistem operasional terstruktur",
    ],
    deliverables: [
      "Orientasi format siaran, pembuka interaktif, dan ritme jadwal LIVE",
      "Pendampingan PIC unit serta evaluasi performa berkala",
      "Akses program kompetisi, battle kreator, dan event komunitas JEF",
      "Dukungan koordinasi kendala operasional akun LIVE",
    ],
    steps: [
      "Tentukan topik yang dekat dengan audiens dan ritme siaran yang realistis untuk dijaga.",
      "Susun alur pembuka, sesi interaksi utama, dan penutup bersama tim agency.",
      "Tinjau hasil siaran secara berkala dan pilih satu fokus perbaikan di sesi berikutnya.",
    ],
    question: "Belum pernah LIVE sebelumnya?",
    answer:
      "Kamu tetap bisa mendaftar dan berkonsultasi. Tim agency akan menjelaskan persyaratan, format yang cocok, dan tahapan pendampingan awal.",
    faqs: [
      {
        q: "Belum pernah LIVE sebelumnya, apakah bisa bergabung?",
        a: "Kamu tetap bisa mendaftar dan berkonsultasi. Tim agency akan menjelaskan persyaratan, format yang cocok, dan tahapan pendampingan awal.",
      },
      {
        q: "Apa perbedaan FAMES dan TEMA Agency?",
        a: "Keduanya merupakan unit jaringan TikTok LIVE di bawah JEF Group dengan pendampingan terstruktur. Tim akan membantu merekomendasikan unit yang paling selaras dengan gaya konten dan jadwalmu.",
      },
      {
        q: "Bagaimana jika saya sudah bergabung di agency lain?",
        a: "Sampaikan status keanggotaan secara jujur saat konsultasi. Tim akan menjelaskan mekanisme dan prosedur yang berlaku sebelum mengambil langkah berikutnya.",
      },
    ],
  },
  {
    slug: "mcn-tap",
    title: "MCN & TAP",
    tag: "TikTok Shop • JSC",
    desc: "Hubungkan kreator afiliasi dan seller untuk mendorong konversi di TikTok Shop.",
    longDesc:
      "JEF Social Commerce (JSC) mempertemukan kreator konten produk dengan brand dan seller TikTok Shop. Fokus pada kecocokan audiens, kualitas demonstrasi produk, serta eksekusi konten afiliasi yang autentik.",
    forWhom: [
      "Kreator yang ingin memonetisasi konten ulasan dan rekomendasi produk",
      "Seller & brand TikTok Shop yang ingin memperluas jaringan kreator afiliasi",
      "Bisnis ritel yang membutuhkan strategi live selling dan video keranjang kuning",
    ],
    deliverables: [
      "Kurasi katalog produk yang selaras dengan profil audiens kreator",
      "Koordinasi brief konten, mekanisme sampel, dan alur publikasi",
      "Pendampingan struktur storytelling produk agar terasa alami dan persuasif",
      "Evaluasi performa konten dan rekomendasi optimasi kampanye berikutnya",
    ],
    steps: [
      "Kreator memilih kategori produk; seller menyampaikan tujuan, keunggulan, dan katalog produk.",
      "Diskusikan kecocokan produk, ketentuan sampel, dan brief konten bersama tim JSC.",
      "Tinjau performa konten dan hasil penjualan yang tersedia untuk menyusun langkah lanjutan.",
    ],
    question: "Bagaimana ketentuan komisi dan sampel produk?",
    answer:
      "Ketentuan komisi dan pengiriman sampel bergantung pada program serta kebijakan masing-masing produk. Semua detail dikonfirmasi bersama JSC sebelum menerima brief.",
    faqs: [
      {
        q: "Bagaimana ketentuan komisi dan sampel produk?",
        a: "Ketentuan komisi dan pengiriman sampel bergantung pada program serta kebijakan masing-masing produk. Semua detail dikonfirmasi bersama JSC sebelum menerima brief.",
      },
      {
        q: "Apakah kreator wajib sudah mengaktifkan fitur afiliasi?",
        a: "Tidak wajib dari awal. Jika belum aktif, kamu tetap bisa mendaftar dan tim JSC akan memberikan panduan tahapan aktivasi.",
      },
      {
        q: "Bisakah seller mengajukan lebih dari satu kategori produk?",
        a: "Bisa. Cantumkan kategori utama dan tujuan kampanye pada brief agar tim dapat memetakan profil kreator yang tepat.",
      },
    ],
  },
  {
    slug: "studio",
    title: "Creative Studio",
    tag: "Marketing & Branding",
    desc: "Ubah pesan brand menjadi video pendek, aset kampanye, dan visual yang memikat.",
    longDesc:
      "Tim Creative Studio JEF Group merancang produksi visual dan video yang dioptimalkan untuk layar vertikal maupun kampanye lintas kanal, mulai dari ideasi konsep, penulisan skrip, produksi studio, hingga pascaproduksi.",
    forWhom: [
      "Brand yang membutuhkan pasokan video pendek (TikTok, Reels, Shorts) secara konsisten",
      "Peluncuran produk baru yang memerlukan identitas visual dan aset publikasi lengkap",
      "Acara komunitas atau kompetisi yang membutuhkan key visual dan materi promosi",
    ],
    deliverables: [
      "Pengembangan konsep kreatif, storyboard, dan naskah video",
      "Produksi visual studio, pencahayaan, dan pengambilan gambar berorientasi mobile",
      "Penyuntingan ritmis, motion graphic ringan, dan penyesuaian rasio kanal tayang",
      "Desain key visual, poster acara, dan kit publikasi digital",
    ],
    steps: [
      "Bagikan tujuan kampanye, karakter brand, referensi visual, dan kanal publikasi.",
      "Sepakati konsep kreatif, naskah, format aset, serta jadwal produksi bersama tim.",
      "Tinjau hasil penyuntingan dan finalisasi seluruh aset sesuai spesifikasi tayang.",
    ],
    question: "Apa yang perlu disiapkan sebelum diskusi produksi?",
    answer:
      "Cukup mulai dari deskripsi produk dan tujuan kampanye. Jika sudah memiliki panduan warna, referensi visual, atau target tanggal tayang, sertakan dalam brief.",
    faqs: [
      {
        q: "Apa yang perlu disiapkan sebelum diskusi produksi?",
        a: "Cukup mulai dari deskripsi produk dan tujuan kampanye. Jika sudah memiliki panduan warna, referensi visual, atau target tanggal tayang, sertakan dalam brief.",
      },
      {
        q: "Apakah bisa memesan paket produksi bulanan untuk media sosial?",
        a: "Ya, ruang lingkup dapat disesuaikan untuk proyek satu kali peluncuran maupun kebutuhan konten rutin bulanan.",
      },
    ],
  },
  {
    slug: "kol",
    title: "KOL Management",
    tag: "Brand Campaign",
    desc: "Jangkau audiens yang tepat melalui kolaborasi terukur bersama kreator pilihan.",
    longDesc:
      "Kami membantu brand merancang dan mengeksekusi kampanye KOL secara end-to-end, mulai dari pemetaan audiens, kurasi gaya penyampaian kreator, penyusunan brief yang efektif, hingga pemantauan tayang dan laporan.",
    forWhom: [
      "Brand yang ingin meningkatkan awareness dan pertimbangan beli di segmen spesifik",
      "Tim pemasaran yang membutuhkan satu pintu koordinasi untuk banyak kreator sekaligus",
      "Peluncuran kampanye musiman yang menuntut ketepatan jadwal dan konsistensi pesan",
    ],
    deliverables: [
      "Rekomendasi daftar kreator berdasarkan kecocokan audiens dan karakter konten",
      "Penyusunan brief kreatif yang menjaga pesan brand tanpa mematikan gaya kreator",
      "Koordinasi jadwal produksi, peninjauan draf, hingga waktu unggah",
      "Rangkuman hasil tayang dan evaluasi pembelajaran kampanye",
    ],
    steps: [
      "Jelaskan profil audiens sasaran, pesan utama, dan tindakan yang diharapkan dari kampanye.",
      "Tinjau kecocokan gaya kreator dengan produk, termasuk cara demonstrasi dan interaksi komentar.",
      "Sepakati konsep konten, jadwal unggahan, serta indikator pelaporan kampanye.",
    ],
    question: "Apakah brand harus sudah punya daftar kreator sendiri?",
    answer:
      "Tidak perlu. Tim BDC akan menyusun rekomendasi kriteria dan daftar kreator yang sesuai dengan karakter produk dan anggaran kampanye Anda.",
    faqs: [
      {
        q: "Apakah brand harus sudah punya daftar kreator sendiri?",
        a: "Tidak perlu. Tim BDC akan menyusun rekomendasi kriteria dan daftar kreator yang sesuai dengan karakter produk dan anggaran kampanye Anda.",
      },
      {
        q: "Apakah kampanye KOL bisa digabungkan dengan TikTok LIVE dan JSC?",
        a: "Sangat bisa. Kombinasi video pendek KOL untuk kesadaran merek dan sesi LIVE untuk konversi sering kali menghasilkan dampak yang lebih utuh.",
      },
    ],
  },
];

export const units: Record<
  string,
  {
    name: string;
    badge: string;
    headline: string;
    summary: string;
    focus: string[];
    benefits: string[];
    criteria: string[];
    ctaPrimary: [string, string];
    ctaSecondary: [string, string];
  }
> = {
  "agency/fames": {
    name: "FAMES Agency",
    badge: "TikTok LIVE Network",
    headline: "Pendampingan terstruktur untuk kreator LIVE bertumbuh konsisten.",
    summary:
      "FAMES Agency merupakan bagian dari jaringan TikTok LIVE JEF Group yang berfokus pada pengembangan talenta siaran langsung, membantu kreator menemukan ciri khas panggung, menjaga ritme tayang, dan membangun komunitas yang aktif.",
    focus: [
      "Pengembangan format hiburan, musik, talkshow, dan interaksi komunitas",
      "Penyusunan jadwal tayang yang realistis dan berkelanjutan",
      "Coaching komunikasi panggung serta penguatan retensi penonton",
    ],
    benefits: [
      "PIC pendamping untuk evaluasi rutin pasca-siaran",
      "Akses ke event internal, turnamen battle, dan kolaborasi antar-kreator",
      "Dukungan koordinasi teknis serta edukasi pedoman komunitas TikTok LIVE",
    ],
    criteria: [
      "Memiliki akun TikTok aktif dan komitmen untuk siaran secara berkala",
      "Terbuka terhadap masukan pengembangan format dan evaluasi bersama tim",
      "Menjaga etika siaran serta mematuhi pedoman komunitas platform",
    ],
    ctaPrimary: ["Gabung via FAMES", "/gabung/live?agency=FAMES"],
    ctaSecondary: ["Pelajari Creator Network", "/bisnis/creator-network"],
  },
  "agency/tema": {
    name: "TEMA Agency",
    badge: "TikTok LIVE Network",
    headline: "Ruang kolaborasi kreatif dan akselerasi panggung TikTok LIVE.",
    summary:
      "TEMA Agency mendampingi kreator dalam jaringan JEF Group dengan penekanan pada kekuatan tema siaran, keunikan persona, dan keterlibatan audiens yang hangat dari sesi ke sesi.",
    focus: [
      "Eksplorasi tema siaran berbasis minat, lifestyle, dan interaksi tematik",
      "Peningkatan kualitas visual, pencahayaan, dan alur percakapan LIVE",
      "Aktivasi program komunitas serta dukungan pengembangan sub-agency",
    ],
    benefits: [
      "Pendampingan konsep tematik agar setiap sesi terasa segar bagi penonton",
      "Sesi tinjauan performa berkala bersama tim Agency JEF",
      "Kesempatan tampil pada program kompetisi dan kolaborasi jaringan JEF",
    ],
    criteria: [
      "Siap membangun tema siaran yang konsisten dan dekat dengan audiens",
      "Memiliki perangkat dasar yang memadai untuk siaran langsung yang jelas",
      "Siap berkolaborasi dalam program komunitas dan evaluasi rutin",
    ],
    ctaPrimary: ["Gabung via TEMA", "/gabung/live?agency=TEMA"],
    ctaSecondary: ["Pelajari Creator Network", "/bisnis/creator-network"],
  },
  jsc: {
    name: "JEF Social Commerce (JSC)",
    badge: "MCN & TAP • TikTok Shop",
    headline: "Jembatan konten produk antara kreator afiliasi dan seller TikTok Shop.",
    summary:
      "JSC (JEF Social Commerce) menghubungkan kreator konten dengan brand dan seller melalui pendekatan social commerce yang terukur, mulai dari pemilihan produk yang relevan, dukungan sampel, hingga strategi video dan live selling.",
    focus: [
      "Kurasi katalog produk sesuai kategori konten (kecantikan, fesyen, F&B, gaya hidup)",
      "Pendampingan struktur video review dan demonstrasi produk yang meyakinkan",
      "Sinkronisasi kebutuhan kampanye seller dengan kapasitas kreator",
    ],
    benefits: [
      "Akses katalog program produk dan dukungan koordinasi sampel bersama tim JSC",
      "Brief yang ringkas, jelas, dan tetap memberi ruang gaya penyampaian kreator",
      "Evaluasi konten untuk meningkatkan klik dan konversi secara bertahap",
    ],
    criteria: [
      "Kreator dengan minat membuat ulasan produk secara jujur dan informatif",
      "Seller/brand dengan katalog produk jelas serta kesiapan stok di TikTok Shop",
      "Komitmen pada tenggat publikasi dan transparansi komunikasi",
    ],
    ctaPrimary: ["Gabung Afiliasi JSC", "/gabung/jsc"],
    ctaSecondary: ["Brief Seller / Brand", "/kolaborasi?layanan=1"],
  },
};

export const workflows = {
  creator: {
    label: "Untuk Kreator",
    title: "Dari pendaftaran hingga panggung LIVE yang konsisten.",
    steps: [
      {
        num: "01",
        title: "Pilih Program & Daftar",
        desc: "Tentukan fokusmu di TikTok LIVE (FAMES/TEMA) atau afiliasi TikTok Shop (JSC), lalu kirim profil singkat.",
      },
      {
        num: "02",
        title: "Kurasi & Konsultasi",
        desc: "Tim Agency meninjau akun, mendiskusikan gaya konten, dan menjelaskan skema pendampingan yang sesuai.",
      },
      {
        num: "03",
        title: "Onboarding & Eksekusi",
        desc: "Susun jadwal siaran atau kalender konten produk bersama PIC unit dengan panduan teknis yang jelas.",
      },
      {
        num: "04",
        title: "Evaluasi & Bertumbuh",
        desc: "Tinjau perkembangan interaksi, ikuti event komunitas JEF, dan tingkatkan skala audiensmu.",
      },
    ],
  },
  brand: {
    label: "Untuk Brand & Seller",
    title: "Dari tujuan bisnis menjadi kampanye yang relevan dan terukur.",
    steps: [
      {
        num: "01",
        title: "Sampaikan Tujuan",
        desc: "Gunakan pemilih layanan atau kirim brief berisi profil produk, target audiens, dan tenggat kampanye.",
      },
      {
        num: "02",
        title: "Strategi & Kurasi",
        desc: "Tim BDC dan Studio memetakan format terbaik, baik produksi video, afiliasi JSC, maupun aktivasi KOL.",
      },
      {
        num: "03",
        title: "Produksi & Aktivasi",
        desc: "Seluruh proses penulisan naskah, produksi aset, koordinasi kreator, dan jadwal tayang dikawal satu pintu.",
      },
      {
        num: "04",
        title: "Tinjauan & Optimasi",
        desc: "Terima rangkuman hasil kampanye dan rekomendasi langkah lanjutan untuk gelombang berikutnya.",
      },
    ],
  },
};

export type Entry = {
  slug: string;
  title: string;
  category: string;
  desc: string;
  body: string[];
  image?: string;
  service?: number;
  date?: string;
  author?: string;
  readTime?: string;
  highlights?: string[];
};

export const works: Entry[] = [
  {
    slug: "menuju-bintang",
    title: "Menuju Bintang 2.0",
    category: "TikTok LIVE",
    image: "/Event5.webp",
    service: 0,
    date: "Arsip Program",
    author: "JEF Creative & Agency",
    desc: "Materi publikasi kompetisi kreator LIVE berformat vertikal untuk komunitas JEF.",
    highlights: [
      "Identitas visual panggung LIVE bertema sorot lampu",
      "Tata letak vertikal ramah layar ponsel",
      "Aktivasi partisipasi kreator lintas jaringan",
    ],
    body: [
      "Poster Menuju Bintang 2.0 dirancang untuk memperkenalkan identitas kompetisi kreator LIVE melalui perpaduan visual panggung, tata cahaya dramatis, dan potret talenta. Hierarki informasi utama disusun dalam rasio vertikal agar langsung terbaca saat dibagikan di layar ponsel.",
      "Format visual seperti ini membantu kreator membagikan pengumuman jadwal kompetisi ke pengikutnya dengan cepat, sehingga mendorong kehadiran penonton sejak menit awal siaran.",
      "Untuk membahas penyelenggaraan kompetisi atau program aktivasi komunitas serupa bersama tim JEF, siapkan tujuan acara, profil peserta, dan perkiraan periode pelaksanaan.",
    ],
  },
  {
    slug: "battle-beyond",
    title: "Battle Beyond 2024",
    category: "TikTok LIVE",
    image: "/Event6.webp",
    service: 0,
    date: "Arsip 2024",
    author: "JEF Creative & Agency",
    desc: "Arsip visual acara kompetisi duel kreatif antar-kreator TikTok LIVE tahun 2024.",
    highlights: [
      "Konsep visual kompetitif khas panggung LIVE Battle",
      "Susunan bracket & peserta yang mudah dipindai",
      "Referensi format turnamen komunitas kreator",
    ],
    body: [
      "Battle Beyond 2024 memadukan susunan potret peserta dan elemen grafis permainan untuk menghidupkan atmosfer pertandingan LIVE. Visualnya dibuat kontras agar tetap mencolok pada feed media sosial maupun story undangan.",
      "Turnamen battle merupakan salah satu cara paling efektif bagi kreator untuk saling memperkenalkan komunitas penonton masing-masing dalam suasana yang suportif dan menghibur.",
      "Gunakan arsip karya ini sebagai referensi visual maupun konsep saat mendiskusikan format kompetisi atau brand-sponsored battle bersama tim JEF Group.",
    ],
  },
  {
    slug: "fun-games",
    title: "Fun Games JEF Group",
    category: "Komunitas",
    image: "/Event10.webp",
    service: 2,
    date: "Arsip Komunitas",
    author: "JEF Creative Studio",
    desc: "Materi kampanye visual acara kebersamaan dan permainan interaktif komunitas JEF.",
    highlights: [
      "Ilustrasi dinamis dan tipografi permainan yang hangat",
      "Mendorong partisipasi lintas unit dan kreator baru",
      "Fleksibel untuk pengumuman acara daring maupun luring",
    ],
    body: [
      "Materi Fun Games JEF Group mengombinasikan ilustrasi cerah dan tipografi berkarakter untuk mengajak seluruh anggota komunitas terlibat dalam kegiatan kebersamaan.",
      "Di luar target siaran, kegiatan komunitas seperti Fun Games menjaga kedekatan antar-kreator dan tim operasional sehingga ekosistem kerja terasa suportif.",
      "Diskusikan kebutuhan konsep acara komunitas, materi publikasi, serta keterlibatan kreator bersama tim Creative Studio dan Agency kami.",
    ],
  },
];

export const stories: Entry[] = [
  {
    slug: "ritme-siaran-interaktif",
    category: "FAMES • Format LIVE",
    title: "Menjaga Energi Komunitas Lewat Ritme Siaran Terjadwal",
    image: "/Kreator.webp",
    service: 0,
    date: "Sorotan Program",
    author: "Tim Agency JEF",
    desc: "Bagaimana struktur pembuka, interaksi komentar, dan jadwal konsisten mengubah penonton singgah menjadi komunitas setia.",
    highlights: [
      "Fokus pada 15 menit pembuka yang ramah penonton baru",
      "Jadwal tayang tetap untuk membangun kebiasaan audiens",
      "Evaluasi mingguan bersama PIC unit",
    ],
    body: [
      "Banyak kreator pemula mengira siaran LIVE yang ramai bergantung semata pada keberuntungan algoritma. Dalam pendampingan di FAMES Agency, fondasi pertama yang selalu dibangun justru kesederhanaan format dan konsistensi jam tayang.",
      "Dengan menetapkan segmen pembuka yang langsung menyapa penonton baru, menyiapkan dua hingga tiga pancingan topik ringan, serta menutup siaran dengan pengingat jadwal berikutnya, penonton memiliki alasan jelas untuk kembali.",
      "Melalui tinjauan berkala bersama PIC, kreator tidak perlu menebak sendirian bagian mana yang perlu diubah. Cukup perbaiki satu kebiasaan kecil setiap pekan hingga ritme panggung terasa alami.",
    ],
  },
  {
    slug: "demonstrasi-produk-jsc",
    category: "JSC • Social Commerce",
    title: "Ulasan Jujur & Demonstrasi Nyata di TikTok Shop",
    image: "/Event10.webp",
    service: 1,
    date: "Sorotan Program",
    author: "Tim JSC",
    desc: "Pendekatan konten afiliasi yang berfokus pada manfaat nyata produk agar audiens percaya tanpa terasa memaksa.",
    highlights: [
      "Pemilihan produk yang benar-benar relevan dengan audiens",
      "Struktur video: masalah nyata → demo langsung → ajakan ringkas",
      "Koordinasi sampel dan brief transparan bersama JSC",
    ],
    body: [
      "Penonton TikTok Shop semakin jeli membedakan promosi kaku dari rekomendasi yang tulus. Di JEF Social Commerce (JSC), kreator didorong memilih kategori produk yang memang mereka pahami dan gunakan dalam keseharian.",
      "Alih-alih membacakan spesifikasi panjang, video pendek dan sesi live selling difokuskan pada satu persoalan spesifik yang diselesaikan produk tersebut, ditunjukkan secara langsung di depan kamera dengan pencahayaan yang jujur.",
      "Hasilnya, interaksi di kolom komentar menjadi lebih organik. Pertanyaan calon pembeli dapat langsung dijawab sebagai bahan konten lanjutan maupun topik sesi LIVE berikutnya.",
    ],
  },
  {
    slug: "energi-kompetisi-komunitas",
    category: "TEMA • Event LIVE",
    title: "Memperluas Jangkauan Kreator Lewat Panggung Kompetisi",
    image: "/Event5.webp",
    service: 0,
    date: "Sorotan Program",
    author: "Tim Event & Agency",
    desc: "Peran event battle dan kolaborasi antar-kreator dalam membuka audiens baru serta melatih ketahanan panggung.",
    highlights: [
      "Kolaborasi lintas kreator untuk pertukaran audiens sehat",
      "Pengemasan visual panggung dan pengumuman pra-acara",
      "Dukungan koordinasi jadwal oleh tim Agency",
    ],
    body: [
      "Siaran solo secara terus-menerus terkadang membuat kreator menemui titik jenuh. Event komunitas seperti Menuju Bintang dan Battle Beyond hadir untuk menghadirkan dinamika baru yang seru baik bagi kreator maupun penonton.",
      "Sebelum hari pelaksanaan, kreator dibekali aset publikasi vertikal agar dapat mengajak komunitasnya hadir tepat waktu. Saat siaran berlangsung, format permainan terstruktur membuat alur interaksi tetap hidup dari awal hingga penentuan pemenang.",
      "Lebih dari sekadar kompetisi, momen ini sering kali melahirkan kolaborasi jangka panjang antar-kreator dalam jaringan JEF Group.",
    ],
  },
];

export const news: Entry[] = [
  {
    slug: "siaran-pertama",
    category: "Panduan LIVE",
    title: "Tiga persiapan penting sebelum TikTok LIVE pertama",
    date: "Desember 2026",
    readTime: "3 mnt baca",
    author: "Tim Agency JEF",
    desc: "Mulai dari topik sederhana, uji audio-pencahayaan singkat, hingga kebiasaan mencatat pertanyaan penonton.",
    body: [
      "Pilih satu topik yang bisa kamu jelaskan dengan santai tanpa membaca naskah panjang. Siapkan tiga pertanyaan pembuka ringan yang mudah dijawab oleh penonton yang baru mampir ke ruang siaranmu.",
      "Sebelum menekan tombol Go LIVE, rekam video latihan berdurasi 30 detik untuk memeriksa kejernihan suara, arah cahaya ke wajah, dan posisi kamera sejajar mata. Pastikan area komentar di layar tidak menutupi ekspresimu.",
      "Sesudah siaran selesai, luangkan lima menit untuk mencatat pertanyaan atau reaksi yang paling sering muncul. Jadikan salah satu pertanyaan tersebut sebagai judul dan pembuka untuk sesi LIVE berikutnya.",
    ],
    service: 0,
  },
  {
    slug: "brief-kreator",
    category: "Strategi Brand",
    title: "Cara menulis brief kampanye yang mudah dipahami kreator",
    date: "Desember 2026",
    readTime: "4 mnt baca",
    author: "Tim BDC JEF",
    desc: "Rangkum tujuan utama, poin wajib produk, dan ruang ekspresi kreatif dalam satu halaman yang ringkas.",
    body: [
      "Tetapkan satu tindakan utama yang diharapkan dari audiens, apakah mengenal produk baru, menyimpan video, atau mengklik tautan produk. Brief yang meminta terlalu banyak pesan dalam satu video 30 detik biasanya justru melemahkan daya ingat penonton.",
      "Pisahkan secara tegas antara informasi produk yang wajib akurat (nama produk, klaim resmi, promo) dengan contoh cara penyampaian. Berikan ruang bagi kreator untuk menyusun kalimat pembuka (hook) menggunakan gaya bahasa mereka sendiri agar tetap natural bagi pengikutnya.",
      "Cantumkan spesifikasi format, tenggat pengiriman draf, batas revisi, serta satu kontak penanggung jawab agar proses persetujuan berjalan cepat tanpa miskomunikasi.",
    ],
    service: 3,
  },
  {
    slug: "retensi-penonton-live",
    category: "Panduan LIVE",
    title: "Menjaga retensi penonton pada 5 menit pertama TikTok LIVE",
    date: "Desember 2026",
    readTime: "4 mnt baca",
    author: "Tim Agency JEF",
    desc: "Teknik reset topik berkala dan sapaan aktif agar penonton baru betah bertahan lebih lama di ruang siaran.",
    body: [
      "Di TikTok LIVE, penonton datang dan pergi setiap beberapa detik melalui beranda FYP. Kesalahan paling umum adalah diam menunggu penonton ramai terlebih dahulu, padahal layar yang hening membuat penonton baru langsung bergeser.",
      "Biasakan melakukan 'mini reset' setiap 3 hingga 5 menit: sapa penonton yang baru bergabung, sebutkan ulang topik yang sedang dibahas, dan lempar pertanyaan sederhana yang bisa dijawab lewat satu kata di kolom komentar.",
      "Gunakan visual pendukung di latar belakang atau catatan topik kecil di dekat kamera agar alur pembicaraan tetap mengalir mulus meski kolom komentar sedang tenang.",
    ],
    service: 0,
  },
  {
    slug: "setup-studio-live-minimalis",
    category: "Teknis & Studio",
    title: "Panduan pencahayaan dan audio studio LIVE minimalis di rumah",
    date: "November 2026",
    readTime: "5 mnt baca",
    author: "Creative Studio JEF",
    desc: "Kombinasi key light lembut, mikrofon dekat sumber suara, dan latar gelap rapi untuk kualitas siaran setara studio.",
    body: [
      "Kualitas audio dan pencahayaan jauh lebih menentukan kenyamanan menonton dibandingkan harga kamera. Penonton cenderung memaafkan gambar standar, tetapi akan cepat pergi jika suara bergema atau pecah.",
      "Tempatkan satu sumber cahaya utama (key light atau ring light dengan diffuser) sedikit di atas garis mata pada sudut 30–45 derajat untuk menghindari pantulan keras di kacamata. Tambahkan lampu aksen tipis di latar belakang agar siluet tubuh terpisah rapi dari dinding.",
      "Untuk suara, gunakan mikrofon clip-on atau mikrofon dinamis yang ditempatkan dekat sumber suara, serta kurangi pantulan ruangan dengan tirai kain, karpet, atau panel busa sederhana.",
    ],
    service: 2,
  },
  {
    slug: "memilih-produk-afiliasi-jsc",
    category: "Social Commerce",
    title: "Memilih produk TikTok Shop yang selaras dengan karakter akun",
    date: "November 2026",
    readTime: "4 mnt baca",
    author: "Tim JSC",
    desc: "Tiga tolok ukur sederhana sebelum mengambil sampel produk agar kepercayaan audiens tetap terjaga.",
    body: [
      "Komisi tinggi tidak selalu menghasilkan penjualan tinggi bila produknya jauh dari kebutuhan audiensmu. Mulailah dengan memeriksa rentang usia, minat komentar, serta kebiasaan belanja penonton yang sudah aktif berinteraksi di akunmu.",
      "Sebelum memproduksi konten, uji langsung produknya dan temukan satu keunggulan paling nyata yang bisa diperlihatkan secara visual dalam 3 detik pertama video.",
      "Periksa juga kesiapan stok, rating toko, dan kejelasan informasi pengiriman seller. Pengalaman belanja yang memuaskan akan membuat audiens lebih percaya pada rekomendasi produkmu berikutnya.",
    ],
    service: 1,
  },
  {
    slug: "kolaborasi-kol-vs-live",
    category: "Strategi Brand",
    title: "Memilih antara kampanye KOL, TikTok LIVE, atau kombinasi keduanya",
    date: "November 2026",
    readTime: "5 mnt baca",
    author: "Tim BDC JEF",
    desc: "Pahami peran masing-masing kanal dalam corong pemasaran agar anggaran kampanye bekerja lebih optimal.",
    body: [
      "Video pendek KOL sangat kuat untuk membangun kesadaran cepat, memperkenalkan cerita brand, dan memicu rasa penasaran lewat jangkauan algoritmik. Sementara itu, sesi TikTok LIVE dan afiliasi TikTok Shop unggul pada tahap pertimbangan hingga keputusan beli karena penonton bisa bertanya langsung.",
      "Untuk peluncuran produk baru, strategi paling efektif kerap menggabungkan keduanya: video pendek dari beberapa kreator untuk menyebar pengenalan produk, diikuti sesi LIVE terjadwal guna menjawab keraguan calon pembeli secara real-time.",
      "Dengan koordinasi terpadu antara tim Creative Studio, KOL Management, dan JSC, pesan brand tetap konsisten dari tontonan pertama hingga transaksi.",
    ],
    service: 3,
  },
];

export type TeamMember = {
  name: string;
  role: string;
  unit: string;
  photo: string;
  bio: string;
  focus: string[];
};

export const team: TeamMember[] = [
  {
    name: "Edi Rachmat",
    role: "Direktur",
    unit: "Pimpinan",
    photo: "/team/jefteams/edi.png",
    bio: "Menentukan arah strategis perusahaan, tata kelola kemitraan, serta pengembangan ekosistem bisnis PT. Juara Entertainment Film secara menyeluruh.",
    focus: ["Strategi Perusahaan", "Kemitraan Ekosistem"],
  },
  {
    name: "Muhammad Fauzan",
    role: "Head Manager",
    unit: "Pimpinan",
    photo: "/team/jefteams/fauzan.png",
    bio: "Mengoordinasikan pelaksanaan program lintas divisi, standar operasional jaringan agency, serta kualitas eksekusi kerja sama bersama brand dan kreator.",
    focus: ["Operasional Lintas Divisi", "Pengembangan Program"],
  },
  {
    name: "Ahmad Basyahril",
    role: "Agency",
    unit: "Agency",
    photo: "/team/jefteams/syahril.png",
    bio: "Mengelola jaringan kreator TikTok LIVE FAMES & TEMA, mendampingi jadwal siaran, orientasi talenta baru, serta evaluasi performa dan komunitas.",
    focus: ["TikTok LIVE", "FAMES & TEMA"],
  },
  {
    name: "M. Fadhlan R.",
    role: "BDC (Business Development & Creative)",
    unit: "BDC",
    photo: "/team/jefteams/fadhlan.png",
    bio: "Memimpin pengembangan bisnis, strategi kampanye brand & KOL, konsep kreatif produksi konten studio, serta peluang kolaborasi komersial.",
    focus: ["Brand Campaign", "Creative & KOL"],
  },
  {
    name: "Syifa Fadilah S.",
    role: "Human Capital",
    unit: "Human Capital",
    photo: "/team/jefteams/syifa.png",
    bio: "Mengelola rekrutmen talenta internal, pengembangan kapabilitas tim, serta menjaga budaya kerja kolaboratif di PT. Juara Entertainment Film.",
    focus: ["Rekrutmen", "Pengembangan Tim"],
  },
  {
    name: "Nuris Kurnia A.",
    role: "Finance",
    unit: "Finance",
    photo: "/team/jefteams/nuris.png",
    bio: "Menjaga akurasi pengelolaan keuangan, administrasi transaksi kemitraan, pelaporan finansial, dan transparansi anggaran lintas program.",
    focus: ["Keuangan & Pelaporan", "Tata Kelola"],
  },
  {
    name: "M. Abdul Jabbar",
    role: "Purchasing & GA",
    unit: "Purchasing & GA",
    photo: "/team/jefteams/jabbar.png",
    bio: "Memastikan kelancaran pengadaan kebutuhan produksi, pemeliharaan fasilitas studio, serta dukungan operasional umum bagi seluruh divisi.",
    focus: ["Pengadaan & Logistik", "Fasilitas Studio"],
  },
];

export const faqs = [
  {
    q: "Apakah bergabung sebagai kreator TikTok LIVE di JEF Group dipungut biaya pendaftaran?",
    a: "Konsultasi dan proses pengajuan profil ke jaringan JEF Group tidak dipungut biaya pendaftaran. Seluruh rincian program dan ketentuan kerja sama dijelaskan secara transparan oleh tim Agency sebelum kamu memutuskan bergabung.",
  },
  {
    q: "Apa bedanya mendaftar ke TikTok LIVE (FAMES/TEMA) dengan afiliasi JSC?",
    a: "TikTok LIVE (FAMES & TEMA) berfokus pada pendampingan siaran langsung, interaksi audiens, dan event komunitas. Sedangkan JSC (JEF Social Commerce) berfokus pada konten ulasan produk dan penjualan afiliasi di TikTok Shop. Kamu dapat berkonsultasi untuk memilih jalur yang paling sesuai.",
  },
  {
    q: "Saya pemula dengan jumlah pengikut masih sedikit, apakah tetap bisa mendaftar?",
    a: "Bisa. Konsistensi, kemauan belajar, dan keunikan karakter jauh lebih penting pada tahap awal. Tim Agency akan meninjau profilmu dan memberikan arahan langkah awal yang sesuai.",
  },
  {
    q: "Bagaimana cara brand atau seller memulai kerja sama kampanye dengan JEF Group?",
    a: "Gunakan fitur 'Temukan Layanan' atau langsung isi formulir brief di halaman Kolaborasi. Setelah ringkasan brief dikirim ke email bisnis kami, tim BDC akan menghubungi Anda untuk menjadwalkan diskusi konsep dan ruang lingkup.",
  },
  {
    q: "Apakah komunitas atau tim kreator daerah bisa menjadi mitra sub-agency?",
    a: "Ya. Kami membuka kemitraan sub-agency bagi pengelola komunitas kreator di berbagai kota di Indonesia. Kirim profil komunitas melalui halaman Mitra untuk berdiskusi mengenai sistem dukungan operasional dan evaluasi.",
  },
  {
    q: "Apakah data yang saya isi di formulir website disimpan di server?",
    a: "Tidak. Formulir di situs ini merangkum data secara lokal di perangkat Anda agar mudah disalin dan dikirim melalui aplikasi email pilihan Anda sendiri. Jangan pernah membagikan kata sandi atau kode OTP kepada siapa pun.",
  },
];

export const perks = [
  {
    title: "Dekat dengan Industri Kreator",
    desc: "Terlibat langsung dalam dinamika ekosistem TikTok LIVE, social commerce, dan produksi konten digital yang bergerak cepat.",
  },
  {
    title: "Kolaborasi Lintas Unit",
    desc: "Tim Agency, Creative Studio, JSC, dan Business Development bekerja saling terhubung sehingga setiap ide bisa dieksekusi utuh.",
  },
  {
    title: "Ruang Bertumbuh Nyata",
    desc: "Budaya evaluasi terbuka yang menghargai inisiatif, eksperimen format baru, serta pengembangan keterampilan profesional.",
  },
  {
    title: "Studio & Basis Operasional Jelas",
    desc: "Berpusat di Sawangan, Depok dengan koordinasi proyek bersama kreator dan brand dari berbagai kota di Indonesia.",
  },
];

export const jobs: {
  slug: string;
  title: string;
  unit: string;
  location: string;
  type: string;
  end: string;
  active: boolean;
  description: string;
  apply: string;
}[] = [];

export const stats: {
  label: string;
  value: string;
  period: string;
  source: string;
  approved: boolean;
}[] = [];

export const partners: { name: string; image: string; approved: boolean }[] =
  [];

export const pages: Record<string, string> = {
  "": "Beranda",
  tentang: "Tentang JEF Group",
  tim: "Tim JEF",
  bisnis: "Layanan kami",
  "bisnis/solusi": "Temukan layanan",
  agency: "Jaringan JEF",
  "agency/fames": "FAMES Agency",
  "agency/tema": "TEMA Agency",
  jsc: "JEF Social Commerce",
  "jsc/kreator": "Katalog Kreator JSC",
  "jsc/ekosistem": "Ekosistem TikTok Shop",
  "jsc/solusi": "Solusi MCN & TAP",
  "jsc/alur": "Alur Kerja & Studio",
  "jsc/faq": "FAQ & Kontak JSC",
  "jsc/daftar": "Daftar Kreator Afiliasi JSC",
  "jsc/seller": "Brief Brand & Seller JSC",
  gabung: "Gabung sebagai kreator",
  "gabung/live": "Gabung TikTok LIVE",
  "gabung/jsc": "Gabung afiliasi JSC",
  mitra: "Kemitraan sub-agency",
  kolaborasi: "Diskusikan campaign",
  karya: "Karya kami",
  cerita: "Kisah & Format Kreator",
  wawasan: "Wawasan",
  karier: "Karier di JEF",
  kontak: "Hubungi kami",
  bantuan: "Bantuan kreator",
  privasi: "Privasi",
  ketentuan: "Ketentuan penggunaan",
};

services.forEach((s) => (pages["bisnis/" + s.slug] = s.title));

export const groups: Record<string, Entry[]> = {
  karya: works,
  cerita: stories,
  wawasan: news,
};

for (const [base, list] of Object.entries({ ...groups, karier: jobs }))
  for (const item of list) pages[base + "/" + item.slug] = item.title;

export const site = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
    : process.env.VERCEL_URL
      ? "https://" + process.env.VERCEL_URL
      : "")
).replace(/\/$/, "");

// Isi dengan jalur berkas lokal berizin di public jika tersedia.
export const showreel: { video: string; captions: string } = {
  video: "",
  captions: "",
};
