import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Heart, ChevronLeft, ChevronRight } from 'lucide-react';

const TrendingWomen = () => {
  const scrollContainerRef = useRef(null);

  const products = [
    {
      id: 1,
      name: "White Boxy Fit Short Sleeve Women's Crop Top",
      originalPrice: '₹1,499',
      salePrice: '₹750',
      discount: '50%',
      image: '/1.png',
    },
    {
      id: 2,
      name: "Black Slim Fit Short Sleeve Women's T-Shirt",
      originalPrice: '₹1,699',
      salePrice: '₹850',
      discount: '50%',
      image: '/2.png',
    },
    {
      id: 3,
      name: "Indigo Boxy Fit Women's Puffed Sleeve Denim Jacket",
      originalPrice: '₹3,099',
      salePrice: '₹1,550',
      discount: '50%',
      image: '/3.png',
    },
    {
      id: 4,
      name: "Blue Slim Fit Short Sleeve Women's T-Shirt",
      originalPrice: '₹1,699',
      salePrice: '₹850',
      discount: '50%',
      image: '/4.png',
    },
    {
      id: 5,
      name: "Beige Casual Fit Women's Blazer",
      originalPrice: '₹4,499',
      salePrice: '₹2,250',
      discount: '50%',
      image: 'https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=400&h=500&fit=crop&q=80',
    },
    {
      id: 6,
      name: "Navy Blue Slim Fit Women's Formal Shirt",
      originalPrice: '₹2,299',
      salePrice: '₹1,150',
      discount: '50%',
      image: 'https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=400&h=500&fit=crop&q=80',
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
    <section className="py-16 lg:py-24 bg-cream">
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
            TRENDING DRIPS IN WOMEN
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

export default TrendingWomen;
