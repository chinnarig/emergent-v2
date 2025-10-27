import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Stats from '../components/Stats';
import Features from '../components/Features';
import Solutions from '../components/Solutions';
import Integrations from '../components/Integrations';
import Pricing from '../components/Pricing';
import Testimonials from '../components/Testimonials';
import FAQs from '../components/FAQs';
import CTA from '../components/CTA';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Stats />
      <Features />
      <Solutions />
      <Integrations />
      <Pricing />
      <Testimonials />
      <FAQs />
      <CTA />
      <Footer />
    </div>
  );
};

export default Home;
