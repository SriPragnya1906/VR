'use client';

import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function Hero() {
  const { scrollY } = useScroll();
  
  const bgY = useTransform(scrollY, [0, 500], [0, 250]);
  const contentY = useTransform(scrollY, [0, 500], [0, -50]);
  const glass1Y = useTransform(scrollY, [0, 500], [0, -100]);
  const glass2Y = useTransform(scrollY, [0, 500], [0, -150]);

  return (
    <section className="relative w-full h-screen overflow-hidden flex items-center justify-center">
      {/* Background Image */}
      <motion.div 
        className="absolute inset-0 z-0 w-full h-full"
        style={{ y: bgY }}
      >
        <Image 
          src="/images/hero_aurelia_elegant.png" 
          alt="Aurelia XR Elegant Spatial Experience" 
          fill 
          priority
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#F8F7F4]/80 via-transparent to-black/20" />
      </motion.div>

      {/* Main Content */}
      <motion.div 
        className="relative z-10 text-center flex flex-col items-center mt-20 px-4"
        style={{ y: contentY }}
      >
        <h1 className="text-5xl md:text-7xl font-light text-white drop-shadow-lg mb-6 tracking-tight">
          Beyond Sight.<br />Within Reach.
        </h1>
        <p className="text-lg md:text-xl text-white/90 font-light max-w-xl text-balance drop-shadow-md mb-10">
          A human-centered spatial computing experience designed for the future of living.
        </p>
        <button className="premium-btn text-sm font-bold tracking-widest uppercase text-[#2D2A26] backdrop-blur-md bg-white/60 hover:bg-white/80 border border-white/40">
          Experience Aurelia
        </button>
      </motion.div>

      {/* Floating UI Elements (Glassmorphism) */}
      <motion.div 
        className="absolute bottom-20 left-10 md:left-20 glass p-6 rounded-3xl w-64 hidden sm:block"
        style={{ y: glass1Y }}
      >
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs uppercase tracking-widest text-[#2D2A26] font-bold">Environment</span>
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
        </div>
        <div className="space-y-3">
          <div className="h-1 w-full bg-white/30 rounded-full overflow-hidden">
            <div className="h-full w-[70%] bg-gradient-to-r from-[#D6B98C] to-[#AAB7C4]" />
          </div>
          <div className="flex justify-between text-[10px] text-[#6B6661] uppercase font-semibold">
            <span>Morning Light</span>
            <span>70%</span>
          </div>
        </div>
      </motion.div>

      <motion.div 
        className="absolute top-1/3 right-10 md:right-20 glass p-5 rounded-2xl w-48 hidden lg:block"
        style={{ y: glass2Y }}
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[#E8DCCB] flex items-center justify-center text-[#2D2A26]">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-wider text-[#6B6661] font-bold">Spatial Audio</div>
            <div className="text-sm font-medium text-[#2D2A26]">Active</div>
          </div>
        </div>
      </motion.div>

    </section>
  );
}
