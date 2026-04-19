import BlogSection from "@/components/blog-section";
import CTASection from "@/components/cta-section";
import Footer from "@/components/footer";
import HeroSection from "@/components/hero-section";
import Navbar from "@/components/navbar";
import PortfolioSection from "@/components/portofolio-section";
import ServicesSection from "@/components/service-section";
import SocialproofSection from "@/components/socialproof-section";
import TestimoniSection from "@/components/testimoni-section";
import TrustbarSection from "@/components/trustbar-section";

export default function Home() {
  return (
        <main className="min-h-screen bg-background">
          <Navbar/>
          <HeroSection/>
                    <TrustbarSection/>


          <SocialproofSection/>
          <PortfolioSection/>
          <ServicesSection/>
          <BlogSection/>

          <TestimoniSection/>
          <CTASection/>
          <Footer/>
          </main>

  );
}
