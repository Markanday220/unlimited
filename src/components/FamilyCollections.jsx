import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';

const FamilyCollections = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const collections = [
    {
      title: 'FOR MEN',
      subtitle: 'TAILORED TO PERFECTION',
      image: 'https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=800&q=80',
    },
    {
      title: 'FOR WOMEN',
      subtitle: 'BRING ON THE DESI AVATAR',
      image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80',
    },
    {
      title: 'FOR KIDS',
      subtitle: 'STYLES FOR LITTLE FASHIONISTAS',
      image: 'https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=800&q=80',
    },
  ];

  return (
    <section id="collections" ref={ref} className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 lg:mb-24"
        >
          <span className="text-sm tracking-[0.3em] uppercase text-gold font-medium">
            Our Collections
          </span>
          <h2 className="text-4xl lg:text-6xl font-display font-bold text-charcoal mt-4 mb-6">
            Fashion for Every Generation
          </h2>
          <p className="text-lg text-charcoal/70 max-w-2xl mx-auto">
            Discover curated collections that bring style and comfort to your entire family
          </p>
        </motion.div>

        {/* Collections Grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {collections.map((collection, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group relative overflow-hidden rounded-3xl luxury-shadow cursor-pointer"
            >
              {/* Image with Overlay */}
              <div className="relative h-[500px] overflow-hidden">
                <motion.img
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.6 }}
                  src={collection.image}
                  alt={collection.title}
                  className="w-full h-full object-cover"
                />
                
                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
                
                {/* Text Overlay */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
                  <motion.h3
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.3 + index * 0.2 }}
                    className="text-4xl lg:text-5xl font-display font-bold text-white mb-3 tracking-wider"
                  >
                    {collection.title}
                  </motion.h3>
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.4 + index * 0.2 }}
                    className="text-sm lg:text-base text-white/90 tracking-widest uppercase"
                  >
                    {collection.subtitle}
                  </motion.p>
                </div>

                {/* Hover Effect */}
                <div className="absolute inset-0 bg-gold/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FamilyCollections;
