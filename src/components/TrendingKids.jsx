import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Heart, ChevronLeft, ChevronRight } from 'lucide-react';

const TrendingKids = () => {
  const scrollContainerRef = useRef(null);

  const products = [
    {
      id: 1,
      name: "Colorful Printed Kids T-Shirt",
      originalPrice: '₹999',
      salePrice: '₹499',
      discount: '50%',
      image: '/10.png',
    },
    {
      id: 2,
      name: "Casual Fit Kids Shirt",
      originalPrice: '₹1,299',
      salePrice: '₹649',
      discount: '50%',
      image: '/11.png',
    },
    {
      id: 3,
      name: "Stylish Kids Denim Jacket",
      originalPrice: '₹1,999',
      salePrice: '₹999',
      discount: '50%',
      image: '/12.png',
    },
    {
      id: 4,
      name: "Comfortable Kids Casual Wear",
      originalPrice: '₹1,499',
      salePrice: '₹749',
      discount: '50%',
      image: '/13.png',
    },
    {
      id: 5,
      name: "Trendy Kids Fashion Top",
      originalPrice: '₹1,199',
      salePrice: '₹599',
      discount: '50%',
      image: '/14.png',
    },
  ];

  const scroll = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = 320;
      const newScrollPosition = scrollContainerRef.current.scrollLeft + (direction === 'left' ? -scrollAmount : scrollAmount);
      scrollContainerRef.current.scrollTo({
        left: newScrollPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl lg:text-4xl font-display font-bold text-charcoal mb-2">
            TRENDING DRIPS IN KIDS
          </h2>
        </motion.div>

        {/* Products Carousel */}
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

          {/* Products Grid */}
          <div
            ref={scrollContainerRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide scroll-smooth pb-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex-shrink-0 w-[280px] group cursor-pointer"
              >
                {/* Product Image */}
                <div className="relative bg-white rounded-2xl overflow-hidden mb-4 h-[380px]">
                  {/* Wishlist Button */}
                  <button
                    className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-gray-50 transition-colors z-10 shadow-md"
                    aria-label="Add to wishlist"
                  >
                    <Heart size={20} className="text-charcoal" />
                  </button>

                  {/* Product Image */}
                  <motion.img
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.4 }}
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-contain"
                  />
                </div>

                {/* Product Info */}
                <div className="space-y-2">
                  <h3 className="text-sm text-charcoal/80 line-clamp-2 group-hover:text-gold transition-colors">
                    {product.name}
                  </h3>
                  <div className="flex items-center gap-3">
                    <p className="text-sm text-charcoal/50 line-through">
                      {product.originalPrice}
                    </p>
                    <p className="text-lg font-bold text-charcoal">
                      {product.salePrice}
                    </p>
                    <span className="text-xs font-bold text-red-600">
                      {product.discount}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center gap-2 mt-8">
          <div className="w-12 h-1 bg-charcoal rounded-full"></div>
          <div className="w-12 h-1 bg-charcoal/20 rounded-full"></div>
          <div className="w-12 h-1 bg-charcoal/20 rounded-full"></div>
        </div>
      </div>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
};

export default TrendingKids;
