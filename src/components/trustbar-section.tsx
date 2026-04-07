"use client";
import { CheckCircle2 } from "lucide-react";

export default function TrustbarSection() {
  const items = [
    "Respon < 5 menit",
    "Sudah bantu 10+ bisnis",
    "Support sampai jadi",
    "Fokus hasil: leads & penjualan",
  ];

  return (
    <section className="bg-dark border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-3">
          {items.map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-2 text-sm text-gray-300"
            >
              <CheckCircle2 className="w-4 h-4 text-accent" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}