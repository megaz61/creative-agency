import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CreativityStrategy from "@/components/CreativityStrategy";
import Services from "@/components/Services";
import FourSteps from "@/components/FourSteps";
import WhyWorkWithUs from "@/components/WhyWorkWithUs";
import FAQ from "@/components/FAQ";
import Testimonials from "@/components/Testimonials";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-dark-primary">
      <Navbar />
      <Hero />
      <CreativityStrategy />
      <Services />
      <FourSteps />
      <WhyWorkWithUs />
      <FAQ />
      <Testimonials />
      <Newsletter />
      <Footer />
    </div>
  );
}
