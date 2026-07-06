import React from 'react';
import { motion } from 'motion/react';
import { siteData } from '../data';

export default function Services() {
  return (
    <section id="services" className="py-24 bg-bg-light border-t border-text-dark/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs uppercase tracking-[0.2em] font-bold text-accent mb-4">Our Services</h2>
          <h3 className="text-4xl md:text-5xl font-serif mb-6 leading-tight text-text-dark">
            What We Offer
          </h3>
          <p className="text-gray-600 text-lg">
            From thrilling wildlife safaris to relaxing beach escapes, we offer a diverse range of 
            travel experiences tailored just for you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {siteData.services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group bg-white rounded-2xl overflow-hidden border border-text-dark/10 transition-all duration-300 hover:border-primary"
              >
                <div className="h-48 overflow-hidden relative">
                  <div className="absolute inset-0 bg-text-dark/20 group-hover:bg-transparent transition-colors z-10" />
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-4 right-4 z-20 bg-white/90 backdrop-blur-sm p-3 rounded-full text-primary border border-text-dark/10">
                    <Icon size={20} strokeWidth={1.5} />
                  </div>
                </div>
                <div className="p-6">
                  <h4 className="text-xl font-serif text-text-dark mb-2">{service.title}</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">{service.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
