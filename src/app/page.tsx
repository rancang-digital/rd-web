import CTASection from "@/components/cta-section";
import Footer from "@/components/footer";
import HeroSection from "@/components/hero-section";
import Navbar from "@/components/navbar";
import PortfolioSection from "@/components/portofolio-section";
import ServicesSection from "@/components/service-section";

export default function Home() {
  return (
        <main className="min-h-screen bg-background">
          <Navbar/>
          <HeroSection/>

          <PortfolioSection/>
          <ServicesSection/>

          <CTASection/>
          <Footer/>
          </main>

  );
}
