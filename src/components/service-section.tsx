"use client";

import { CheckCircle2, Monitor, Building, Activity } from "lucide-react";

export default function ServicesSection() {
  const services = [
    {
      icon: <Monitor className="w-10 h-10 text-primary" />,
      title: "Landing Page (Untuk jualan / closing)",
      price: "Mulai dari 500K",
      features: [
        "Design modern",
        "Mobile responsive",
        "SEO Optimized",
        "Fast loading",
      ],
      highlight: false,
    },
    {
      icon: <Building className="w-10 h-10 text-primary" />,
      title: "Company Profile (Untuk branding & trust)",
      price: "Mulai dari 1.5 juta",
      features: [
        "Website profesional",
        "Branding bisnis",
        "Portfolio showcase",
        "Contact integration",
      ],
      highlight: false,
    },
    {
      icon: <Activity className="w-10 h-10 text-primary" />,
      title: "Sistem / Dashboard (Untuk efisiensi bisnis)",
      price: "Mulai dari 10 juta",
      features: [
        "Dashboard analytics",
        "User management",
        "Custom features",
        "API integration",
        "Data export",
        "Real-time monitoring",
      ],
      highlight: true,
    },
  ];

  return (
    <section
      id="services"
      className="py-20 px-4 bg-gradient-to-b from-[#F8FAFC] to-white"
    >
      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <div className="text-center mb-16">
          <p className="text-primary font-semibold text-lg mb-2">
            Paket Layanan
          </p>

          <h2 className="text-4xl lg:text-5xl font-bold text-dark mb-4">
            Layanan Kami
          </h2>

          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Solusi digital untuk meningkatkan performa bisnis Anda
          </p>
        </div>

        {/* GRID */}
        <div className="grid md:grid-cols-3 gap-8 items-stretch">
          {services.map((service, index) => (
            <div
              key={index}
              className={`relative rounded-2xl p-8 flex flex-col h-full transition-all duration-300 hover:-translate-y-1 ${
                service.highlight
                  ? "bg-gradient-to-br from-primary/10 to-accent/20 border-2 border-primary shadow-2xl scale-105"
                  : "border border-[#006E6F]/20 bg-[#006E6F]/5 hover:border-primary/40 hover:shadow-xl"
              }`}
            >

              {/* BADGE */}
              {service.highlight && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-white px-4 py-1 rounded-full text-sm font-semibold shadow">
                  Paling Diminati
                </div>
              )}

              {/* CONTENT */}
              <div className="flex-grow">
                
                {/* ICON */}
                <div className="mb-4">{service.icon}</div>

                {/* TITLE */}
                <h3 className="text-2xl font-bold text-dark mb-2">
                  {service.title}
                </h3>

                {/* PRICE */}
                <p className="text-accent font-bold text-lg mb-6">
                  {service.price}
                </p>

                {/* FEATURES */}
                <ul className="space-y-3 mb-6 min-h-[180px]">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex gap-3 items-center">
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                      <span className="text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* BUTTON */}
              <button
                className={`mt-auto w-full rounded-xl font-semibold px-6 py-4 text-lg transition ${
                  service.highlight
                    ? "bg-primary hover:bg-primary/90 text-white shadow-lg"
                    : "bg-dark text-white hover:bg-dark/90"
                }`}
                onClick={() => {
                  const phone = "+6281255321955";
                  const message = `Halo, saya tertarik dengan paket ${service.title}`;
                  window.open(
                    `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
                    "_blank"
                  );
                }}
              >
                Konsultasi Sekarang
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}