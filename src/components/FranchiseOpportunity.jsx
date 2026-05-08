import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Users, Award, DollarSign, Send, CheckCircle } from 'lucide-react';

const FranchiseOpportunity = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    city: '',
    investment: '',
    message: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const benefits = [
    {
      icon: TrendingUp,
      title: 'Proven Business Model',
      description: '23+ years of retail excellence and market leadership',
    },
    {
      icon: Users,
      title: 'Comprehensive Training',
      description: 'Complete support from setup to operations',
    },
    {
      icon: Award,
      title: 'Premium Brand Portfolio',
      description: 'Access to 75+ established fashion brands',
    },
    {
      icon: DollarSign,
      title: 'High ROI Potential',
      description: 'Attractive margins and growth opportunities',
    },
  ];

  return (
    <section id="franchise" className="py-8 lg:py-12 bg-cream relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-6"
        >
          <span className="text-xs tracking-[0.3em] uppercase text-gold font-medium">
            Partner With Us
          </span>
          <h2 className="text-2xl lg:text-3xl font-display font-bold text-charcoal mt-2 mb-2">
            Franchise Opportunity
          </h2>
          <p className="text-sm text-charcoal/80 max-w-2xl mx-auto">
            Join India's fastest-growing family fashion retail chain and build a profitable business with our proven model
          </p>
        </motion.div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="p-4 bg-white backdrop-blur-sm rounded-2xl border border-charcoal/10 hover:shadow-2xl hover:border-gold/30 transition-all duration-300 group cursor-pointer"
            >
              <div className="mb-3 group-hover:scale-110 transition-transform duration-300">
                <benefit.icon className="text-charcoal group-hover:text-gold transition-colors duration-300" size={28} strokeWidth={1.5} />
              </div>
              <h3 className="text-base font-bold text-charcoal mb-1.5 group-hover:text-gold transition-colors duration-300">
                {benefit.title}
              </h3>
              <p className="text-charcoal/70 leading-relaxed text-xs">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Enquiry Form Section */}
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Left Side - Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl lg:text-3xl font-display font-bold text-charcoal mb-4">
              Ready to Start Your Journey?
            </h3>
            <p className="text-base lg:text-lg text-charcoal/80 mb-6 leading-relaxed">
              Fill out the form and our franchise team will get in touch with you within 24 hours to discuss the opportunity in detail.
            </p>

            {/* Key Points */}
            <div className="space-y-3">
              {[
                'Low initial investment',
                'Comprehensive training program',
                'Marketing & operational support',
                'Exclusive territory rights',
                'Proven profitability model',
              ].map((point, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex items-center space-x-3"
                >
                  <CheckCircle className="text-gold flex-shrink-0" size={20} />
                  <span className="text-charcoal/90 text-sm lg:text-base">{point}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Side - Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="bg-white backdrop-blur-md rounded-2xl p-4 lg:p-5 border border-charcoal/10">
              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-3">
                  <div>
                    <label className="block text-charcoal/90 mb-1 font-medium text-xs">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-3 py-2 bg-white border border-charcoal/20 rounded-xl text-charcoal placeholder-charcoal/50 focus:outline-none focus:border-gold transition-colors text-xs"
                      placeholder="Enter your name"
                    />
                  </div>

                  <div>
                    <label className="block text-charcoal/90 mb-1 font-medium text-xs">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-3 py-2 bg-white border border-charcoal/20 rounded-xl text-charcoal placeholder-charcoal/50 focus:outline-none focus:border-gold transition-colors text-xs"
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <label className="block text-charcoal/90 mb-1 font-medium text-xs">Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-3 py-2 bg-white border border-charcoal/20 rounded-xl text-charcoal placeholder-charcoal/50 focus:outline-none focus:border-gold transition-colors text-xs"
                      placeholder="+91 98765 43210"
                    />
                  </div>

                  <div>
                    <label className="block text-charcoal/90 mb-1 font-medium text-xs">Preferred City *</label>
                    <input
                      type="text"
                      name="city"
                      required
                      value={formData.city}
                      onChange={handleChange}
                      className="w-full px-3 py-2 bg-white border border-charcoal/20 rounded-xl text-charcoal placeholder-charcoal/50 focus:outline-none focus:border-gold transition-colors text-xs"
                      placeholder="Enter city name"
                    />
                  </div>

                  <div>
                    <label className="block text-charcoal/90 mb-1 font-medium text-xs">Investment Capacity</label>
                    <select
                      name="investment"
                      value={formData.investment}
                      onChange={handleChange}
                      className="w-full px-3 py-2 bg-white border border-charcoal/20 rounded-xl text-charcoal focus:outline-none focus:border-gold transition-colors text-xs"
                    >
                      <option value="" className="bg-white">Select range</option>
                      <option value="50L-1Cr" className="bg-white">₹50L - ₹1Cr</option>
                      <option value="1Cr-2Cr" className="bg-white">₹1Cr - ₹2Cr</option>
                      <option value="2Cr+" className="bg-white">₹2Cr+</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-charcoal/90 mb-1 font-medium text-xs">Message</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows="2"
                      className="w-full px-3 py-2 bg-white border border-charcoal/20 rounded-xl text-charcoal placeholder-charcoal/50 focus:outline-none focus:border-gold transition-colors resize-none text-xs"
                      placeholder="Tell us about your background and interest..."
                    ></textarea>
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full px-4 py-2 bg-gold text-charcoal rounded-full font-bold text-xs flex items-center justify-center space-x-2 hover:bg-gold/90 transition-colors mt-1"
                  >
                    <span>Submit Enquiry</span>
                    <Send size={14} />
                  </motion.button>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8"
                >
                  <div className="w-16 h-16 bg-gold/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="text-gold" size={32} />
                  </div>
                  <h3 className="text-xl font-display font-bold text-charcoal mb-3">
                    Thank You!
                  </h3>
                  <p className="text-charcoal/80 text-sm">
                    We've received your enquiry. Our team will contact you within 24 hours.
                  </p>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FranchiseOpportunity;
