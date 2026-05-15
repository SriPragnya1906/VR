'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const features = [
  {
    id: 'display',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M2 8a2 2 0 012-2h16a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V8z"/>
        <path d="M9 22h6M12 18v4"/>
      </svg>
    ),
    title: 'Dual 8K Micro-OLED',
    desc: 'Retina-shattering resolution rendered independently in both eyes. Every pixel placed with surgical precision.',
    stat: '8K',
    statLabel: 'Per-Eye Resolution',
    span: 'col-span-2',
    accent: '#D6B98C',
    dark: false,
  },
  {
    id: 'latency',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10"/>
        <polyline points="12 6 12 12 16 14"/>
      </svg>
    ),
    title: 'Sub-5ms Latency',
    desc: 'Motion-to-photon so imperceptible, the virtual and real become indistinguishable.',
    stat: '<5ms',
    statLabel: 'Motion-to-Photon',
    span: 'col-span-1',
    accent: '#AAB7C4',
    dark: false,
  },
  {
    id: 'lidar',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
      </svg>
    ),
    title: '24 LIDAR Sensors',
    desc: 'Millimeter-accurate spatial mapping of any environment, updated 60 times per second.',
    stat: '0.1mm',
    statLabel: 'Spatial Accuracy',
    span: 'col-span-1',
    accent: '#9BB5A0',
    dark: true,
  },
  {
    id: 'audio',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
        <path d="M19.07 4.93a10 10 0 010 14.14M15.54 8.46a5 5 0 010 7.07"/>
      </svg>
    ),
    title: 'Spatial Audio Raytracing',
    desc: 'Sound bounces off virtual surfaces in real time. Hear the room you see.',
    stat: '360°',
    statLabel: 'Personalized Audio Field',
    span: 'col-span-1',
    accent: '#C4A7D6',
    dark: false,
  },
  {
    id: 'iris',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10"/>
        <circle cx="12" cy="12" r="4"/>
        <line x1="12" y1="2" x2="12" y2="6"/>
        <line x1="12" y1="18" x2="12" y2="22"/>
        <line x1="2" y1="12" x2="6" y2="12"/>
        <line x1="18" y1="12" x2="22" y2="12"/>
      </svg>
    ),
    title: 'Iris Authentication',
    desc: 'Your gaze is your key. Sub-100ms biometric identity verification.',
    stat: '<100ms',
    statLabel: 'Auth Speed',
    span: 'col-span-1',
    accent: '#D6B98C',
    dark: true,
  },
  {
    id: 'battery',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="7" width="18" height="10" rx="2"/>
        <line x1="22" y1="11" x2="22" y2="13"/>
        <line x1="7" y1="12" x2="17" y2="12"/>
      </svg>
    ),
    title: '12-Hour Compute',
    desc: 'Full immersive compute from dawn to dusk with zero compromise on performance.',
    stat: '12H',
    statLabel: 'Active Use Battery',
    span: 'col-span-2',
    accent: '#AAB7C4',
    dark: false,
  },
];

const stats = [
  { value: '24', unit: '', label: 'Integrated LIDAR Units' },
  { value: '8K', unit: '×2', label: 'Micro-OLED Displays' },
  { value: '5', unit: 'ms', label: 'Motion-to-Photon Latency' },
  { value: '360', unit: '°', label: 'Spatial Audio Coverage' },
];

function StatCounter({ value, unit, label }: { value: string; unit: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <div ref={ref} className="text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="flex items-end justify-center gap-1 mb-2"
      >
        <span className="text-4xl md:text-5xl font-light text-[#2D2A26] tracking-tight">{value}</span>
        <span className="text-xl text-[#D6B98C] font-light mb-1">{unit}</span>
      </motion.div>
      <motion.p
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="text-xs font-bold uppercase tracking-[0.2em] text-[#6B6661]"
      >
        {label}
      </motion.p>
    </div>
  );
}

export default function CanvasSequence() {
  const sectionRef = useRef<HTMLDivElement>(null);

  return (
    <section id="features" ref={sectionRef} className="bg-[#F8F7F4] py-40 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="mb-20"
        >
          <span className="text-[#AAB7C4] text-xs font-bold tracking-[0.3em] uppercase block mb-5">
            Engineering
          </span>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
            <h2 className="text-5xl md:text-7xl font-light text-[#2D2A26] tracking-tight leading-[1.05]">
              Built beyond<br />perception.
            </h2>
            <p className="text-[#6B6661] text-lg font-light max-w-sm md:text-right leading-relaxed">
              Six years of spatial research distilled into hardware that redefines what's possible.
            </p>
          </div>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
          {features.map((feature, idx) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.9, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className={`group relative rounded-[2rem] p-8 md:p-10 overflow-hidden cursor-default
                transition-all duration-700 hover:-translate-y-1.5 hover:shadow-2xl
                ${feature.dark 
                  ? 'bg-[#2D2A26]' 
                  : 'bg-white border border-black/5'
                }`}
              style={{ gridColumn: `span ${feature.span === 'col-span-2' ? 2 : 1}` }}
            >
              {/* Decorative glow */}
              <div
                className="absolute -top-16 -right-16 w-40 h-40 rounded-full blur-3xl opacity-20 group-hover:opacity-30 transition-opacity duration-700"
                style={{ background: feature.accent }}
              />

              {/* Icon */}
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-8 transition-transform duration-500 group-hover:scale-110"
                style={{
                  background: `${feature.accent}18`,
                  color: feature.dark ? feature.accent : feature.accent,
                  border: `1px solid ${feature.accent}30`,
                }}
              >
                {feature.icon}
              </div>

              {/* Stat */}
              <div className="mb-6">
                <span
                  className="text-4xl font-light tracking-tight"
                  style={{ color: feature.accent }}
                >
                  {feature.stat}
                </span>
                <span className={`text-xs font-bold uppercase tracking-[0.2em] ml-3 ${feature.dark ? 'text-white/40' : 'text-[#6B6661]'}`}>
                  {feature.statLabel}
                </span>
              </div>

              {/* Text */}
              <h3 className={`text-xl font-medium mb-3 ${feature.dark ? 'text-white' : 'text-[#2D2A26]'}`}>
                {feature.title}
              </h3>
              <p className={`text-sm font-light leading-relaxed ${feature.dark ? 'text-white/60' : 'text-[#6B6661]'}`}>
                {feature.desc}
              </p>

              {/* Bottom accent line */}
              <div
                className="absolute bottom-0 left-0 h-[2px] w-0 group-hover:w-full transition-all duration-700 ease-out rounded-full"
                style={{ background: `linear-gradient(90deg, ${feature.accent}, transparent)` }}
              />
            </motion.div>
          ))}
        </div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-20 bg-white border border-black/5 rounded-[2rem] px-10 py-12 grid grid-cols-2 md:grid-cols-4 gap-10"
        >
          {stats.map((s) => (
            <StatCounter key={s.label} {...s} />
          ))}
        </motion.div>

      </div>
    </section>
  );
}
