import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { siteData } from '../data';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-bg-light border-t border-text-dark/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs uppercase tracking-[0.2em] font-bold text-accent mb-4">Get In Touch</h2>
          <h3 className="text-4xl md:text-5xl font-serif mb-6 text-text-dark">
            Start Your Journey
          </h3>
          <p className="text-gray-600 text-lg">
            Ready to plan your African adventure? Contact us today to customize your perfect safari experience.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1 space-y-8"
          >
            <div className="bg-white p-8 rounded-2xl border border-text-dark/10">
              <h4 className="text-2xl font-serif mb-6 text-text-dark">Contact Info</h4>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 border border-text-dark/10 rounded-full flex items-center justify-center text-primary flex-shrink-0">
                    <MapPin size={20} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h5 className="font-bold text-text-dark mb-1 text-[10px] uppercase tracking-[0.2em]">Office Address</h5>
                    <p className="text-gray-600 text-sm leading-relaxed">{siteData.company.address}</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="w-12 h-12 border border-text-dark/10 rounded-full flex items-center justify-center text-primary flex-shrink-0">
                    <Phone size={20} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h5 className="font-bold text-text-dark mb-1 text-[10px] uppercase tracking-[0.2em]">Phone & WhatsApp</h5>
                    <p className="text-gray-600 text-sm">{siteData.company.phone}</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 border border-text-dark/10 rounded-full flex items-center justify-center text-primary flex-shrink-0">
                    <Mail size={20} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h5 className="font-bold text-text-dark mb-1 text-[10px] uppercase tracking-[0.2em]">Email Address</h5>
                    <p className="text-gray-600 text-sm">{siteData.company.email}</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 border border-text-dark/10 rounded-full flex items-center justify-center text-primary flex-shrink-0">
                    <Clock size={20} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h5 className="font-bold text-text-dark mb-1 text-[10px] uppercase tracking-[0.2em]">Working Hours</h5>
                    <div className="text-gray-600 text-sm space-y-1">
                      {siteData.company.workingHours.map((hours, i) => (
                        <p key={i}>{hours}</p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <div className="bg-white p-8 md:p-12 rounded-2xl border border-text-dark/10">
              <h4 className="text-2xl font-serif mb-8 text-text-dark">Send Us a Message</h4>
              
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] font-bold text-text-dark uppercase tracking-[0.2em] mb-2">Your Name</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 bg-bg-light border border-text-dark/10 focus:border-primary outline-none transition-all text-sm"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-text-dark uppercase tracking-[0.2em] mb-2">Email Address</label>
                    <input 
                      type="email" 
                      className="w-full px-4 py-3 bg-bg-light border border-text-dark/10 focus:border-primary outline-none transition-all text-sm"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] font-bold text-text-dark uppercase tracking-[0.2em] mb-2">Phone Number</label>
                    <input 
                      type="tel" 
                      className="w-full px-4 py-3 bg-bg-light border border-text-dark/10 focus:border-primary outline-none transition-all text-sm"
                      placeholder="+1 234 567 8900"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-text-dark uppercase tracking-[0.2em] mb-2">Interested In</label>
                    <select className="w-full px-4 py-3 bg-bg-light border border-text-dark/10 focus:border-primary outline-none transition-all text-sm">
                      <option>Wildlife Safari</option>
                      <option>Beach Holiday</option>
                      <option>Mountain Climbing</option>
                      <option>Honeymoon Package</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-text-dark uppercase tracking-[0.2em] mb-2">Your Message</label>
                  <textarea 
                    rows={4}
                    className="w-full px-4 py-3 bg-bg-light border border-text-dark/10 focus:border-primary outline-none transition-all resize-none text-sm"
                    placeholder="Tell us about your dream trip..."
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  className="w-full py-4 bg-primary hover:bg-primary-hover text-white rounded-full font-bold uppercase tracking-widest text-xs transition-colors"
                >
                  Send Message
                </button>
              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
