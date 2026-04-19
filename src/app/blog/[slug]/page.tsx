"use client";

import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import {
  ArrowLeftIcon,
  CalendarIcon,
  UserIcon,
  TagIcon,
} from "@heroicons/react/24/outline";
import { useParams } from "next/navigation";
interface Post {
  id: number;
  slug: string; // Tambahkan ini
  title: string;
  date: string;
  category: string;
  author: string;
  imageUrl: string;
  content: string;
}

const allPosts: Post[] = [
  // Gunakan interface di sini
  {
    id: 1,
    slug: "strategi-ekspor-eropa", // Slug harus ada
    title: "Strategi Jitu Menembus Pasar Eropa untuk Produk Lokal",
    date: "Apr 19, 2026",
    category: "Ekspor",
    author: "Admin Rancang",
    imageUrl:
      "https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&q=80&w=1200",
    content: `
      <p>Memasuki pasar Eropa merupakan impian bagi banyak pelaku UMKM di Indonesia. Namun, standar kualitas yang tinggi dan regulasi yang ketat seringkali menjadi hambatan utama.</p>
      <h3>1. Riset Pasar dan Standar Produk</h3>
      <p>Langkah pertama adalah memastikan produk Anda memenuhi standar CE. Tren pasar di Eropa saat ini sangat mengedepankan keberlanjutan (sustainability).</p>
      <blockquote>"Pasar Eropa bukan hanya tentang harga, tapi tentang nilai dan kepercayaan yang ditawarkan oleh sebuah brand."</blockquote>
      <h3>2. Strategi Digital</h3>
      <p>Gunakan website Anda sebagai katalog digital yang teroptimasi secara SEO internasional agar mudah ditemukan buyer B2B.</p>
    `,
  },
  {
    id: 2,
    slug: "keunggulan-nestjs-backend", // Slug harus unik
    title: "Mengapa Kami Menggunakan NestJS untuk Backend Skala Besar",
    date: "Apr 15, 2026",
    category: "Teknologi",
    author: "Dev Team",
    imageUrl:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=1200",
    content: `
      <p>Dalam membangun infrastruktur digital agensi, skalabilitas adalah kunci. NestJS memberikan kerangka kerja yang sangat terstruktur untuk aplikasi Node.js dengan standar industri.</p>
      <h3>1. Arsitektur Modular</h3>
      <p>NestJS memungkinkan kami memisahkan fitur menjadi modul-modul independen. Ini memudahkan pemeliharaan kode jangka panjang dan meminimalisir bug saat ada pembaruan fitur.</p>
      <h3>2. Keamanan TypeScript</h3>
      <p>Dengan menggunakan TypeScript, setiap tipe data divalidasi dengan ketat. Ini memastikan sistem backend agensi Anda berjalan tanpa hambatan dan lebih aman dari serangan umum.</p>
      <blockquote>"Struktur yang solid adalah fondasi dari aplikasi yang mampu menampung jutaan pengguna."</blockquote>
    `,
  },
  {
    id: 3,
    slug: "seo-internasional-umkm",
    title: "Optimasi SEO Internasional untuk Website UMKM",
    date: "Apr 10, 2026",
    category: "Digital Marketing",
    author: "SEO Specialist",
    imageUrl:
      "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&q=80&w=1200",
    content: `
      <p>Muncul di halaman pertama Google Indonesia itu bagus, tapi muncul di hasil pencarian global adalah kunci ekspor sukses.</p>
      <h3>1. Struktur Hreflang</h3>
      <p>Kami mengimplementasikan tag hreflang untuk memberi tahu mesin pencari wilayah mana yang ditargetkan oleh konten Anda agar tidak terjadi duplikasi konten antar bahasa.</p>
      <h3>2. Riset Keyword Global</h3>
      <p>Kata kunci yang populer di Indonesia belum tentu dicari oleh buyer di luar negeri. Kami melakukan riset mendalam untuk perilaku pasar internasional menggunakan tools premium.</p>
    `,
  },
  {
    id: 4,
    slug: "prisma-orm-mysql",
    title: "Manajemen Database Modern dengan Prisma dan MySQL",
    date: "Apr 05, 2026",
    category: "Teknologi",
    author: "Dev Team",
    imageUrl:
      "https://images.unsplash.com/photo-1544380903-58611818e774?auto=format&fit=crop&q=80&w=1200",
    content: `
      <p>Efisiensi data menentukan kecepatan aplikasi. Di Rancang Digital, kami mengandalkan Prisma sebagai ORM modern untuk performa maksimal.</p>
      <h3>1. Type Safety Database</h3>
      <p>Prisma memastikan setiap data yang masuk ke MySQL sesuai dengan skema yang didefinisikan, meminimalisir korupsi data pada sistem inventory ekspor Anda.</p>
      <h3>2. Migrasi yang Mudah</h3>
      <p>Proses update fitur website menjadi lebih cepat karena Prisma mengelola perubahan skema database secara otomatis dan terdokumentasi dengan baik.</p>
    `,
  },
  {
    id: 5,
    slug: "ui-ux-modern-klasik",
    title: "Psikologi Warna: Desain Web Modern vs Klasik Jawa",
    date: "Mar 30, 2026",
    category: "Design",
    author: "Creative Director",
    imageUrl:
      "https://images.unsplash.com/photo-1586717791821-3f44a563eb4c?auto=format&fit=crop&q=80&w=1200",
    content: `
      <p>Estetika adalah wajah pertama bisnis Anda. Kami memadukan nilai tradisional dengan fungsionalitas modern yang bersih.</p>
      <h3>1. Identitas Lokal dalam Desain Global</h3>
      <p>Menggunakan aksen warna tanah atau motif batik yang halus dalam desain UI/UX memberikan karakter unik yang menonjol di mata buyer internasional.</p>
      <h3>2. Fokus pada Konversi</h3>
      <p>Desain bukan hanya soal seni, tapi bagaimana mengarahkan calon buyer untuk menekan tombol 'Hubungi Kami' dengan alur navigasi yang intuitif.</p>
    `,
  },
  {
    id: 6,
    slug: "keamanan-data-web",
    title: "Standar Keamanan JWT pada Aplikasi Web",
    date: "Mar 25, 2026",
    category: "Teknologi",
    author: "Security Engineer",
    imageUrl:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1200",
    content: `
      <p>Keamanan data klien adalah prioritas utama. Kami menggunakan JSON Web Token (JWT) untuk autentikasi yang aman dan efisien.</p>
      <h3>1. Stateless Authentication</h3>
      <p>JWT memungkinkan sistem memvalidasi user tanpa membebani server, membuat dashboard admin agensi Anda tetap cepat meski banyak data diakses.</p>
      <h3>2. Enkripsi End-to-End</h3>
      <p>Semua komunikasi data antara frontend dan backend dilindungi untuk mencegah penyadapan data oleh pihak ketiga selama transaksi berlangsung.</p>
    `,
  },
  {
    id: 7,
    slug: "branding-umkm-global",
    title: "Tips Membangun Personal Brand untuk Owner UMKM",
    date: "Mar 20, 2026",
    category: "Branding",
    author: "Admin Rancang",
    imageUrl:
      "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&q=80&w=1200",
    content: `
      <p>Di dunia B2B, buyer membeli dari orang yang mereka percayai. Branding bukan hanya soal logo, tapi tentang reputasi Anda.</p>
      <h3>1. Konsistensi Digital</h3>
      <p>Pastikan wajah Anda di LinkedIn dan Website agensi mencerminkan nilai profesionalisme dan kejujuran yang sama secara konsisten.</p>
      <h3>2. Storytelling Produk</h3>
      <p>Buyer global sangat menghargai narasi tentang proses produksi yang etis dan asal-usul produk lokal Anda yang memiliki nilai sejarah.</p>
    `,
  },
  {
    id: 8,
    slug: "performa-web-vitals",
    title: "Mengenal Core Web Vitals untuk Performa Web",
    date: "Mar 15, 2026",
    category: "Teknologi",
    author: "Dev Team",
    imageUrl:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200",
    content: `
      <p>Google kini menilai website berdasarkan pengalaman pengguna nyata melalui metrik Core Web Vitals yang sangat ketat.</p>
      <h3>1. Kecepatan Loading (LCP)</h3>
      <p>Kami memastikan elemen utama website Anda muncul dalam waktu kurang dari 2.5 detik agar pengunjung tidak meninggalkan halaman Anda.</p>
      <h3>2. Stabilitas Visual (CLS)</h3>
      <p>Tidak ada elemen yang melompat tiba-tiba saat halaman dimuat, memberikan kenyamanan navigasi maksimal bagi pengunjung dari smartphone.</p>
    `,
  },
  {
    id: 9,
    slug: "marketing-b2b-global",
    title: "Strategi Marketing B2B Mendapatkan Buyer Global",
    date: "Mar 10, 2026",
    category: "Ekspor",
    author: "Marketing",
    imageUrl:
      "https://images.unsplash.com/photo-1553729459-efe14ef6055d?auto=format&fit=crop&q=80&w=1200",
    content: `
      <p>Mendapatkan buyer dari luar negeri memerlukan pendekatan yang berbeda dari retail domestik. Kepercayaan adalah mata uang utama.</p>
      <h3>1. LinkedIn Outreach</h3>
      <p>Kami membantu mengoptimasi profil profesional Anda untuk menjangkau distributor global dan pengambil keputusan di perusahaan luar negeri.</p>
      <h3>2. Landing Page Khusus Ekspor</h3>
      <p>Buat halaman khusus yang menjawab keraguan buyer internasional mengenai logistik, kapasitas produksi, dan standar kualitas produk Anda.</p>
    `,
  },
  {
    id: 10,
    slug: "ai-bisnis-masa-depan",
    title: "Masa Depan AI: Chatbot Meningkatkan Sales UMKM",
    date: "Mar 05, 2026",
    category: "Teknologi",
    author: "Admin Rancang",
    imageUrl:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1200",
    content: `
      <p>Artificial Intelligence bukan lagi masa depan, melainkan kebutuhan bisnis saat ini agar tetap relevan di pasar yang kompetitif.</p>
      <h3>1. Layanan 24/7</h3>
      <p>Integrasi chatbot pada website memungkinkan bisnis Anda menjawab pertanyaan buyer dari zona waktu berbeda secara instan tanpa jeda waktu.</p>
      <h3>2. Otomasi Lead Generation</h3>
      <p>AI dapat membantu mengklasifikasikan mana pengunjung yang sekadar bertanya dan mana yang merupakan calon buyer potensial untuk difollow-up.</p>
    `,
  },
];

export default function BlogDetail() {
  const params = useParams();

  // Mencari post berdasarkan slug yang ada di URL
  // Jika URL-nya /blog/strategi-ekspor-eropa, maka params.slug adalah 'strategi-ekspor-eropa'
  const post = allPosts.find((p) => p.slug === params.slug) || allPosts[0];

  if (!post) {
    return <div className="py-24 text-center">Artikel tidak ditemukan.</div>;
  }

  const shareToWhatsApp = () => {
    const url = window.location.href;
    const text = `Baca artikel menarik ini: ${post.title} - ${url}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen">
        <article className="bg-white py-24 sm:py-32">
          <div className="mx-auto max-w-3xl px-6 lg:px-8">
            {/* Tombol Kembali */}
            <div className="mb-8">
              <a
                href="/blog"
                className="flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-500 transition"
              >
                <ArrowLeftIcon className="h-4 w-4" /> Kembali ke Blog
              </a>
            </div>

            {/* Header Artikel */}
            <header className="mb-12">
              <div className="flex items-center gap-x-4 text-xs mb-6">
                <span className="relative z-10 rounded-full bg-indigo-50 px-3 py-1.5 font-medium text-indigo-600">
                  {post.category}
                </span>
              </div>
              <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-5xl leading-tight">
                {post.title}
              </h1>

              <div className="mt-8 flex flex-wrap items-center gap-6 text-sm text-gray-500 border-y border-gray-100 py-4">
                <div className="flex items-center gap-2">
                  <UserIcon className="h-4 w-4" /> {post.author}
                </div>
                <div className="flex items-center gap-2">
                  <CalendarIcon className="h-4 w-4" /> {post.date}
                </div>
              </div>
            </header>

            {/* Gambar Utama */}
            <div className="relative aspect-[16/9] w-full mb-12 overflow-hidden rounded-3xl shadow-lg">
              <img
                src={post.imageUrl}
                alt={post.title}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>

            {/* Konten Artikel */}
            <div
              className="prose prose-lg prose-indigo mx-auto text-gray-600 prose-headings:text-gray-900 prose-blockquote:border-indigo-500"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            {/* Footer Artikel & Share */}
            <footer className="mt-16 pt-8 border-t border-gray-100">
              <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
                <div className="flex items-center gap-2">
                  <TagIcon className="h-5 w-5 text-gray-400" />
                  <div className="flex gap-2 text-xs font-medium text-gray-600">
                    <span className="bg-gray-100 px-3 py-1 rounded-full">
                      #RancangDigital
                    </span>
                    <span className="bg-gray-100 px-3 py-1 rounded-full">
                      #{post.category}
                    </span>
                    <span className="bg-gray-100 px-3 py-1 rounded-full">
                      #UMKMGlobal
                    </span>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={shareToWhatsApp}
                    className="text-sm font-semibold text-white bg-green-500 px-6 py-2.5 rounded-xl hover:bg-green-600 transition shadow-md flex items-center gap-2"
                  >
                    Share ke WhatsApp
                  </button>
                </div>
              </div>
            </footer>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
