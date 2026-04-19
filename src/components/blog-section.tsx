"use client"

const posts = [
  {
    id: 1,
    title: 'Strategi Jitu Menembus Pasar Eropa untuk Produk Lokal',
    href: '/blog/strategi-ekspor-eropa',
    description: 'Pelajari standar regulasi CE dan sertifikasi produk yang dibutuhkan agar produk lokal Anda diterima di pasar Uni Eropa.',
    date: 'Apr 19, 2026',
    category: { title: 'Ekspor', href: '/blog?category=ekspor' },
    imageUrl: 'https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 2,
    title: 'Mengapa Kami Menggunakan NestJS untuk Backend Skala Besar',
    href: '/blog/keunggulan-nestjs-backend',
    description: 'Bedah teknis keunggulan arsitektur NestJS dan TypeScript dalam membangun sistem API yang stabil, aman, dan scalable.',
    date: 'Apr 15, 2026',
    category: { title: 'Teknologi', href: '/blog?category=teknologi' },
    imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 3,
    title: 'Optimasi SEO Internasional untuk Website UMKM',
    href: '/blog/seo-internasional-umkm',
    description: 'Cara menggunakan tag hreflang dan riset keyword mancanegara agar produk Anda muncul di hasil pencarian Google luar negeri.',
    date: 'Apr 10, 2026',
    category: { title: 'Digital Marketing', href: '/blog?category=marketing' },
    imageUrl: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 4,
    title: 'Manajemen Database Modern dengan Prisma dan MySQL',
    href: '/blog/prisma-orm-mysql',
    description: 'Mengenal efisiensi Prisma ORM dalam mengelola skema database kompleks tanpa harus menulis query SQL secara manual.',
    date: 'Apr 05, 2026',
    category: { title: 'Teknologi', href: '/blog?category=teknologi' },
    imageUrl: 'https://images.unsplash.com/photo-1544380903-58611818e774?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 5,
    title: 'Psikologi Warna: Desain Web Modern vs Klasik Jawa',
    href: '/blog/ui-ux-konversi-bisnis',
    description: 'Bagaimana perpaduan estetika modern dan elemen tradisional Jawa dapat meningkatkan kredibilitas brand di mata buyer.',
    date: 'Mar 30, 2026',
    category: { title: 'Design', href: '/blog?category=design' },
    imageUrl: 'https://images.unsplash.com/photo-1586717791821-3f44a563eb4c?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 6,
    title: 'Standar Keamanan JWT pada Aplikasi Web Rancang Digital',
    href: '/blog/keamanan-data-web',
    description: 'Melindungi data sensitif pengguna dengan implementasi JSON Web Token (JWT) dan enkripsi tingkat lanjut pada sistem backend.',
    date: 'Mar 25, 2026',
    category: { title: 'Teknologi', href: '/blog?category=teknologi' },
    imageUrl: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 7,
    title: 'Tips Membangun Personal Brand untuk Owner Digital Agency',
    href: '/blog/branding-umkm-global',
    description: 'Langkah strategis membangun kepercayaan klien melalui konten edukatif dan portofolio proyek yang transparan.',
    date: 'Mar 20, 2026',
    category: { title: 'Branding', href: '/blog?category=branding' },
    imageUrl: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 8,
    title: 'Mengenal Core Web Vitals: Mengapa Speed Website Itu Vital',
    href: '/blog/performa-web-vitals',
    description: 'Cara mengoptimasi LCP, FID, dan CLS agar website Anda memiliki performa maksimal dan disukai oleh algoritma Google terbaru.',
    date: 'Mar 15, 2026',
    category: { title: 'Teknologi', href: '/blog?category=teknologi' },
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 9,
    title: 'Strategi Marketing B2B untuk Mendapatkan Buyer Global',
    href: '/blog/marketing-b2b-global',
    description: 'Memanfaatkan LinkedIn Ads dan optimasi profil perusahaan untuk menarik minat distributor dari mancanegara.',
    date: 'Mar 10, 2026',
    category: { title: 'Ekspor', href: '/blog?category=ekspor' },
    imageUrl: 'https://images.unsplash.com/photo-1553729459-efe14ef6055d?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 10,
    title: 'Masa Depan AI: Bagaimana Chatbot Meningkatkan Sales UMKM',
    href: '/blog/ai-bisnis-masa-depan',
    description: 'Integrasi teknologi kecerdasan buatan dalam layanan pelanggan untuk efisiensi bisnis 24/7 tanpa menguras biaya operasional.',
    date: 'Mar 05, 2026',
    category: { title: 'Teknologi', href: '/blog?category=teknologi' },
    imageUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800',
  },
]
export default function BlogSection() {
  const latestPosts = posts.slice(0, 3);
  
  return (
    <section  className="py-20 px-4 bg-gradient-to-b from-[#F8FAFC] to-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-x-8 gap-y-16 lg:grid-cols-4 lg:items-start">
          
          {/* KOLOM 1: Judul & Deskripsi (Sticky Desktop) */}
          <div className="lg:sticky lg:top-28 lg:pr-8">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Wawasan & Berita Terbaru
            </h2>
            <p className="mt-4 text-lg leading-8 text-gray-600">
              Tips seputar ekspor, teknologi web, dan pertumbuhan bisnis digital untuk skala internasional.
            </p>
            <div className="mt-8">
              <a 
                href="/blog" 
                className="text-sm font-bold text-indigo-600 hover:text-indigo-500 inline-flex items-center gap-1 transition"
              >
                Lihat Semua<span aria-hidden="true">&rarr;</span>
              </a>
            </div>
          </div>

          {/* KOLOM 2, 3, 4: Grid Artikel */}
          <div className="lg:col-span-3 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-3">
            {latestPosts.map((post) => (
              /* KUNCI PERBAIKAN: Menambahkan class 'relative' agar span absolute terkunci di sini */
              <article key={post.id} className="relative flex flex-col h-full group">
                
                {/* Image Container */}
                <div className="relative w-full aspect-[3/2] overflow-hidden rounded-2xl bg-gray-100">
                  <img
                    src={post.imageUrl}
                    alt={post.title}
                    className="absolute inset-0 h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Overlay shadow halus di atas gambar */}
                  <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-gray-900/10" />
                </div>
                
                {/* Content Container */}
                <div className="flex flex-1 flex-col mt-6">
                  {/* Meta: Date & Category */}
                  <div className="flex items-center gap-x-4 text-xs">
                    <time dateTime={post.date} className="text-gray-500 font-medium">
                      {post.date}
                    </time>
                    <a 
                      href={post.category.href} 
                      className="relative z-10 rounded-full bg-indigo-50 px-3 py-1.5 font-bold text-indigo-600 hover:bg-indigo-100 transition"
                    >
                      {post.category.title}
                    </a>
                  </div>
                  
                  {/* Title & Description */}
                  <div className="flex-1">
                    <h3 className="mt-4 text-lg font-bold leading-6 text-gray-900 group-hover:text-indigo-600 transition duration-300 line-clamp-2">
                      <a href={post.href}>
                        {/* Span ini membuat seluruh area <article> bisa diklik tanpa bocor ke luar */}
                        <span className="absolute inset-0" aria-hidden="true" />
                        {post.title}
                      </a>
                    </h3>
                    <p className="mt-4 text-sm leading-6 text-gray-600 line-clamp-3">
                      {post.description}
                    </p>
                  </div>

                 
                </div>
              </article>
            ))}
          </div>
          
        </div>
      </div>
    </section>
  )
}