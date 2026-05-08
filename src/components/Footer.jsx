import React from 'react';
import { motion } from 'framer-motion';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Circle,
  ArrowRight 
} from 'lucide-react';

const Footer = () => {
  const footerLinks = {
    company: [
      { name: 'About Us', href: '#story' },
      { name: 'Our Brands', href: '#brands' },
      { name: 'Store Locations', href: '#locations' },
      { name: 'Careers', href: '#' },
    ],
    support: [
      { name: 'Contact Us', href: '#' },
      { name: 'FAQs', href: '#' },
      { name: 'Shipping Policy', href: '#' },
      { name: 'Returns & Exchange', href: '#' },
    ],
    franchise: [
      { name: 'Franchise Opportunity', href: '#franchise' },
      { name: 'Investment Details', href: '#franchise' },
      { name: 'Partner Benefits', href: '#franchise' },
      { name: 'Apply Now', href: '#franchise' },
    ],
  };

  const socialLinks = [
    { icon: Circle, href: 'https://facebook.com', label: 'Facebook' },
    { icon: Circle, href: 'https://instagram.com', label: 'Instagram' },
    { icon: Circle, href: 'https://twitter.com', label: 'Twitter' },
    { icon: Circle, href: 'https://linkedin.com', label: 'LinkedIn' },
  ];

  return (
    <footer className="bg-cream text-charcoal">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-24">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <img
                src="/unlimited-logo.png"
                alt="Unlimited Zone"
                className="h-16 w-auto mb-4"
              />
              <p className="text-charcoal/70 leading-relaxed mb-4 max-w-sm">
                India's premier family fashion destination. Bringing you 75+ premium brands and 23+ years of retail excellence.
              </p>

              {/* Contact Info */}
              <div className="">
                <a
                  href="tel:+919876543210"
                  className="flex items-center space-x-3 text-charcoal/70 hover:text-gold transition-colors"
                >
                  <Phone size={18} />
                  <span>+91 98765 43210</span>
                </a>
                <a
                  href="mailto:info@unlimitedzone.com"
                  className="flex items-center space-x-3 text-charcoal/70 hover:text-gold transition-colors"
                >
                  <Mail size={18} />
                  <span>info@unlimitedzone.com</span>
                </a>
                <div className="flex items-start space-x-3 text-charcoal/70">
                  <MapPin size={18} className="flex-shrink-0 mt-1" />
                  <span>Corporate Office: Mumbai, Maharashtra, India</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Company Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-lg font-display font-bold mb-6 text-charcoal">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-charcoal/70 hover:text-gold transition-colors inline-flex items-center group"
                  >
                    <span>{link.name}</span>
                    <ArrowRight
                      size={14}
                      className="ml-1 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Support Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-lg font-display font-bold mb-6 text-charcoal">Support</h3>
            <ul className="space-y-3">
              {footerLinks.support.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-charcoal/70 hover:text-gold transition-colors inline-flex items-center group"
                  >
                    <span>{link.name}</span>
                    <ArrowRight
                      size={14}
                      className="ml-1 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Franchise Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="text-lg font-display font-bold mb-6 text-charcoal">Franchise</h3>
            <ul className="space-y-3">
              {footerLinks.franchise.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-charcoal/70 hover:text-gold transition-colors inline-flex items-center group"
                  >
                    <span>{link.name}</span>
                    <ArrowRight
                      size={14}
                      className="ml-1 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Newsletter Section */}
        {/* <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 pt-12 border-t border-charcoal/10"
        >
          <div className="max-w-2xl">
            <h3 className="text-2xl font-display font-bold mb-4 text-charcoal">
              Stay Updated
            </h3>
            <p className="text-charcoal/70 mb-6">
              Subscribe to our newsletter for exclusive offers, new arrivals, and fashion tips.
            </p>
            <form className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 bg-white border border-charcoal/20 rounded-full text-charcoal placeholder-charcoal/50 focus:outline-none focus:border-gold transition-colors"
              />
              <motion.button
                type="submit"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gold text-charcoal rounded-full font-medium hover:bg-gold/90 transition-colors whitespace-nowrap"
              >
                Subscribe
              </motion.button>
            </form>
          </div>
        </motion.div> */}

        {/* Social Links & Bottom Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 pt-8 border-t border-charcoal/10 flex flex-col md:flex-row justify-between items-center gap-6"
        >
          {/* Social Icons */}
          {/* <div className="flex items-center space-x-4">
            {socialLinks.map((social, index) => (
              <motion.a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="w-12 h-12 bg-charcoal/10 rounded-full flex items-center justify-center hover:bg-gold hover:text-charcoal transition-all duration-300 text-charcoal"
                aria-label={social.label}
              >
                <social.icon size={20} />
              </motion.a>
            ))}
          </div> */}

          {/* Copyright */}
          <div className="text-charcoal/50 flex flex-col md:flex-row justify-between items-center w-full gap-4 text-sm text-center md:text-left">
            <div className="flex flex-col md:flex-row items-center gap-4">
              <p>© {new Date().getFullYear()} Unlimited Zone. All rights reserved.</p>
              
              {/* Credit Section */}
              <div className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 border border-charcoal/30 bg-charcoal/5 shadow-sm hover:shadow-md hover:bg-charcoal/10 transition-all duration-300">
                <a
                  href="https://fabulousmedia.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded p-0.5 opacity-90 hover:opacity-100 transition-opacity flex items-center justify-center hover:scale-110 transition-transform"
                  aria-label="FabulousMedia"
                >
                  <img
                    src="/f.png"
                    alt="FabulousMedia"
                    className="h-3 w-auto"
                    loading="lazy"
                  />
                </a>
                <div className="h-3 w-px bg-charcoal/30 transition-colors duration-300"></div>
                <a
                  href="https://gocommercially.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded p-0.5 opacity-90 hover:opacity-100 transition-opacity flex items-center justify-center hover:scale-110 transition-transform"
                  aria-label="GoCommercially"
                >
                  <img
                    src="/g.png"
                    alt="GoCommercially"
                    className="h-3 w-auto"
                    loading="lazy"
                  />
                </a>
              </div>
            </div>
            
            <div className="flex items-center justify-center md:justify-end space-x-4">
              <a href="#" className="hover:text-gold transition-colors">
                Privacy Policy
              </a>
              <span>•</span>
              <a href="#" className="hover:text-gold transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
