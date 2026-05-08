import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Heart, ChevronLeft, ChevronRight } from 'lucide-react';

const TrendingProducts = () => {
  const scrollContainerRef = useRef(null);

  const products = [
    {
      id: 1,
      name: "Mustard & Blue Checks Moderno Fit Men's Shirt",
      originalPrice: '₹2,999',
      salePrice: '₹1,499',
      discount: '50%',
      image: '/5.png',
      collection: '',
    },
    {
      id: 2,
      name: "Grey Comfort Fit Regular Collar Men's Shirt",
      originalPrice: '₹2,499',
      salePrice: '₹1,249',
      discount: '50%',
      image: '/6.png',
      collection: '',
    },
    {
      id: 3,
      name: "Black Slim Fit Regular Collar Men's Shirt by Mufti",
      originalPrice: '₹2,799',
      salePrice: '₹1,399',
      discount: '50%',
      image: '/7.png',
      collection: '',
    },
    {
      id: 4,
      name: "Blue Moderno Fit Regular Collar Long Sleeve Men's Shirt",
      originalPrice: '₹2,999',
      salePrice: '₹1,499',
      discount: '50%',
      image: '/8.png',
      collection: '',
    },
    {
      id: 5,
      name: "White Casual Fit Regular Collar Men's Shirt",
      originalPrice: '₹2,299',
      salePrice: '₹1,149',
      discount: '50%',
      image: '/9.png',
      collection: '',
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
            TRENDING DRIPS IN MEN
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
                  {/* Collection Badge */}
                  {product.collection && (
                    <div className="absolute top-4 left-4 bg-white px-3 py-1 rounded-full z-10">
                      <span className="text-xs font-medium text-charcoal">
                        {product.collection}
                      </span>
                    </div>
                  )}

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
      </div>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
};

export default TrendingProducts;
