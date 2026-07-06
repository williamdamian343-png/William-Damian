import React from 'react';
import { motion } from 'motion/react';
import { siteData } from '../data';
import { Check, Clock, Users } from 'lucide-react';

export default function Packages() {
  return (
    <section id="packages" className="py-24 bg-white border-t border-text-dark/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs uppercase tracking-[0.2em] font-bold text-accent mb-4">Popular Tours</h2>
          <h3 className="text-4xl md:text-5xl font-serif mb-6 leading-tight text-text-dark">
            Featured Packages
          </h3>
          <p className="text-gray-600 text-lg">
            Choose from our carefully curated selection of the most popular travel experiences in Kenya.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {siteData.packages.map((pkg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="flex flex-col lg:flex-row bg-white rounded-2xl overflow-hidden border border-text-dark/10 shadow-none hover:border-primary transition-colors"
            >
              <div className="lg:w-2/5 h-64 lg:h-auto relative overflow-hidden">
                <img 
                  src={pkg.image} 
                  alt={pkg.title} 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 bg-accent text-white font-bold py-1 px-3 rounded-full text-[10px] uppercase tracking-widest">
                  HOT DEAL
                </div>
              </div>
              
              <div className="p-8 lg:w-3/5 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <h4 className="text-2xl font-serif pr-4 leading-tight text-text-dark">{pkg.title}</h4>
                    <div className="text-right">
                      <span className="text-3xl font-serif text-text-dark">{pkg.price} <span className="text-sm font-sans opacity-60">/ person</span></span>
                    </div>
                  </div>
                  
                  <div className="flex gap-4 mb-6 text-sm opacity-80 border-b border-text-dark/10 pb-6">
                    <div className="flex items-center gap-1">
                      <Clock size={16} className="text-accent" />
                      <span>{pkg.title.split(' ')[0]} Days</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users size={16} className="text-accent" />
                      <span>Group/Private</span>
                    </div>
                  </div>

                  <div className="mb-8">
                    <h5 className="font-bold text-text-dark mb-3 text-[10px] uppercase tracking-[0.2em]">Includes</h5>
                    <ul className="grid grid-cols-2 gap-y-2 gap-x-4">
                      {pkg.includes.map((item, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm opacity-80">
                          <span className="text-accent">✓</span>
                          <span className="truncate">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <a href="#contact" className="block w-full py-4 text-center border border-text-dark hover:bg-text-dark text-text-dark hover:text-white rounded-full font-bold text-xs uppercase tracking-widest transition-colors">
                  View Package Details
                </a>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <a href="#contact" className="inline-flex items-center justify-center px-8 py-4 border border-text-dark text-text-dark hover:bg-text-dark hover:text-white rounded-full font-bold text-xs uppercase tracking-widest transition-colors">
            View All Packages
          </a>
        </div>
      </div>
    </section>
  );
}
