import React from 'react';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import BestsellingPlants from '../components/BestsellingPlants';
import AboutUsSection from '../components/AboutUsSection';
import CategoriesSection from '../components/CategoriesSection';
import TestimonialSection from '../components/TestimonialSection';
import Footer from '../components/Footer';

export default function HomePage() {
  return (
    <div className="relative overflow-hidden font-poppins">
      <Header />
      <HeroSection />
      <BestsellingPlants />
      <AboutUsSection />
      <CategoriesSection />
      <TestimonialSection />
      <Footer />
    </div>
  );
}