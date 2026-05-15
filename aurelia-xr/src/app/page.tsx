'use client';

import CursorOrb from '@/components/CursorOrb';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import CanvasSequence from '@/components/CanvasSequence';
import ScrollCarousel from '@/components/ScrollCarousel';
import Storytelling from '@/components/Storytelling';
import Pricing from '@/components/Pricing';

export default function Home() {
  return (
    <main className="relative bg-[#F8F7F4] min-h-screen">
      <CursorOrb />
      <Navbar />
      
      <Hero />
      <CanvasSequence />
      <ScrollCarousel />
      <Storytelling />
      <Pricing />
      
      {/* Premium Footer */}
      <footer className="relative z-30 bg-[#E8DCCB] py-32 px-6 md:px-20 border-t border-black/5 mt-20 rounded-t-[3rem]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20">
          <div>
            <h3 className="text-sm font-bold tracking-[0.3em] uppercase text-[#6B6661] mb-8">
              Technical Excellence
            </h3>
            <ul className="space-y-6">
              {[
                { label: 'Optics', value: 'Dual 8K Micro-OLED' },
                { label: 'Latency', value: 'Sub-5ms Motion-to-Photon' },
                { label: 'Audio', value: 'Personalized Spatial Raytracing' },
                { label: 'Sensors', value: '24 Integrated LIDAR Units' }
              ].map((spec) => (
                <li key={spec.label} className="flex justify-between border-b border-[#D6B98C]/30 pb-4">
                  <span className="text-[#6B6661] font-medium">{spec.label}</span>
                  <span className="text-[#2D2A26] font-bold tracking-tight">{spec.value}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="flex flex-col justify-end">
            <h2 className="text-4xl md:text-5xl font-light text-[#2D2A26] tracking-tight mb-8">
              The future is <br />spatial.
            </h2>
            <p className="text-[#6B6661] text-lg max-w-sm mb-10 font-light">
              Join the waitlist for the first wave of developer kits arriving Autumn 2026.
            </p>
            <div className="flex gap-4">
              <button className="premium-btn text-xs font-bold tracking-widest uppercase text-[#2D2A26]">
                Reserve Developer Kit
              </button>
            </div>
          </div>
        </div>
        
        <div className="mt-32 pt-12 border-t border-[#D6B98C]/30 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#D6B98C] to-transparent" />
            <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-[#6B6661]">
              © 2026 Aurelia XR Systems
            </span>
          </div>
          <div className="flex gap-8 text-[10px] font-bold tracking-[0.2em] uppercase text-[#6B6661]">
            <a href="#" className="hover:text-[#2D2A26] transition-colors">Privacy</a>
            <a href="#" className="hover:text-[#2D2A26] transition-colors">Terms</a>
            <a href="#" className="hover:text-[#2D2A26] transition-colors">Instagram</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
