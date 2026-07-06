import React from 'react';
import { motion } from 'motion/react';
import { siteData } from '../data';

export default function Hero() {
  return (
    <section id="home" className="relative pt-32 pb-16 lg:pt-40 lg:pb-24 overflow-hidden bg-bg-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">
          <div className="w-full lg:w-3/5 relative z-10 pt-10">
            <div className="absolute top-0 left-0 opacity-[0.03] text-[120px] lg:text-[160px] font-serif select-none pointer-events-none tracking-tighter">SAFARI</div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="relative z-10"
            >
              <h1 className="text-5xl md:text-7xl font-serif leading-[1.05] mb-6 text-text-dark">
                Discover the <span className="italic text-primary">Beauty</span> of Kenya
              </h1>
              <p className="mt-4 text-lg text-gray-600 max-w-lg mb-10 leading-relaxed">
                Experience unforgettable wildlife safaris, pristine beaches, mountain adventures, and authentic cultural journeys with trusted local travel experts.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <a
                  href="#packages"
                  className="px-8 py-4 bg-primary text-white rounded-full font-bold text-sm uppercase tracking-widest hover:bg-primary-hover transition-colors w-full sm:w-auto text-center"
                >
                  Book Your Safari
                </a>
                <a
                  href="#services"
                  className="border border-text-dark px-8 py-4 rounded-full font-bold text-sm uppercase tracking-widest hover:bg-text-dark hover:text-white transition-colors w-full sm:w-auto text-center"
                >
                  Explore Tours
                </a>
              </div>
            </motion.div>
          </div>
          <div className="w-full lg:w-2/5 relative z-10">
             <motion.div 
               initial={{ opacity: 0, scale: 0.95 }}
               animate={{ opacity: 1, scale: 1 }}
               transition={{ duration: 0.8, delay: 0.2 }}
               className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl relative"
             >
                <img
                  src={siteData.hero.image}
                  alt="Kenyan Safari"
                  className="w-full h-full object-cover"
                />
             </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
