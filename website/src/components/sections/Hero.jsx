import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { HeroScene } from '../3d/HeroScene';
import { Menu, X } from 'lucide-react';
import logoImage from '../../assets/logo.png';

export const Hero = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  const scrollDown = () => {
    window.scrollBy({ top: window.innerHeight, behavior: 'smooth' });
  };

  const menuItems = [
    { label: 'Services', id: 'services' },
    { label: 'Portfolio', id: 'portfolio' },
    { label: 'Why Choose Us', id: 'why-us' },
    { label: 'Process', id: 'process' },
    { label: 'Testimonials', id: 'testimonials' },
    { label: 'Contact', id: 'contact' },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <HeroScene />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-bg-primary/30 via-transparent to-bg-primary" />

      {/* Logo - Top Left */}
      <motion.div
        className="absolute top-2 left-2 md:top-3 md:left-3 z-20"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <motion.img
          src={logoImage}
          alt="Raj Artz Logo"
          className="h-16 md:h-20 lg:h-24 w-auto object-contain cursor-pointer hover:scale-105 transition-transform duration-300"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          whileHover={{ scale: 1.05 }}
          style={{
            filter: 'drop-shadow(0 0 20px rgba(212, 175, 55, 0.5))',
          }}
        />
      </motion.div>

      {/* Top Navigation Menu */}
      <motion.div
        className="absolute top-0 right-0 z-20 p-6"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-6">
          {menuItems.map((item, index) => (
            <motion.button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className="text-text-muted hover:text-accent-gold transition-colors duration-300 font-medium text-sm uppercase tracking-wider"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              whileHover={{ scale: 1.05 }}
            >
              {item.label}
            </motion.button>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className={`md:hidden glass-gold p-3 rounded-lg hover:bg-accent-gold/20 transition-colors duration-300`}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? (
            <X className="w-6 h-6 text-accent-gold" />
          ) : (
            <Menu className="w-6 h-6 text-accent-gold" />
          )}
        </button>

        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
          <motion.div
            className="md:hidden absolute top-full right-0 mt-2 bg-bg-secondary/95 backdrop-blur-md border border-accent-gold/20 rounded-lg overflow-hidden min-w-[200px]"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="block w-full text-left px-6 py-3 text-text-muted hover:text-accent-gold hover:bg-accent-gold/10 transition-all duration-300 text-sm uppercase tracking-wider"
              >
                {item.label}
              </button>
            ))}
          </motion.div>
        )}
      </motion.div>

      <div className="relative z-10 container mx-auto px-6 text-center">
        {/* Main heading */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
        >
          <h1 className="text-6xl sm:text-8xl md:text-9xl font-heading font-black mb-4 tracking-wider">
            <span className="gold-text">RAJ ARTZ</span>
          </h1>
        </motion.div>

        {/* Subheading */}
        <motion.p
          className="text-lg sm:text-xl md:text-2xl text-text-muted mb-4 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          Premium Fabrication &amp; Design Excellence
        </motion.p>

        {/* Trust badges */}
        <motion.div
          className="flex flex-wrap justify-center gap-4 mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          {['10+ Years Experience', '500+ Projects', '5-Star Rated'].map((badge) => (
            <span
              key={badge}
              className="px-4 py-1.5 text-sm font-semibold rounded-full glass-gold text-accent-gold"
            >
              {badge}
            </span>
          ))}
        </motion.div>

        {/* CTAs */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          <button className="btn-primary text-lg" onClick={() => scrollTo('portfolio')}>
            View Our Work
          </button>
          <a
            href="https://wa.me/918928777727?text=Hi%20Raj%20Artz%2C%20I%20would%20like%20a%20free%20quote"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary text-lg"
          >
            Get Free Quote
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollDown}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 cursor-pointer hover:scale-110 transition-transform duration-300"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        aria-label="Scroll down"
      >
        <div className="w-6 h-10 border-2 border-accent-gold rounded-full flex items-start justify-center p-2">
          <motion.div
            className="w-1 h-3 bg-accent-gold rounded-full"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.button>
    </section>
  );
};
