import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Heart, ShoppingBag } from 'lucide-react';

const LifestyleStorytelling = () => {
  return (
    <section className="py-24 lg:py-32 bg-warm-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* First Split Section */}
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <div className="inline-flex items-center space-x-2 mb-6">
              <Sparkles className="text-gold" size={24} />
              <span className="text-sm tracking-[0.3em] uppercase text-gold font-medium">
                The Experience
              </span>
            </div>
            <h2 className="text-4xl lg:text-6xl font-display font-bold text-charcoal mb-6">
              More Than Just Shopping
            </h2>
            <p className="text-lg text-charcoal/70 leading-relaxed mb-8">
              Step into a world where fashion meets family. Our curated spaces are designed to make every visit memorable, 
              offering personalized styling assistance and a premium shopping experience that celebrates your unique style.
            </p>
            <div className="space-y-4">
              {[
                'Personal styling consultations',
                'Exclusive member benefits',
                'Seasonal fashion previews',
                'Family-friendly shopping environment',
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex items-center space-x-3"
                >
                  <div className="w-2 h-2 bg-gold rounded-full"></div>
                  <span className="text-charcoal/80">{feature}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2 relative"
          >
            <div className="relative rounded-3xl overflow-hidden luxury-shadow">
              <img
                src="https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&q=80"
                alt="Shopping Experience"
                className="w-full h-[500px] lg:h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/30 to-transparent"></div>
            </div>
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-6 -left-6 w-32 h-32 bg-gold/20 rounded-full blur-3xl"
            ></motion.div>
          </motion.div>
        </div>

        {/* Second Split Section - Reversed */}
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden luxury-shadow">
              <img
                src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=800&q=80"
                alt="Fashion Collection"
                className="w-full h-[500px] lg:h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/30 to-transparent"></div>
            </div>
            <motion.div
              animate={{ y: [0, 15, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-6 -right-6 w-40 h-40 bg-beige/40 rounded-full blur-3xl"
            ></motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center space-x-2 mb-6">
              <Heart className="text-gold" size={24} />
              <span className="text-sm tracking-[0.3em] uppercase text-gold font-medium">
                Our Promise
              </span>
            </div>
            <h2 className="text-4xl lg:text-6xl font-display font-bold text-charcoal mb-6">
              Quality You Can Trust
            </h2>
            <p className="text-lg text-charcoal/70 leading-relaxed mb-8">
              Every piece in our collection is carefully selected to meet the highest standards of quality and style. 
              We partner with the world's most trusted brands to bring you authentic fashion that lasts.
            </p>
            
            {/* Feature Cards */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: ShoppingBag, title: '100% Authentic', desc: 'Genuine products' },
                { icon: Heart, title: 'Quality Assured', desc: 'Premium standards' },
                { icon: Sparkles, title: 'Latest Trends', desc: 'Fresh collections' },
                { icon: Heart, title: 'Easy Returns', desc: 'Hassle-free policy' },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="p-6 bg-white rounded-2xl luxury-shadow hover:shadow-xl transition-shadow"
                >
                  <item.icon className="text-gold mb-3" size={28} />
                  <h4 className="font-bold text-charcoal mb-1">{item.title}</h4>
                  <p className="text-sm text-charcoal/70">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LifestyleStorytelling;
