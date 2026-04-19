'use-client'

export default function TestimoniSection() {
    return(
        <>
            <section className="py-20 bg-white">
  <div className="max-w-6xl mx-auto px-4 text-center">
    
    <h2 className="text-3xl font-bold text-[#26344F] mb-4">
      Apa Kata Klien Kami
    </h2>

    <p className="text-gray-600 mb-12">
Lebih dari sekadar website, kami merancang gerbang digital yang menghubungkan produk lokal Anda dengan buyer mancanegara.    </p>

    <div className="grid md:grid-cols-3 gap-8">
      
      {/* Testimoni 1 */}
      <div className="p-6 rounded-xl border shadow-sm text-left">
        <p className="text-gray-700 mb-4">
          "Setelah pakai website dari Rancang Digital, leads saya meningkat dan closing jadi lebih mudah."
        </p>
        <h4 className="font-semibold text-[#26344F]">Sri</h4>
        <p className="text-sm text-gray-500">Owner Berkahabadiwood</p>
      </div>

      {/* Testimoni 2 */}
      <div className="p-6 rounded-xl border shadow-sm text-left">
        <p className="text-gray-700 mb-4">
          "Dashboard yang dibuat sangat membantu operasional bisnis kami jadi lebih rapi dan efisien."
        </p>
        <h4 className="font-semibold text-[#26344F]">Kurnia</h4>
        <p className="text-sm text-gray-500">Video Creator</p>
      </div>

      {/* Testimoni 3 */}
      <div className="p-6 rounded-xl border shadow-sm text-left">
        <p className="text-gray-700 mb-4">
          "Website company profile kami jadi lebih profesional dan dipercaya klien dan mendapatkan pelanggan jadi lebih cepat"
        </p>
        <h4 className="font-semibold text-[#26344F]">Ali</h4>
        <p className="text-sm text-gray-500">Marketing Manager</p>
      </div>

    </div>
  </div>
</section>
        </>
    )    
}