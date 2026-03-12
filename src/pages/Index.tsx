import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import LeadPopup from "@/components/LeadPopup";
import Services from "@/components/Services";
import Advantages from "@/components/Advantages";
import Process from "@/components/Process";
import Pricing from "@/components/Pricing";
import Portfolio from "@/components/Portfolio";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="overflow-hidden">
      <LeadPopup />
      <Navbar />
      <Hero />
      <Services />
      <Advantages />
      <Process />
      <Pricing />
      <Portfolio />
      <Testimonials />
      <CTA />
      <Contact />
      <Footer />
    </main>
  );
};

export default Index;
