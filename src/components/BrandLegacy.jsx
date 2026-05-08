import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Award, TrendingUp, Users } from 'lucide-react';

const BrandLegacy = () => {
  const timeline = [
    { year: '2001', event: 'Founded in India', description: 'Started with a vision to revolutionize family fashion' },
    { year: '2008', event: 'Expanded to 5 Cities', description: 'Rapid growth across major metropolitan areas' },
    { year: '2015', event: '50+ Brand Partnerships', description: 'Became the destination for premium fashion' },
    { year: '2024', event: 'Pan-India Presence', description: 'Serving families across the nation' },
  ];

  const achievements = [
    { icon: Users, value: '50,000+', label: 'Satisfied Families' },
    { icon: Award, value: '75+', label: 'Premium Brands' },
    { icon: TrendingUp, value: '23+', label: 'Years of Growth' },
    { icon: Calendar, value: '15+', label: 'Store Locations' },
  ];

  return (
    <section id="story" className="py-24 lg:py-32 bg-warm-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left Side - Image & Stats */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Main Image */}
            <div className="relative rounded-3xl overflow-hidden luxury-shadow">
              <img
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80"
                alt="Store Interior"
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 to-transparent"></div>
            </div>

            {/* Floating Achievement Cards */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="absolute -bottom-8 -right-8 bg-white rounded-2xl p-6 luxury-shadow max-w-xs"
            >
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-gold/20 rounded-full flex items-center justify-center">
                  <Award className="text-gold" size={32} />
                </div>
                <div>
                  <div className="text-3xl font-display font-bold text-charcoal">23+</div>
                  <div className="text-sm text-charcoal/70">Years of Excellence</div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Side - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div>
              <span className="text-sm tracking-[0.3em] uppercase text-gold font-medium">
                Our Journey
              </span>
              <h2 className="text-4xl lg:text-6xl font-display font-bold text-charcoal mt-4 mb-6">
                Building a Legacy Since 2001
              </h2>
              <p className="text-lg text-charcoal/70 leading-relaxed">
                What started as a single store has grown into India's most trusted family fashion destination. 
                For over two decades, we've been committed to bringing premium fashion to families across the nation.
              </p>
            </div>

            {/* Timeline */}
            <div className="space-y-6">
              {timeline.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex space-x-4 group"
                >
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-gold/20 rounded-full flex items-center justify-center group-hover:bg-gold/30 transition-colors">
                      <span className="text-lg font-bold text-gold">{item.year}</span>
                    </div>
                  </div>
                  <div className="pt-2">
                    <h4 className="text-xl font-display font-bold text-charcoal mb-1">
                      {item.event}
                    </h4>
                    <p className="text-charcoal/70">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Achievement Grid */}
            <div className="grid grid-cols-2 gap-4 pt-8">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                  className="p-6 bg-white rounded-2xl luxury-shadow hover:shadow-xl transition-shadow"
                >
                  <achievement.icon className="text-gold mb-3" size={28} />
                  <div className="text-2xl font-display font-bold text-charcoal mb-1">
                    {achievement.value}
                  </div>
                  <div className="text-sm text-charcoal/70">{achievement.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BrandLegacy;
