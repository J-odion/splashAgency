import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import About from "@/components/About";
import Solutions from "@/components/Solutions";
import Testimonials from "@/components/Testimonials";
import Portfolio from "@/components/Portfolio";
import VideoSection from "@/components/VideoSection";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";

const Index = () => {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Services />
      <About />
      <Solutions />
      <Testimonials />
      <Portfolio />
      <VideoSection />
      <Contact />
      <Footer />
      <BackToTop />
    </main>
  );
};

export default Index;
