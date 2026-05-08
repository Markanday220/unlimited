import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const CustomerMoments = () => {
  const scrollContainerRef = useRef(null);

  const testimonials = [
    {
      name: 'Priya Sharma',
      location: 'Rewari',
      rating: 5,
      text: 'Unlimited Zone has become our family\'s go-to destination for all occasions. The variety of brands and the quality of service is unmatched.',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80',
    },
    {
      name: 'Rajesh Kumar',
      location: 'Sadar Bazar, Gurugram',
      rating: 5,
      text: 'From formal wear to casual outfits, they have everything under one roof. The staff is knowledgeable and always ready to help.',
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80',
    },
    {
      name: 'Anita Desai',
      location: 'Sector 14, Gurugram',
      rating: 5,
      text: 'Shopping here is an experience! The ambiance, the collection, and the personalized attention make every visit special.',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80',
    },
    {
      name: 'Vikram Singh',
      location: 'Panipat',
      rating: 5,
      text: 'Best place for family shopping. My kids love the variety, and I appreciate the authentic brands at great prices.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
    },
    {
      name: 'Meera Patel',
      location: 'Hansi',
      rating: 5,
      text: 'The quality of products and the range of brands available is impressive. Highly recommend for family shopping!',
      image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&q=80',
    },
    {
      name: 'Arjun Reddy',
      location: 'Jaipur',
      rating: 5,
      text: 'Excellent customer service and great deals on premium brands. This is my favorite shopping destination.',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80',
    },
  ];

  const scroll = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = 450;
      const newScrollPosition = scrollContainerRef.current.scrollLeft + (direction === 'left' ? -scrollAmount : scrollAmount);
      scrollContainerRef.current.scrollTo({
        left: newScrollPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="py-24 lg:py-32 bg-white">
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
            Customer Stories
          </span>
          <h2 className="text-4xl lg:text-6xl font-display font-bold text-charcoal mt-4 mb-6">
            What Our Families Say
          </h2>
          <p className="text-lg text-charcoal/70 max-w-2xl mx-auto">
            Real experiences from real families who trust Unlimited Zone for their fashion needs
          </p>
        </motion.div>

        {/* Testimonials Slider */}
        <div className="relative">
          {/* Left Arrow */}
          <button
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
            aria-label="Scroll left"
          >
            <ChevronLeft size={24} className="text-charcoal" />
          </button>

          {/* Right Arrow */}
          <button
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
            aria-label="Scroll right"
          >
            <ChevronRight size={24} className="text-charcoal" />
          </button>

          {/* Testimonials Container */}
          <div
            ref={scrollContainerRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide scroll-smooth pb-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative flex-shrink-0 w-[400px]"
              >
                <div className="relative p-8 lg:p-10 bg-warm-cream rounded-3xl luxury-shadow hover:shadow-xl transition-all duration-500 overflow-hidden h-full">
                  {/* Quote Icon */}
                  <div className="absolute top-6 right-6 opacity-10">
                    <Quote size={80} className="text-gold" />
                  </div>

                  {/* Rating */}
                  <div className="flex space-x-1 mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} size={20} className="fill-gold text-gold" />
                    ))}
                  </div>

                  {/* Testimonial Text */}
                  <p className="text-lg text-charcoal/80 leading-relaxed mb-8 relative z-10">
                    "{testimonial.text}"
                  </p>

                  {/* Customer Info */}
                  <div className="flex items-center space-x-4">
                    <div className="relative">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-16 h-16 rounded-full object-cover ring-4 ring-white"
                      />
                      <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="absolute -bottom-1 -right-1 w-5 h-5 bg-gold rounded-full border-2 border-white"
                      ></motion.div>
                    </div>
                    <div>
                      <h4 className="font-bold text-charcoal">{testimonial.name}</h4>
                      <p className="text-sm text-charcoal/60">{testimonial.location}</p>
                    </div>
                  </div>

                  {/* Hover Effect Border */}
                  <motion.div
                    initial={{ scale: 0 }}
                    whileHover={{ scale: 1 }}
                    className="absolute inset-0 border-2 border-gold rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  ></motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {[
            { value: '4.9/5', label: 'Customer Rating' },
            { value: '50K+', label: 'Happy Families' },
            { value: '98%', label: 'Satisfaction Rate' },
            { value: '15+', label: 'Store Locations' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.7 + index * 0.1 }}
              className="text-center"
            >
              <div className="text-4xl lg:text-5xl font-display font-bold text-gold mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-charcoal/70">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
};

export default CustomerMoments;
