'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

const sections = [
  {
    id: 'design',
    title: 'Design in Real-Time',
    heading: 'Your imagination, rendered instantly.',
    desc: 'Change materials, swap furniture, and adjust lighting with a simple gesture. See exactly how your space will look before making a single physical change.',
    image: '/images/interior_design_elegant.png',
    align: 'left'
  },
  {
    id: 'scale',
    title: 'True-to-Life Scale',
    heading: 'Step into your space.',
    desc: 'Experience your future home with perfect depth and scale. Walk around kitchen islands, check the height of ceilings, and feel the flow of the room naturally.',
    image: '/images/hero_aurelia_elegant.png',
    align: 'right'
  }
];

export default function Storytelling() {
  return (
    <section id="experience" className="bg-white py-40 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {sections.map((section, index) => (
          <div 
            key={section.id} 
            className={`flex flex-col lg:flex-row items-center gap-20 ${index !== 0 ? 'mt-60' : ''} ${section.align === 'right' ? 'lg:flex-row-reverse' : ''}`}
          >
            {/* Text Content */}
            <motion.div 
              initial={{ opacity: 0, x: section.align === 'left' ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="w-full lg:w-1/2 flex flex-col items-start space-y-6"
            >
              <span className="text-[#AAB7C4] text-xs font-bold tracking-[0.3em] uppercase">
                {section.title}
              </span>
              <h2 className="text-4xl md:text-7xl font-light text-[#2D2A26] tracking-tight leading-[1.1] text-balance">
                {section.heading}
              </h2>
              <p className="text-xl text-[#6B6661] max-w-md font-light leading-relaxed">
                {section.desc}
              </p>
              
              <button className="group mt-12 flex items-center gap-6 text-[#2D2A26] font-medium hover:text-[#D6B98C] transition-all duration-500">
                <span className="uppercase tracking-[0.2em] text-xs font-bold">Discover more</span>
                <div className="w-12 h-12 rounded-full border border-[#2D2A26]/10 flex items-center justify-center group-hover:border-[#D6B98C] group-hover:bg-[#D6B98C] group-hover:text-white transition-all duration-500 group-hover:translate-x-3">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </div>
              </button>
            </motion.div>

            {/* Image / Render */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="w-full lg:w-1/2 relative"
            >
              <div className="relative w-full aspect-[4/5] rounded-[3rem] overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] group">
                <Image 
                  src={section.image}
                  alt={section.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-[3000ms] ease-out"
                />
                
                {/* Simulated Spatial UI overlay */}
                <div className="absolute top-10 right-10 glass-premium px-6 py-3 rounded-2xl flex items-center gap-4 backdrop-blur-2xl">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-[#2D2A26] text-[10px] font-bold uppercase tracking-[0.2em]">Live Render</span>
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
              </div>

              {/* Decorative Blur */}
              <div className={`absolute -inset-20 bg-gradient-to-tr ${index % 2 === 0 ? 'from-[#D6B98C]/20' : 'from-[#AAB7C4]/20'} to-transparent blur-[100px] -z-10 rounded-full opacity-50`} />
            </motion.div>
          </div>
        ))}
        
      </div>
    </section>
  );
}
