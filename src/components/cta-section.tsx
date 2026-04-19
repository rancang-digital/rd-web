"use client";

export default function CTASection() {
  const phone = "+6281255321955";
  const message =
    "Halo, saya ingin konsultasi website / sistem untuk bisnis saya";

  return (
    <section id="contact">
      <div className="bg-gradient-to-b from-[#F8FAFC] to-[#E0F2F1] py-24 px-6">
        <div className="max-w-5xl mx-auto">
          {/* CARD */}
          <div className="bg-[#006E6F] rounded-3xl p-10 sm:p-14 text-center shadow-2xl relative overflow-hidden">
            {/* EFFECT */}
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top,_#ffffff,_transparent)]"></div>

            <div className="relative">
              {/* TITLE */}
              <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
                Siap Menembus Pasar Dunia? <br />
                <span className="text-[#ECCA81]">
                  Bangun Infrastruktur Digital yang Mengubah Klik Menjadi
                  Kontrak Ekspor.
                </span>
              </h2>

              {/* DESC */}
              <p className="mt-5 text-white/80 max-w-xl mx-auto">
                Konsultasi Gratis: Bangun Infrastruktur Digital Anda dari Nol
                hingga Siap Beroperasi di Pasar Global.
              </p>

              {/* TRUST */}
              <div className="mt-6 flex flex-wrap justify-center gap-4 text-sm text-white/70">
                <span>✔ Respon cepat</span>
                <span>✔ Bisa custom</span>
                <span>✔ Support sampai jadi</span>
              </div>

              {/* CTA */}
              <div className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-4">
                <a
                  href={`https://wa.me/${phone}?text=${encodeURIComponent(message)}`}
                  target="_blank"
                  className="rounded-xl bg-[#ECCA81] px-8 py-3 font-bold text-[#26344F] shadow-lg hover:opacity-90 transition"
                >
                  Chat WhatsApp Sekarang
                </a>

                <a
                  href="#portfolio"
                  className="text-white hover:text-[#ECCA81] font-semibold transition"
                >
                  Lihat Portfolio →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
