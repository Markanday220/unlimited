import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, ArrowRight } from 'lucide-react';

const StoreLocations = () => {
  const locations = [
    {
      city: 'Rewari',
      address: 'Main Market, Rewari, Haryana',
      phone: '+91 98765 43210',
      hours: '10:00 AM - 9:00 PM',
      image: '/20.jpg',
    },
    {
      city: 'Sadar Bazar, Gurugram',
      address: 'Sadar Bazar, Gurugram, Haryana',
      phone: '+91 98765 43211',
      hours: '10:00 AM - 9:00 PM',
      image: '/21.jpg',
    },
    {
      city: 'Sector 14, Gurugram',
      address: 'Sector 14 Market, Gurugram, Haryana',
      phone: '+91 98765 43212',
      hours: '10:00 AM - 9:00 PM',
      image: '/22.jpg',
    },
    {
      city: 'Panipat',
      address: 'GT Road, Panipat, Haryana',
      phone: '+91 98765 43213',
      hours: '10:00 AM - 9:00 PM',
      image: '/23.jpg',
    },
    {
      city: 'Hansi',
      address: 'Main Market, Hansi, Haryana',
      phone: '+91 98765 43214',
      hours: '10:00 AM - 9:00 PM',
      image: '/24.jpg',
    },
    {
      city: 'Jaipur',
      address: 'MI Road, Jaipur, Rajasthan',
      phone: '+91 98765 43215',
      hours: '10:00 AM - 9:00 PM',
      image: '/19.jpg',
    },
  ];

  return (
    <section id="locations" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 lg:mb-24"
        >
          <span className="text-sm tracking-[0.3em] uppercase text-gold font-medium">
            Visit Us
          </span>
          <h2 className="text-4xl lg:text-6xl font-display font-bold text-charcoal mt-4 mb-6">
            Store Locations
          </h2>
          <p className="text-lg text-charcoal/70 max-w-2xl mx-auto">
            Experience premium fashion at our stores across India. Visit us today and discover your perfect style.
          </p>
        </motion.div>

        {/* Locations Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {locations.map((location, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              {/* Image */}
              <div className="relative overflow-hidden rounded-3xl mb-6 luxury-shadow">
                <motion.img
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  src={location.image}
                  alt={location.city}
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 to-transparent"></div>
                
                {/* City Name Overlay */}
                <div className="absolute bottom-6 left-6">
                  <h3 className="text-3xl font-display font-bold text-white">
                    {location.city}
                  </h3>
                </div>
              </div>

              {/* Details */}
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <MapPin className="text-gold flex-shrink-0 mt-1" size={20} />
                  <p className="text-charcoal/80">{location.address}</p>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="text-gold flex-shrink-0" size={20} />
                  <a href={`tel:${location.phone}`} className="text-charcoal/80 hover:text-gold transition-colors">
                    {location.phone}
                  </a>
                </div>
                <div className="flex items-center space-x-3">
                  <Clock className="text-gold flex-shrink-0" size={20} />
                  <p className="text-charcoal/80">{location.hours}</p>
                </div>

                {/* Get Directions Link */}
                <motion.a
                  href="#"
                  whileHover={{ x: 5 }}
                  className="inline-flex items-center space-x-2 text-gold font-medium mt-4 group-hover:text-charcoal transition-colors"
                >
                  <span>Get Directions</span>
                  <ArrowRight size={16} />
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Expansion CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-20 text-center p-12 bg-beige/30 rounded-3xl"
        >
          <h3 className="text-3xl font-display font-bold text-charcoal mb-4">
            Want Unlimited Zone in Your City?
          </h3>
          <p className="text-lg text-charcoal/70 mb-8 max-w-2xl mx-auto">
            We're expanding across India. Partner with us and bring premium family fashion to your community.
          </p>
          <motion.a
            href="#franchise"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center space-x-2 px-8 py-4 bg-gold text-charcoal rounded-full font-medium hover:bg-gold/90 transition-colors duration-300"
          >
            <span>Explore Franchise Opportunity</span>
            <ArrowRight size={20} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default StoreLocations;
