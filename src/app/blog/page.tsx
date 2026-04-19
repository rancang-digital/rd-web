"use client"

import React, { useState } from 'react'
import { CalendarIcon, UserIcon, ArrowRightIcon } from '@heroicons/react/24/outline'
import Navbar from '@/components/navbar';
import CTASection from '@/components/cta-section';
import Footer from '@/components/footer';

// 1. Data Post (Pastikan slug sesuai dengan yang ada di halaman detail)
const allPosts = [
  {
    id: 1,
    slug: "strategi-ekspor-eropa",
    title: "Strategi Jitu Menembus Pasar Eropa untuk Produk Lokal",
    date: "Apr 19, 2026",
    category: "Ekspor",
    author: "Admin Rancang",
    description: "Pelajari standar regulasi CE dan sertifikasi produk yang dibutuhkan agar produk lokal Anda diterima di pasar Uni Eropa.",
    imageUrl: "https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 2,
    slug: "keunggulan-nestjs",
    title: "Mengapa Kami Menggunakan NestJS untuk Backend Skala Besar",
    date: "Apr 15, 2026",
    category: "Teknologi",
    author: "Dev Team",
    description: "Bedah teknis keunggulan arsitektur NestJS dan TypeScript dalam membangun sistem API yang stabil dan scalable.",
    imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 3,
    slug: "seo-internasional-umkm",
    title: "Optimasi SEO Internasional untuk Website UMKM",
    date: "Apr 10, 2026",
    category: "Digital Marketing",
    author: "SEO Specialist",
    description: "Cara menggunakan tag hreflang dan riset keyword mancanegara agar produk Anda muncul di Google luar negeri.",
    imageUrl: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 4,
    slug: "prisma-orm-mysql",
    title: "Manajemen Database Modern dengan Prisma dan MySQL",
    date: "Apr 05, 2026",
    category: "Teknologi",
    author: "Dev Team",
    description: "Mengenal efisiensi Prisma ORM dalam mengelola skema database kompleks tanpa harus menulis query SQL secara manual.",
    imageUrl: "https://images.unsplash.com/photo-1544380903-58611818e774?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 5,
    slug: "ui-ux-modern-klasik",
    title: "Psikologi Warna: Desain Web Modern vs Klasik Jawa",
    date: "Mar 30, 2026",
    category: "Design",
    author: "Creative Director",
    description: "Bagaimana perpaduan estetika modern dan elemen tradisional Jawa dapat meningkatkan kredibilitas brand di mata buyer internasional.",
    imageUrl: "https://images.unsplash.com/photo-1586717791821-3f44a563eb4c?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 6,
    slug: "keamanan-jwt-web",
    title: "Standar Keamanan JWT pada Aplikasi Web",
    date: "Mar 25, 2026",
    category: "Teknologi",
    author: "Security Engineer",
    description: "Melindungi data sensitif pengguna dengan implementasi JSON Web Token (JWT) dan enkripsi tingkat lanjut pada sistem backend.",
    imageUrl: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 7,
    slug: "branding-umkm-global",
    title: "Tips Membangun Personal Brand untuk Owner UMKM",
    date: "Mar 20, 2026",
    category: "Branding",
    author: "Admin Rancang",
    description: "Langkah strategis membangun kepercayaan klien melalui konten edukatif dan portofolio proyek yang transparan.",
    imageUrl: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 8,
    slug: "core-web-vitals-speed",
    title: "Mengenal Core Web Vitals untuk Performa Web",
    date: "Mar 15, 2026",
    category: "Teknologi",
    author: "Dev Team",
    description: "Cara mengoptimasi LCP, FID, dan CLS agar website Anda memiliki performa maksimal dan disukai algoritma Google.",
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 9,
    slug: "marketing-b2b-ekspor",
    title: "Strategi Marketing B2B Mendapatkan Buyer Global",
    date: "Mar 10, 2026",
    category: "Ekspor",
    author: "Marketing",
    description: "Memanfaatkan LinkedIn Ads dan optimasi profil perusahaan untuk menarik minat distributor dari mancanegara.",
    imageUrl: "https://images.unsplash.com/photo-1553729459-efe14ef6055d?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 10,
    slug: "chatbot-ai-sales",
    title: "Masa Depan AI: Chatbot Meningkatkan Sales UMKM",
    date: "Mar 05, 2026",
    category: "Teknologi",
    author: "Admin Rancang",
    description: "Integrasi teknologi kecerdasan buatan dalam layanan pelanggan untuk efisiensi bisnis 24/7 tanpa menguras biaya operasional.",
    imageUrl: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800",
  },

  
];

const categories = ["Semua", "Ekspor", "Teknologi", "Digital Marketing", "Design", "Branding"];

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("Semua");

  const filteredPosts = activeCategory === "Semua" 
    ? allPosts 
    : allPosts.filter(post => post.category === activeCategory);

  return (
    <>
      <Navbar />

      <main  className="min-h-screen">
        <div className="py-24 px-6 text-center">
          <div className="max-w-7xl mx-auto pt-10">
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
              Wawasan Rancang Digital
            </h1>
            <p className="mt-6 text-lg leading-8 text-indigo-100 max-w-2xl mx-auto">
              Temukan artikel mendalam tentang teknologi web, strategi ekspor global, dan cara menumbuhkan bisnis digital Anda.
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 mt-10">
            <div className="flex flex-wrap gap-2 justify-center">
                {categories.map((cat) => (
                    <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                        activeCategory === cat 
                        ? "bg-indigo-600 text-white shadow-md" 
                        : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
                    }`}
                    >
                    {cat}
                    </button>
                ))}
            </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 mt-16 pb-24">
          <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {filteredPosts.map((post) => (
              <article 
                key={post.id} 
                className="flex flex-col items-start bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 border border-gray-100"
              >
                <div className="relative w-full aspect-[16/9]">
                    <img src={post.imageUrl} alt={post.title} className="absolute inset-0 h-full w-full object-cover" />
                    <div className="absolute top-4 left-4">
                        <span className="bg-indigo-600 text-white text-[10px] uppercase tracking-widest font-bold px-3 py-1 rounded-lg shadow-lg">
                            {post.category}
                        </span>
                    </div>
                </div>
                <div className="p-8 flex flex-col flex-1">
                    <h2 className="text-xl font-bold text-gray-900 mb-4 line-clamp-2 hover:text-indigo-600 transition">
                        <a href={`/blog/${post.slug}`}>{post.title}</a>
                    </h2>
                    <p className="text-gray-600 text-sm leading-relaxed mb-6 line-clamp-3">
                        {post.description}
                    </p>
                    <div className="mt-auto pt-6 border-t border-gray-50 w-full">
                        <a href={`/blog/${post.slug}`} className="flex items-center gap-2 text-sm font-bold text-indigo-600 hover:text-indigo-800 transition">
                            Baca Selengkapnya <ArrowRightIcon className="h-4 w-4" />
                        </a>
                    </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <CTASection />
      </main>

      <Footer />
    </>
  )
}