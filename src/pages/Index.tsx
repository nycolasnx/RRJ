import Hero from "@/components/Hero";
import About from "@/components/About";
import Stats from "@/components/Stats";
import Team from "@/components/Team";
import AppShowcase from "@/components/AppShowcase";
import DeviceShowcase from "@/components/DeviceShowcase";
import PredictiveAI from "@/components/PredictiveAI";
import Benefits from "@/components/Benefits";
import Contact from "@/components/Contact";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <About />
      <Stats />
      <Team />
      <AppShowcase />
      <DeviceShowcase />
      <PredictiveAI />
      <Benefits />
      <Contact />
      <FAQ />
      <Footer />
    </div>
  );
};

export default Index;