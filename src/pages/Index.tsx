import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Stats from "@/components/Stats";
import Team from "@/components/Team";
import AppShowcase from "@/components/AppShowcase";
import DeviceShowcase from "@/components/DeviceShowcase";
import PredictiveAI from "@/components/PredictiveAI";
import Benefits from "@/components/Benefits";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <div id="hero">
        <Hero />
      </div>
      <div id="about">
        <About />
      </div>
      <Stats />
      <div id="team">
        <Team />
      </div>
      <div id="app">
        <AppShowcase />
      </div>
      <div id="device">
        <DeviceShowcase />
      </div>
      <div id="predictive">
        <PredictiveAI />
      </div>
      <div id="benefits">
        <Benefits />
      </div>
      <div id="testimonials">
        <Testimonials />
      </div>
      <div id="contact">
        <Contact />
      </div>
      <div id="faq">
        <FAQ />
      </div>
      <Footer />
    </div>
  );
};

export default Index;