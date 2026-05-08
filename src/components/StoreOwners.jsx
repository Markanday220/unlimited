import React from 'react';
import { motion } from 'framer-motion';

const StoreOwners = () => {
  const owners = [
    {
      name: 'SACHIN AGGARWAL',
      image: '/18 (2).jpg',
    },
    {
      name: 'VARUN AGGARWAL',
      image: '/18 (3).jpg',
    },
    {
      name: 'VIVEK AGARWAL',
      image: '/18 (1).jpg',
    },
  ];

  return (
    <section className="py-12 lg:py-16 bg-beige">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h2 className="text-2xl lg:text-3xl font-display font-bold text-charcoal mb-3">
            MEET OUR STORE OWNERS
          </h2>
          <p className="text-sm lg:text-base text-charcoal/80 max-w-xl mx-auto">
            Meet the passionate store owners bringing fashion, lifestyle, and exceptional service to cities across India.
          </p>
        </motion.div>

        {/* Owners Grid */}
        <div className="grid md:grid-cols-3 gap-4 lg:gap-6">
          {owners.map((owner, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group"
            >
              {/* Owner Image */}
              <div className="relative overflow-hidden rounded-2xl mb-3 bg-white">
                <motion.img
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.4 }}
                  src={owner.image}
                  alt={owner.name}
                  className="w-full aspect-square object-contain"
                />
              </div>

              {/* Owner Name */}
              <div className="text-center">
                <h3 className="text-base lg:text-lg font-bold text-charcoal">
                  {owner.name}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StoreOwners;
