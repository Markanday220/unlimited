import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Award, Store, Users, TrendingUp } from 'lucide-react';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: 'https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=1920&q=80',
      title: 'AS REAL AS IT GETS',
      subtitle: 'SPRING SUMMER \'26',
      description: 'Discover authentic fashion for the entire family',
      cta: 'SHOP NOW',
    },
    // {
    //   image: '/family.jpg',
    //   title: 'COMPLETE FAMILY FASHION',
    //   subtitle: '75+ PREMIUM BRANDS',
    //   description: 'Where style meets tradition under one roof',
    //   cta: 'EXPLORE COLLECTIONS',
    // },
    {
      image: '/lady.jpg',
      title: 'TIMELESS ELEGANCE',
      subtitle: 'NEW ARRIVALS',
      description: 'Curated collections for every occasion',
      cta: 'DISCOVER MORE',
    },
    // {
    //   image: '/Family.png',
    //   title: 'TIMELESS ELEGANCE',
    //   subtitle: 'NEW ARRIVALS',
    //   description: 'Curated collections for every occasion',
    //   cta: 'DISCOVER MORE',
    // },
  ];

  const badges = [
    { icon: Award, text: '75+ Premium Brands' },
    { icon: Store, text: 'Since 2001' },
    { icon: Users, text: 'Family Fashion Destination' },
    { icon: TrendingUp, text: 'Growing Across India' },
  ];

  // Auto-advance slides
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="relative h-screen overflow-hidden bg-charcoal pt-20 lg:pt-24">
      {/* Slider Container */}
      <div className="relative h-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            className="absolute inset-0"
          >
            {/* Background Image */}
            <div className="absolute inset-0">
              <img
                src={slides[currentSlide].image}
                alt={slides[currentSlide].title}
                className="w-full h-full object-cover"
              />
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-charcoal/40 to-transparent"></div>
            </div>

            {/* Content */}
            <div className="relative h-full flex items-center">
              <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full">
                <div className="max-w-3xl">
                  {/* Subtitle */}
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                    className="mb-6"
                  >
                    <span className="text-sm lg:text-base tracking-[0.3em] uppercase text-gold font-medium">
                      {slides[currentSlide].subtitle}
                    </span>
                  </motion.div>

                  {/* Main Title */}
                  <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                    className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-display font-bold leading-[1.1] text-white mb-6"
                  >
                    {slides[currentSlide].title}
                  </motion.h1>

                  {/* Description */}
                  <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                    className="text-lg lg:text-xl text-white/90 mb-8 max-w-xl"
                  >
                    {slides[currentSlide].description}
                  </motion.p>

                  {/* CTA Button */}
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.6 }}
                  >
                    <motion.a
                      href="#collections"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="inline-block px-10 py-4 bg-pink text-charcoal rounded-none text-base font-bold tracking-wider hover:bg-gold hover:text-white transition-all duration-300"
                    >
                      {slides[currentSlide].cta}
                    </motion.a>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 w-12 h-12 lg:w-14 lg:h-14 bg-white/10 backdrop-blur-sm hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-300 z-10 group"
          aria-label="Previous slide"
        >
          <ChevronLeft className="text-white group-hover:scale-110 transition-transform" size={28} />
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 w-12 h-12 lg:w-14 lg:h-14 bg-white/10 backdrop-blur-sm hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-300 z-10 group"
          aria-label="Next slide"
        >
          <ChevronRight className="text-white group-hover:scale-110 transition-transform" size={28} />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center space-x-3 z-10">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`transition-all duration-300 ${
                index === currentSlide
                  ? 'w-12 h-1.5 bg-gold'
                  : 'w-8 h-1.5 bg-white/40 hover:bg-white/60'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Floating Badges - Bottom Right */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="absolute bottom-8 right-8 hidden lg:grid grid-cols-2 gap-4 z-10"
      >
        {badges.map((badge, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 + index * 0.1 }}
            className="flex items-center space-x-4 px-6 py-4 rounded-2xl bg-white/15 backdrop-blur-xl border border-white/25 shadow-2xl hover:bg-white/20 hover:scale-105 transition-all duration-300"
          >
            <badge.icon className="text-white drop-shadow-lg" size={28} strokeWidth={2} />
            <span className="text-sm font-bold text-white whitespace-nowrap drop-shadow-lg">{badge.text}</span>
          </motion.div>
        ))}
      </motion.div>

      {/* Mobile Badges - Below slider on mobile */}
      <div className="lg:hidden absolute bottom-20 left-0 right-0 px-6 z-10">
        <div className="grid grid-cols-2 gap-3">
          {badges.map((badge, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 + index * 0.1 }}
              className="flex items-center space-x-3 px-4 py-3 rounded-xl bg-white/15 backdrop-blur-xl border border-white/25 shadow-xl"
            >
              <badge.icon className="text-white drop-shadow-lg" size={20} strokeWidth={2} />
              <span className="text-xs font-bold text-white drop-shadow-lg">{badge.text}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
