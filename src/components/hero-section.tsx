"use client";

export default function HeroSection() {
  return (
    <section id="home">
      <div className="relative bg-dark">
        <div className="mx-auto max-w-7xl lg:grid lg:grid-cols-12 lg:gap-x-8 lg:px-8">
          {/* LEFT */}
          <div className="px-6 pt-10 pb-24 sm:pb-32 lg:col-span-7 lg:px-0 lg:pt-40 lg:pb-48 xl:col-span-6">
            <div className="mx-auto max-w-lg lg:mx-0">
              {/* Badge */}
              <div className="hidden sm:mt-32 sm:flex lg:mt-16">
                <div className="relative rounded-full px-4 py-1 text-sm text-gray-300 ring-1 ring-white/10 hover:ring-accent/50">
                  Solusi Digital untuk Bisnis Anda{" "}
                  <a
                    href="#services"
                    className="font-semibold text-accent ml-1"
                  >
                    Lihat detail →
                  </a>
                </div>
              </div>

              {/* Title */}
              <h1 className="mt-24 text-5xl font-bold tracking-tight text-white sm:mt-10 sm:text-7xl leading-tight">
                Ubah Website Anda Jadi Mesin{" "}
                <span className="text-accent">Penghasil Leads & Penjualan</span>
              </h1>

              {/* Subtitle */}
              <p className="mt-8 text-lg text-gray-300 sm:text-xl">
                Kami membantu bisnis Anda lebih rapi, cepat, dan menghasilkan
                dengan solusi digital modern
              </p>

              {/* CTA */}
              <div className="mt-10 flex items-center gap-x-6">
                <a
                  href="#"
                  className="rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white shadow hover:bg-primary/90 transition"
                >
                  Konsultasi Gratis Sekarang
                </a>

                <a
                  href="#portofolio"
                  className="text-sm font-semibold text-accent hover:underline"
                >
                  Lihat Portofolio →
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative lg:col-span-5 lg:-mr-8 xl:absolute xl:inset-0 xl:left-1/2 xl:mr-0">
            <img
              alt="Hero Image"
              src="/images/hero.webp" // <-- diganti dari URL Unsplash
              className="aspect-3/2 w-full object-cover lg:absolute lg:inset-0 lg:h-full opacity-80"
            />

            {/* Overlay biar kontras */}
            <div className="absolute inset-0 bg-dark/40"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
