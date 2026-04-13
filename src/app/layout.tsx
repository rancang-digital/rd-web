import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Rancang Digital - Solusi Digital Bisnis",
  description: "Website & sistem yang membantu bisnis Anda berkembang",
  icons: {
    icon: "images/logo_favicon.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "Rancang Digital",
    "image": "https://rancangdigital.my.id/images/logo_footer.png", // Tambahkan URL logo Anda
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Mayor Achmadi, Jetis, Wonorejo",
      "addressLocality": "Polokarto",
      "addressRegion": "Sukoharjo",
      "postalCode": "57555",
      "addressCountry": "ID"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": -7.611941430961775,
      "longitude": 110.88706055295769
    },
    "url": "https://rancangdigital.my.id",
    "telephone": "+6281263099617", // Opsional: Tambahkan nomor WA Anda
    "priceRange": "$$" 
  };

  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        {/* Penempatan Script JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}