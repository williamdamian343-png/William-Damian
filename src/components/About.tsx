import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Target, Lightbulb } from 'lucide-react';
import { siteData } from '../data';

export default function About() {
  return (
    <section id="about" className="py-24 bg-white border-t border-text-dark/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src={siteData.about.image} 
                  alt="African Safari" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 bg-primary text-white p-8 rounded-2xl shadow-xl hidden md:block">
                <p className="text-4xl font-serif mb-2">10k+</p>
                <p className="text-[10px] uppercase font-bold tracking-widest text-accent">Happy Travelers</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-xs uppercase tracking-[0.2em] font-bold text-accent mb-4">About Us</h2>
            <h3 className="text-4xl md:text-5xl font-serif mb-6 leading-tight text-text-dark">
              {siteData.about.intro}
            </h3>
            
            <p className="text-gray-600 mb-6 leading-relaxed">
              {siteData.about.description1}
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed">
              {siteData.about.description2}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-10">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full border border-text-dark/10 flex items-center justify-center text-primary">
                    <Target size={24} strokeWidth={1.5} />
                  </div>
                </div>
                <div>
                  <h4 className="text-sm uppercase tracking-widest font-bold text-text-dark mb-2">Our Mission</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">{siteData.about.mission}</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full border border-text-dark/10 flex items-center justify-center text-accent">
                    <Lightbulb size={24} strokeWidth={1.5} />
                  </div>
                </div>
                <div>
                  <h4 className="text-sm uppercase tracking-widest font-bold text-text-dark mb-2">Our Vision</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">{siteData.about.vision}</p>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-xl font-serif text-text-dark mb-6">Why Choose Us</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6">
                {siteData.about.whyChooseUs.map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle2 className="text-accent w-4 h-4 flex-shrink-0" />
                    <span className="text-sm text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
