import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

import Hero from "./components/Hero";
import Features from "./components/Features";
import DemoPreview from "./components/DemoPreview";
import Pricing from "./components/Pricing";
import Footer from "./components/Footer";
import ShowcaseVideos from "./components/ShowcaseVideos";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import AboutDeveloper from "./components/AboutDeveloper";
import CallToAction from "./components/CallToAction";
import ScrollButtons from "./components/ScrollButtons";
import WhatsAppButton from "./components/WhatsAppButton";

function App() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: 'ease-in-out',
    });
  }, []);

  return (
    <div className="min-h-screen bg-[#FDF6E3] dark:bg-[#1a1a1a] text-gray-900 dark:text-white">
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Hero />
        <Features />
        <DemoPreview />
        <ShowcaseVideos />
        <Pricing />
        <Testimonials />
        <FAQ />
        <AboutDeveloper />
        <CallToAction />
        <ScrollButtons />
        <WhatsAppButton />
        <Footer />
      </main>
    </div>
  );
}

export default App;
