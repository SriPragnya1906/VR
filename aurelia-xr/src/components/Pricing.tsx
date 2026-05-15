'use client';

import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const tiers = [
  {
    name: 'Aurelia One',
    price: '$2,499',
    description: 'The standard for spatial computing enthusiasts.',
    features: [
      '256GB Storage',
      'Dual 4K Micro-OLED Displays',
      'Spatial Audio System',
      'Basic Fabric Headband',
      '1-Year Limited Warranty'
    ],
    cta: 'Reserve Now',
    popular: false
  },
  {
    name: 'Aurelia Pro',
    price: '$3,499',
    description: 'Professional grade power for creators and architects.',
    features: [
      '1TB Storage',
      'Dual 8K Micro-OLED Displays',
      'Enhanced Spatial Audio Pro',
      'Premium Leather & Solo Loop',
      '2-Year Aurelia Care+',
      'Priority Support'
    ],
    cta: 'Reserve Pro',
    popular: true
  },
  {
    name: 'Aurelia Studio',
    price: '$5,999',
    description: 'Uncompromising performance for enterprise workflows.',
    features: [
      '2TB Storage',
      'Advanced Haptic Feedback',
      'Full Studio Software Suite',
      'Custom Fit Light Seal',
      'Dedicated Account Manager',
      'Lifetime Software Updates'
    ],
    cta: 'Contact Sales',
    popular: false
  }
];

export default function Pricing() {
  return (
    <section id="pricing" className="bg-[#F8F7F4] py-40 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-24">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#AAB7C4] text-xs font-bold tracking-[0.3em] uppercase mb-4 block"
          >
            Ownership
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-light text-[#2D2A26] tracking-tight"
          >
            Invest in the Future.
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {tiers.map((tier, idx) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 + 0.2, duration: 0.8 }}
              className={`relative p-10 rounded-[3rem] transition-all duration-500 hover:-translate-y-2 ${
                tier.popular 
                  ? 'bg-white shadow-[0_40px_80px_-15px_rgba(214,185,140,0.15)] border-2 border-[#D6B98C]/20' 
                  : 'bg-white/40 border border-[#2D2A26]/5'
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#D6B98C] text-white text-[10px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-full shadow-lg">
                  Most Requested
                </div>
              )}

              <div className="mb-10">
                <h3 className="text-2xl font-medium text-[#2D2A26] mb-2">{tier.name}</h3>
                <p className="text-sm text-[#6B6661] font-light">{tier.description}</p>
              </div>

              <div className="mb-10">
                <span className="text-5xl font-light text-[#2D2A26]">{tier.price}</span>
                <span className="text-[#6B6661] text-sm font-light ml-2">USD</span>
              </div>

              <ul className="space-y-4 mb-12">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-[#6B6661] font-light">
                    <Check className="w-4 h-4 text-[#D6B98C] mt-0.5 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              <button 
                className={`w-full py-4 rounded-full text-sm font-bold tracking-widest uppercase transition-all duration-500 ${
                  tier.popular 
                    ? 'bg-[#D6B98C] text-white shadow-xl hover:shadow-[#D6B98C]/30 hover:bg-[#C4A77D]' 
                    : 'bg-[#2D2A26] text-white hover:bg-black shadow-lg'
                }`}
              >
                {tier.cta}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
