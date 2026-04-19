"use client";

import { useState } from "react";
import { Dialog, DialogPanel } from "@headlessui/react";

const navigation = [
  { name: "Home", href: "/#home" },
  { name: "Portofolio", href: "/#portofolio" },
  { name: "Services", href: "/#services" },
  { name: "Contact", href: "/#contact" },
  { name: 'Blog', href: '/blog' }, // Tetap ke halaman blog
];

export default function Navbar() {
  const phone = "+6281255321955";
  const message =
    "Halo, saya ingin konsultasi website / sistem untuk bisnis saya";
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white text-gray-900 fixed w-full top-0 z-50 shadow-sm">
      {/* Navbar Desktop & Mobile */}
      <nav className="flex items-center justify-between px-4 py-4 lg:px-8 max-w-7xl mx-auto">
        {/* LOGO */}
        <div className="flex flex-1">
          <a href="/#home" className="flex items-center">
            <img
              src="/images/logo.png" // Ganti dengan path logo kamu
              alt="RancangDigital"
              className="h-8 w-auto"
            />
          </a>
        </div>

        {/* MOBILE MENU BUTTON */}
        <div className="flex lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="p-2 text-gray-700 hover:bg-gray-100 rounded-md transition"
          >
            ☰<span className="sr-only">Open main menu</span>
          </button>
        </div>

        {/* DESKTOP MENU */}
        <div className="hidden lg:flex gap-x-10">
          {navigation.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-sm font-semibold text-gray-700 hover:text-primary transition"
            >
              {item.name}
            </a>
          ))}
        </div>

        {/* DESKTOP CTA */}
        <div className="hidden lg:flex flex-1 justify-end">
          <a
            href={`https://wa.me/${phone}?text=${encodeURIComponent(message)}`}
            className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90 transition"
          >
            Konsultasi
          </a>
        </div>
      </nav>

      {/* MOBILE MENU */}
      <Dialog
        open={mobileMenuOpen}
        onClose={setMobileMenuOpen}
        className="lg:hidden"
      >
        {/* Overlay */}
        <div className="fixed inset-0 bg-black/30 z-40" />

        {/* Panel */}
        <DialogPanel className="fixed right-0 top-0 bottom-0 w-3/4 max-w-sm bg-white p-6 z-50 shadow-lg">
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <span className="font-bold text-lg text-gray-900">Menu</span>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="text-gray-700 p-2 hover:bg-gray-100 rounded-md transition"
            >
              ✕<span className="sr-only">Close menu</span>
            </button>
          </div>

          {/* Menu Items */}
          <div className="space-y-4">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block text-base font-medium text-gray-800 hover:text-primary transition"
              >
                {item.name}
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-6">
            <a
              href={`https://wa.me/${phone}?text=${encodeURIComponent(message)}`}
              className="block text-center bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90 transition"
            >
              Konsultasi
            </a>
          </div>
        </DialogPanel>
      </Dialog>
    </header>
  );
}
