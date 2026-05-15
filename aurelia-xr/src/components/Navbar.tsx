'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_ITEMS = [
  { name: 'Experience', href: '#experience' },
  { name: 'Features', href: '#features' },
  { name: 'Use Cases', href: '#use-cases' },
  { name: 'Pricing', href: '#pricing' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-8 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-5xl transition-all duration-700 ${
        scrolled ? 'top-4 max-w-4xl' : 'top-8'
      }`}
    >
      <div className={`glass-premium rounded-full px-4 py-2 flex items-center justify-between transition-all duration-700 ${
        scrolled ? 'px-6 py-2 shadow-2xl bg-white/40' : 'px-8 py-4 bg-white/10'
      }`}>
        {/* Logo Section */}
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="relative">
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#D6B98C] via-white to-[#AAB7C4] p-[1px]"
            >
              <div className="w-full h-full rounded-xl bg-[#F8F7F4] flex items-center justify-center">
                <div className="w-5 h-5 rounded-sm bg-[#2D2A26] rotate-45" />
              </div>
            </motion.div>
            <div className="absolute -inset-1 bg-[#D6B98C]/20 blur-lg rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </div>
          <span className="text-lg font-medium tracking-[0.2em] text-[#2D2A26]">AURELIA</span>
        </div>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center bg-black/[0.03] rounded-full p-1.5 relative">
          {NAV_ITEMS.map((item, idx) => (
            <a
              key={item.name}
              href={item.href}
              onMouseEnter={() => setHoveredIndex(idx)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="relative px-6 py-2 text-sm font-semibold text-[#2D2A26]/60 hover:text-[#2D2A26] transition-colors duration-300 z-10"
            >
              {item.name}
              {hoveredIndex === idx && (
                <motion.div
                  layoutId="nav-pill"
                  transition={{ type: 'spring', bounce: 0.25, duration: 0.5 }}
                  className="absolute inset-0 bg-white shadow-sm rounded-full -z-10"
                />
              )}
            </a>
          ))}
        </div>

        {/* Action Button */}
        <div>
          <button className="premium-btn text-[10px] font-bold tracking-[0.2em] uppercase text-[#2D2A26] shadow-none hover:shadow-xl transition-all">
            Reserve Kit
          </button>
        </div>
      </div>
    </motion.nav>
  );
}
