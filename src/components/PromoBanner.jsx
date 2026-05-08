import React from 'react';
import { motion } from 'framer-motion';

const PromoBanner = () => {
  return (
    <section className="relative h-[400px] lg:h-[500px] overflow-hidden">
      {/* Background Image */}
      <div className="absolute  inset-0">
        <img
          src="/15.png"
          alt="Womenswear Collection"
          className="w-full h-full object-cover"
        />
        {/* Light Overlay */}
        <div className="absolute inset-0 bg-white/10"></div>
      </div>

      {/* Content */}
      <div className="relative h-full max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-end">
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-right"
        >
          <h2 className="text-4xl lg:text-6xl xl:text-7xl font-display font-bold text-white leading-tight mb-8">
            EXPLORE<br />
            WOMENSWEAR<br />
            COLLECTION
          </h2>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-4 bg-white/90 text-blue-900 rounded-full font-bold text-lg hover:bg-white transition-colors"
          >
            SHOP NOW
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default PromoBanner;
