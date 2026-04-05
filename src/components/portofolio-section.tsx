"use client";
import Image from "next/image";

export default function PortfolioSection() {
  const projects = [
    {
      id: 1,
      title: "Landing Page E-Commerce",
      category: "Landing Page",
      image: "/images/portofolio/landing-page.png",
      description: "Website penjualan online dengan konversi tinggi",
    },
    {
      id: 2,
      title: "Company Profile Startup Tech",
      category: "Company Profile",
      image: "/images/portofolio/company-profile.png",
      description: "Website profesional untuk startup teknologi",
    },
    {
      id: 3,
      title: "Dashboard Manajemen Bisnis",
      category: "Admin Dashboard",
      image: "/images/portofolio/admin-dashboard.png",
      description: "Sistem dashboard untuk monitoring bisnis real-time",
    },
  ];
  return (
    <section id="portfolio" className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* HEADER */}
        <div className="text-center mb-16">
          <p className="text-[#26344F]  font-semibold text-lg mb-2">
            Karya Kami
          </p>

          <h2 className="text-[#26344F]">Portfolio</h2>

          <p className="text-gray-600">
            Beberapa project yang telah membantu bisnis klien kami berkembang
          </p>
        </div>

        {/* GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group bg-white rounded-xl border border-gray-200 overflow-hidden hover:border-primary/40 hover:shadow-xl transition-all duration-300"
            >
              {/* IMAGE */}
              <div className="relative h-48 w-full flex items-center justify-center overflow-hidden rounded-t-xl">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>

              {/* CONTENT */}
              <div className="p-6">
                <p className="text-[#26344F]  text-sm font-semibold mb-2">
                  {project.category}
                </p>

                <h3 className="text-lg font-bold text-dark mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>

                <p className="text-gray-600 text-sm mb-4">
                  {project.description}
                </p>

                <button
                  className="text-primary hover:bg-primary/10 gap-2 p-0 h-auto font-semibold"
                  onClick={() => {
                    const phone = "62812345678";
                    const message = `Halo, saya ingin melihat detail project ${project.title}`;
                    window.open(
                      `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
                      "_blank",
                    );
                  }}
                >
                  Lihat Selengkapnya →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <button
            className="bg-primary hover:bg-primary/90 text-white rounded-full px-8"
            onClick={() => {
              const phone = "62812345678";
              const message =
                "Halo, saya ingin melihat portfolio lengkap Rancang Digital";
              window.open(
                `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
                "_blank",
              );
            }}
          >
            Lihat Semua Project
          </button>
        </div>
      </div>
    </section>
  );
}
