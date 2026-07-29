import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AboutUs from "@/components/AboutUs";
import MenuSection from "@/components/MenuSection";
import Services from "@/components/Services";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import HowToOrder from "@/components/HowToOrder";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <AboutUs />
      <MenuSection />
      <Services />
      <Gallery />
      <Testimonials />
      <HowToOrder />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
}
