import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Flame, Zap, Award, HeartHandshake, MapPin } from 'lucide-react';
import { PERKS } from '../data/hiringData';

const iconMap = {
  Trophy,
  Flame,
  Zap,
  Award,
  HeartHandshake,
  MapPin
};

export default function PerksSection() {
  return (
    <section id="perks-section" className="py-12 sm:py-20 bg-black border-t border-neutral-900">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto mb-8 sm:mb-14"
        >
         
          <h2 className="font-display font-black text-2xl sm:text-4xl  text-white">
           BUILD YOUR FUTURE WITH <span className="text-[#ccf141]">BXC</span>
          </h2>
          
        </motion.div>

        {/* Perks Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {PERKS.map((perk, idx) => {
            const Icon = iconMap[perk.icon] || Trophy;
            const durations = ['4.2s', '4.8s', '5.4s', '4.6s', '5.1s', '4.4s'];
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -4 }}
                className="relative p-[1.5px] overflow-hidden rounded-2xl group shadow-md hover:shadow-volt-glow"
              >
                {/* Smooth Continuous Spinning Neon Volt Border Beam */}
                <div
                  className="absolute inset-[-200%] animate-border-spin bg-[conic-gradient(from_0deg_at_50%_50%,transparent_0deg,transparent_270deg,rgba(204,241,65,0.3)_315deg,#ccf141_360deg)] will-change-transform pointer-events-none opacity-80 group-hover:opacity-100 transition-opacity"
                  style={{ animationDuration: durations[idx % durations.length] }}
                />

                {/* Inner Card Content */}
                <div className="relative h-full w-full bg-neutral-950 rounded-[15px] p-5 sm:p-6 border border-neutral-900 group-hover:border-transparent transition-colors flex flex-col justify-between">
                  <div>
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-center text-[#ccf141] mb-3 sm:mb-4">
                      <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <h3 className="font-display font-black text-sm sm:text-base text-[#ccf141] uppercase tracking-wide mb-1 sm:mb-1.5">
                      {perk.title}
                    </h3>
                    <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed">
                      {perk.description}
                    </p>
                  </div>

                  <div className="mt-4 sm:mt-5 pt-3 border-t border-neutral-900 flex items-center justify-between text-[10px] font-bold text-neutral-500 uppercase tracking-widest">
                    <span>Arena Standard</span>
                    <span className="text-[#ccf141] font-mono">0{idx + 1}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Minimalist Culture Mantra */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 sm:mt-12 p-5 sm:p-8 rounded-2xl bg-neutral-950 border border-neutral-800 text-center relative overflow-hidden"
        >
          <div className="relative z-10 max-w-xl mx-auto">
            <p className="text-[10px] font-black uppercase tracking-widest text-[#ccf141] mb-1.5">Our Guiding Mantra</p>
            <div className="font-athletic text-2xl sm:text-4xl text-white tracking-widest uppercase">
              "IT'S JUST NEVER ENOUGH."
            </div>
            <p className="text-neutral-400 text-xs sm:text-sm mt-2 sm:mt-3 leading-relaxed">
              Whether coaching a beginner's first pad round or programming for competitive athletes, BXC is where discipline meets its match.
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
