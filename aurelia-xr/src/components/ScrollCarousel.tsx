'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';

const cases = [
  {
    id: 1,
    title: 'Interior Design Preview',
    desc: 'Visualize high-end furniture in your space before purchasing.',
    image: '/images/interior_design_elegant.png',
  },
  {
    id: 2,
    title: 'Smart Home Simulation',
    desc: 'Control your environment through intuitive spatial interfaces.',
    image: '/images/smart_home_elegant.png',
  },
  {
    id: 3,
    title: 'Spatial Shopping Experience',
    desc: 'Interact with products in 3D space with absolute fidelity.',
    image: '/images/hero_aurelia_elegant.png', // Reusing for variety
  }
];

export default function ScrollCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <section id="use-cases" className="py-32 bg-[#F8F7F4]">
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <h2 className="text-4xl md:text-5xl font-light text-[#2D2A26] tracking-tight mb-4">
          Spatial Context.
        </h2>
        <p className="text-[#6B6661] text-lg max-w-xl">
          Experience use cases designed to seamlessly blend the digital and physical worlds.
        </p>
      </div>

      <div 
        ref={scrollRef}
        className="flex gap-8 overflow-x-auto pb-16 px-6 md:px-20 snap-x snap-mandatory hide-scrollbar"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {cases.map((item) => (
          <div 
            key={item.id}
            className="relative flex-none w-[85vw] md:w-[60vw] lg:w-[45vw] aspect-[4/3] snap-center rounded-3xl overflow-hidden cursor-pointer transition-all duration-700 ease-out"
            style={{
              transform: hoveredId === item.id ? 'scale(0.98) translateZ(0)' : 'scale(1) translateZ(0)',
              boxShadow: hoveredId === item.id ? '0 30px 60px rgba(0,0,0,0.1)' : '0 10px 30px rgba(0,0,0,0.05)',
            }}
            onMouseEnter={() => setHoveredId(item.id)}
            onMouseLeave={() => setHoveredId(null)}
          >
            {/* Image with Parallax Scale */}
            <div 
              className="absolute inset-0 w-full h-full transition-transform duration-1000 ease-out"
              style={{
                transform: hoveredId === item.id ? 'scale(1.05)' : 'scale(1)',
              }}
            >
              <Image 
                src={item.image} 
                alt={item.title} 
                fill 
                className="object-cover"
                sizes="(max-width: 768px) 85vw, (max-width: 1200px) 60vw, 45vw"
              />
            </div>

            {/* Gradient Overlay */}
            <div 
              className="absolute inset-0 transition-opacity duration-700 ease-out"
              style={{
                background: 'linear-gradient(to top, rgba(45,42,38,0.8) 0%, transparent 60%)',
                opacity: hoveredId === item.id ? 0.9 : 0.7
              }}
            />

            {/* Content */}
            <div 
              className="absolute bottom-0 left-0 p-8 md:p-12 w-full transition-all duration-700 ease-out"
              style={{
                transform: hoveredId === item.id ? 'translateY(-10px)' : 'translateY(0)',
              }}
            >
              <div className="glass inline-block px-4 py-1.5 rounded-full mb-4">
                <span className="text-white text-xs font-bold uppercase tracking-widest">
                  Experience 0{item.id}
                </span>
              </div>
              <h3 className="text-3xl text-white font-light mb-3 tracking-tight">
                {item.title}
              </h3>
              <p className="text-white/80 font-light max-w-sm">
                {item.desc}
              </p>
            </div>
          </div>
        ))}

        {/* Final Interactive Card */}
        <div className="relative flex-none w-[85vw] md:w-[60vw] lg:w-[45vw] aspect-[4/3] snap-center rounded-3xl overflow-hidden group cursor-pointer shadow-2xl transition-all duration-700">
          <Image 
            src="/images/immersive_preview.png" 
            alt="Immersive Preview" 
            fill 
            className="object-cover group-hover:scale-110 transition-transform duration-[3000ms] ease-out"
          />
          
          {/* Spatial Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#2D2A26] via-transparent to-transparent opacity-60" />
          
          <div className="absolute inset-0 flex flex-col items-center justify-center p-10 text-center">
            <div className="w-20 h-20 rounded-full glass-premium flex items-center justify-center mb-8 shadow-2xl group-hover:scale-110 transition-transform duration-500">
               <svg width="32" height="32" viewBox="0 0 24 24" fill="white" className="drop-shadow-lg"><path d="M8 5v14l11-7z"/></svg>
            </div>
            <h3 className="text-4xl text-white font-light mb-4 tracking-tight drop-shadow-md">Step Into Aurelia</h3>
            <p className="text-white/80 font-light max-w-sm mb-10 drop-shadow-md">Experience the full spatial environment in your browser.</p>
            
            <button className="premium-btn text-[10px] font-bold tracking-[0.3em] uppercase text-white border border-white/20 hover:bg-white hover:text-[#2D2A26] transition-all duration-500 backdrop-blur-xl">
              Launch Simulator
            </button>
          </div>

          {/* Interactive UI Hint */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="w-1.5 h-1.5 rounded-full bg-white/30" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
