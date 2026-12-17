export const agency = "juara.agency@jefgroup.id",
  business = "juara.business@jefgroup.id";
export const map =
  "https://www.google.com/maps/search/?api=1&query=JEF+Group+Agency+Depok&query_place_id=ChIJZ-2nWQDpaS4R85hi7oCrZ58";
export const services = [
  {
    slug: "creator-network",
    title: "Creator Network",
    tag: "TikTok LIVE",
    desc: "Bangun komunitas lewat siaran LIVE yang konsisten.",
    steps: [
      "Tentukan topik yang dekat dengan audiens dan ritme siaran yang bisa kamu jaga.",
      "Susun alur pembuka, sesi interaksi dan penutup bersama tim agency.",
      "Tinjau hasil siaran dan pilih satu hal untuk diperbaiki di sesi berikutnya.",
    ],
    question: "Belum pernah LIVE?",
    answer:
      "Kamu tetap bisa berkonsultasi. Tim akan menjelaskan persyaratan dan pilihan pendampingan.",
  },
  {
    slug: "mcn-tap",
    title: "MCN & TAP",
    tag: "TikTok Shop",
    desc: "Temukan produk yang cocok untuk konten dan audiensmu.",
    steps: [
      "Kreator memilih kategori produk. Seller menyampaikan tujuan dan katalog produk.",
      "Diskusikan kecocokan produk, ketentuan sampel dan brief konten bersama JSC.",
      "Tinjau konten dan hasil penjualan yang tersedia untuk menilai langkah berikutnya.",
    ],
    question: "Bagaimana komisi dan sampel ditentukan?",
    answer:
      "Ketentuan bergantung pada program dan produk. Konfirmasikan detailnya bersama JSC sebelum menerima brief.",
  },
  {
    slug: "studio",
    title: "Creative Studio",
    tag: "Marketing & Branding",
    desc: "Ubah ide brand menjadi video dan materi kampanye.",
    steps: [
      "Bagikan tujuan, karakter brand dan kanal publikasi.",
      "Sepakati konsep, naskah, format dan jadwal produksi.",
      "Tinjau hasil penyuntingan dan siapkan aset sesuai kanal tayang.",
    ],
    question: "Apa yang perlu disiapkan?",
    answer:
      "Mulai dengan deskripsi produk dan tujuan. Jika ada, sertakan referensi visual dan tenggat.",
  },
  {
    slug: "kol",
    title: "KOL Management",
    tag: "Brand Campaign",
    desc: "Jangkau audiens yang tepat bersama kreator pilihan.",
    steps: [
      "Jelaskan profil audiens dan pesan utama.",
      "Tinjau kesesuaian gaya kreator dengan audiens. Untuk produk kuliner, misalnya, periksa cara kreator mendemonstrasikan produk.",
      "Sepakati konsep, jadwal unggahan dan metrik laporan.",
    ],
    question: "Apakah perlu memilih kreator lebih dulu?",
    answer:
      "Tidak. Tim dapat membantu menyusun kriteria kreator sesuai kebutuhan kampanye.",
  },
];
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
};
export const works: Entry[] = [
  {
    slug: "menuju-bintang",
    title: "Menuju Bintang 2.0",
    category: "TikTok LIVE",
    image: "/Event5.webp",
    service: 0,
    desc: "Materi publikasi kompetisi kreator LIVE.",
    body: [
      "Poster ini memperkenalkan identitas kompetisi melalui panggung, cahaya dan potret kreator. Informasi utama ditempatkan dalam format vertikal untuk layar ponsel.",
      "Untuk membahas program serupa, siapkan tujuan acara, profil peserta dan periode pelaksanaan.",
    ],
  },
  {
    slug: "battle-beyond",
    title: "Battle Beyond 2024",
    category: "TikTok LIVE",
    image: "/Event6.webp",
    service: 0,
    desc: "Arsip visual acara kompetisi kreator tahun 2024.",
    body: [
      "Materi ini menggunakan susunan peserta dan elemen permainan untuk memperkenalkan format kompetisi.",
      "Gunakan karya ini sebagai referensi saat mendiskusikan format pertandingan bersama tim JEF.",
    ],
  },
  {
    slug: "fun-games",
    title: "Fun Games JEF Group",
    category: "Komunitas",
    image: "/Event10.webp",
    service: 0,
    desc: "Materi acara untuk komunitas JEF Group.",
    body: [
      "Materi Fun Games memadukan ilustrasi dan tipografi permainan untuk mengajak komunitas berpartisipasi.",
      "Diskusikan format kegiatan, waktu dan peran kreator bersama tim.",
    ],
  },
];
export const news: Entry[] = [
  {
    slug: "siaran-pertama",
    category: "Insight industri",
    title: "Tiga persiapan sebelum LIVE pertama",
    desc: "Mulai dari topik sederhana yang bisa mengundang percakapan.",
    body: [
      "Pilih satu topik yang bisa kamu jelaskan tanpa membaca naskah. Siapkan pertanyaan pembuka yang mudah dijawab penonton baru.",
      "Rekam latihan singkat untuk memeriksa suara, cahaya dan posisi kamera. Pastikan komentar bisa dibaca tanpa menghalangi wajah.",
      "Sesudah siaran, catat pertanyaan yang paling sering muncul. Gunakan satu pertanyaan itu untuk membuka sesi berikutnya.",
    ],
    service: 0,
  },
  {
    slug: "brief-kreator",
    category: "Insight industri",
    title: "Cara menulis brief yang mudah dipahami kreator",
    desc: "Sampaikan tujuan, batasan dan ruang kreatif dalam satu halaman.",
    body: [
      "Tulis satu tindakan yang kamu harapkan dari audiens. Pisahkan informasi produk yang wajib disebutkan dari contoh cara penyampaiannya.",
      "Cantumkan format, jadwal peninjauan dan kontak pemberi persetujuan. Berikan ruang bagi kreator untuk menyusun pembuka dengan bahasanya sendiri.",
    ],
    service: 3,
  },
];
export const stories: Entry[] = [];
export const team = [
  {
    name: "Edi Rachmat",
    role: "Direktur",
    unit: "Pimpinan",
    bio: "Menentukan arah perusahaan dan pengembangan ekosistem bisnis JEF Group.",
  },
  {
    name: "Muhammad Fauzan",
    role: "Head Manager",
    unit: "Pimpinan",
    bio: "Mengoordinasikan pelaksanaan program dan kerja sama lintas divisi.",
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
  gabung: "Gabung sebagai kreator",
  "gabung/live": "Gabung TikTok LIVE",
  "gabung/jsc": "Gabung afiliasi JSC",
  mitra: "Kemitraan sub-agency",
  kolaborasi: "Diskusikan campaign",
  karya: "Karya kami",
  cerita: "Kisah kreator",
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
    : "")
).replace(/\/$/, "");
// Isi dengan jalur berkas lokal berizin di public jika tersedia.
export const showreel: { video: string; captions: string } = {
  video: "",
  captions: "",
};
