import React from 'react';
import { motion } from 'motion/react';
import { Star } from 'lucide-react';
import { siteData } from '../data';

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-white border-t border-text-dark/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs uppercase tracking-[0.2em] font-bold text-accent mb-4">Testimonials</h2>
          <h3 className="text-4xl md:text-5xl font-serif mb-6 leading-tight text-text-dark">
            What Our Clients Say
          </h3>
          <p className="text-gray-600 text-lg">
            Read stories from travelers who have experienced the magic of Kenya with us.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {siteData.testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl border border-text-dark/10 relative hover:border-primary transition-colors"
            >
              <div className="absolute top-8 right-8 text-text-dark/5">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                  <path d="M14.017 18L14.017 10.609C14.017 4.905 17.748 1.039 23 0L23.995 2.151C21.563 3.068 20 5.789 20 8H24V18H14.017ZM0 18V10.609C0 4.905 3.748 1.038 9 0L9.996 2.151C7.563 3.068 6 5.789 6 8H9.983L9.983 18L0 18Z" />
                </svg>
              </div>
              
              <div className="flex gap-1 mb-6 text-accent">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              
              <p className="text-text-dark font-serif italic mb-6 leading-relaxed relative z-10 text-lg">"{testimonial.text}"</p>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 border border-text-dark/10 rounded-full flex items-center justify-center text-primary font-serif text-xl">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <h5 className="font-bold text-text-dark text-sm uppercase tracking-wider">{testimonial.name}</h5>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400 mt-1">Verified Traveler</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
