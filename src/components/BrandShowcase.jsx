import React from 'react';
import { motion } from 'framer-motion';

const BrandShowcase = () => {
  const brands = [
    { name: 'U.S. POLO ASSN.', color: '#003366', logo: 'text' },
    { name: 'celio*', color: '#000000', logo: 'text' },
    { name: 'parx', color: '#00BCD4', logo: 'text' },
    { name: 'MONTE CARLO', color: '#000000', logo: 'text' },
    { name: 'Raymond', color: '#DC143C', logo: 'text' },
    { name: 'PARK AVENUE', color: '#000000', logo: 'text' },
    { name: 'MUFTI', color: '#000000', logo: 'text' },
    { name: 'MUFTI', color: '#000000', logo: 'text' },
    { name: 'PUMA', color: '#000000', logo: 'text' },
    { name: 'John Players', color: '#8B4513', logo: 'text' },
    { name: "Levi's", color: '#DC143C', logo: 'text' },
    { name: 'SUPERDRY', color: '#FF4500', logo: 'text' },
    { name: 'KILLER', color: '#FF6600', logo: 'text' },
    { name: 'ARROW', color: '#000000', logo: 'text' },
    { name: 'FLYING MACHINE', color: '#DC143C', logo: 'text' },
    { name: 'ethnix', color: '#8B4513', logo: 'text' },
    { name: 'STATUS QUO', color: '#000000', logo: 'text' },
    { name: 'SWEET DREAMS', color: '#D3D3D3', logo: 'text' },
    { name: 'LINEN CLUB', color: '#2F5F7F', logo: 'text' },
    { name: 'GAS', color: '#000000', logo: 'text' },
    { name: 'CRIMSOUNE CLUB', color: '#8B0000', logo: 'text' },
    { name: 'Le Carpe', color: '#DC143C', logo: 'text' },
  ];

  return (
    <section id="brands" className="py-24 lg:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm tracking-[0.3em] uppercase text-gold font-medium">
            Premium Partners
          </span>
          <h2 className="text-4xl lg:text-6xl font-display font-bold text-charcoal mt-4 mb-6">
            75+ Iconic Brands
          </h2>
          <p className="text-lg text-charcoal/70 max-w-2xl mx-auto">
            We bring you the finest selection of national and international fashion brands
          </p>
        </motion.div>

        {/* Brand Grid - Using Image 15 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <img
            src="/15.png"
            alt="Premium Brands Collection"
            className="w-full rounded-2xl shadow-lg"
          />
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20"
        >
          {[
            { number: '75+', label: 'Premium Brands' },
            { number: '50K+', label: 'Happy Customers' },
            { number: '23+', label: 'Years Experience' },
            { number: '15+', label: 'Store Locations' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
              className="text-center p-6 rounded-2xl bg-white backdrop-blur-sm border border-gray-200"
            >
              <div className="text-4xl lg:text-5xl font-display font-bold text-gold mb-2">
                {stat.number}
              </div>
              <div className="text-sm text-charcoal/70">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default BrandShowcase;
