import React from 'react';
import { motion } from 'motion/react';
import { siteData } from '../data';

export default function Stats() {
  return (
    <section className="py-20 bg-bg-light border-t border-text-dark/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {siteData.stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="text-4xl md:text-5xl font-serif text-primary mb-2">{stat.value}</div>
              <div className="text-[10px] uppercase font-bold tracking-widest text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
