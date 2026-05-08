import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrendingProducts from './components/TrendingProducts';
import TrendingWomen from './components/TrendingWomen';
import TrendingKids from './components/TrendingKids';
import BrandShowcase from './components/BrandShowcase';
import StoreOwners from './components/StoreOwners';
import BrandLegacy from './components/BrandLegacy';
import StoreLocations from './components/StoreLocations';
import LifestyleStorytelling from './components/LifestyleStorytelling';
import CustomerMoments from './components/CustomerMoments';
import FranchiseOpportunity from './components/FranchiseOpportunity';
import Footer from './components/Footer';

function App() {
  return (
    <div className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <TrendingProducts />
      <TrendingWomen />
      <TrendingKids />
      <BrandShowcase />
      <StoreOwners />
      <BrandLegacy />
      <StoreLocations />
      <LifestyleStorytelling />
      <CustomerMoments />
      <FranchiseOpportunity />
      <Footer />
    </div>
  );
}

export default App;
