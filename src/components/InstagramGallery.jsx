import React from 'react';
import { motion } from 'framer-motion';
import { Circle, Heart, MessageCircle } from 'lucide-react';

const InstagramGallery = () => {
  const images = [
    {
      url: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80',
      likes: '2.4K',
      comments: '156',
    },
    {
      url: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&q=80',
      likes: '3.1K',
      comments: '203',
    },
    {
      url: 'https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=600&q=80',
      likes: '1.8K',
      comments: '142',
    },
    {
      url: 'https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=600&q=80',
      likes: '2.9K',
      comments: '187',
    },
    {
      url: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&q=80',
      likes: '2.2K',
      comments: '165',
    },
    {
      url: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=600&q=80',
      likes: '3.5K',
      comments: '221',
    },
  ];

  return (
    <section className="py-24 lg:py-32 bg-warm-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-3 mb-4">
            <Circle className="text-gold" size={32} />
            <span className="text-sm tracking-[0.3em] uppercase text-gold font-medium">
              Follow Us
            </span>
          </div>
          <h2 className="text-4xl lg:text-6xl font-display font-bold text-charcoal mb-6">
            #UnlimitedZoneStyle
          </h2>
          <p className="text-lg text-charcoal/70 max-w-2xl mx-auto mb-8">
            Join our fashion community and get inspired by real style moments from our customers
          </p>
          <motion.a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center space-x-2 px-8 py-4 bg-charcoal text-white rounded-full font-medium hover:bg-gold transition-colors duration-300"
          >
            <Circle size={20} />
            <span>Follow @unlimitedzone</span>
          </motion.a>
        </motion.div>

        {/* Masonry Gallery */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6">
          {images.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-3xl luxury-shadow cursor-pointer"
              style={{
                gridRow: index % 3 === 0 ? 'span 2' : 'span 1',
              }}
            >
              {/* Image */}
              <motion.img
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.6 }}
                src={image.url}
                alt={`Instagram post ${index + 1}`}
                className="w-full h-full object-cover"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              {/* Hover Content */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileHover={{ opacity: 1, y: 0 }}
                className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500"
              >
                <div className="flex items-center space-x-6 text-white">
                  <div className="flex items-center space-x-2">
                    <Heart className="fill-white" size={24} />
                    <span className="font-medium">{image.likes}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MessageCircle size={24} />
                    <span className="font-medium">{image.comments}</span>
                  </div>
                </div>
              </motion.div>

              {/* Instagram Icon */}
              <div className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <Circle className="text-white" size={20} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16"
        >
          <p className="text-charcoal/70 mb-4">
            Tag us in your photos for a chance to be featured
          </p>
          <div className="inline-flex items-center space-x-2 px-6 py-3 bg-white rounded-full luxury-shadow">
            <span className="text-gold font-medium">#UnlimitedZoneStyle</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default InstagramGallery;
