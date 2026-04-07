"use client";

export default function SocialproofSection() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-5xl mx-auto text-center px-4">
        
        {/* TITLE */}
        <h2 className="text-3xl font-bold text-dark mb-10">
          Hasil yang bisa Anda dapatkan
        </h2>

        {/* CARDS */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="p-6 border rounded-xl shadow-sm hover:shadow-md transition">
            <h3 className="text-3xl font-bold text-primary">+120%</h3>
            <p className="text-gray-600 mt-2">Peningkatan leads</p>
          </div>

          <div className="p-6 border rounded-xl shadow-sm hover:shadow-md transition">
            <h3 className="text-3xl font-bold text-primary">2x</h3>
            <p className="text-gray-600 mt-2">Lebih banyak closing</p>
          </div>

          <div className="p-6 border rounded-xl shadow-sm hover:shadow-md transition">
            <h3 className="text-3xl font-bold text-primary">&lt; 3 detik</h3>
            <p className="text-gray-600 mt-2">Kecepatan loading</p>
          </div>
        </div>

        {/* DISCLAIMER */}
        <p className="mt-6 text-xs text-gray-400">
          *Berdasarkan hasil beberapa klien kami. Hasil dapat berbeda tergantung kondisi bisnis.
        </p>
      </div>
    </section>
  );
}