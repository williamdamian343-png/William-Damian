import React from 'react';
import { Facebook, Twitter, Instagram, ChevronRight } from 'lucide-react';
import { siteData } from '../data';

export default function Footer() {
  return (
    <footer className="bg-text-dark text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="lg:col-span-1">
            <a href="#" className="text-2xl font-serif text-white mb-6 inline-block uppercase tracking-widest">
              Safari Travels
            </a>
            <p className="opacity-60 mb-6 leading-relaxed text-sm">
              {siteData.company.tagline} We specialize in creating unforgettable experiences across Kenya and East Africa.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-text-dark transition-colors">
                <Facebook size={16} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-text-dark transition-colors">
                <Twitter size={16} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-text-dark transition-colors">
                <Instagram size={16} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white text-[10px] uppercase tracking-[0.2em] mb-6 opacity-60">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'About Us', 'Tours', 'Destinations', 'Gallery', 'FAQs', 'Contact'].map((link) => (
                <li key={link}>
                  <a href="#" className="hover:text-accent transition-colors flex items-center gap-2 group text-sm opacity-80 hover:opacity-100">
                    <ChevronRight size={14} className="opacity-40 group-hover:opacity-100 transition-opacity" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white text-[10px] uppercase tracking-[0.2em] mb-6 opacity-60">Our Services</h4>
            <ul className="space-y-3">
              {['Wildlife Safaris', 'Beach Holidays', 'Family Tours', 'Honeymoon Packages', 'Cultural Tours', 'Mountain Climbing'].map((service) => (
                <li key={service}>
                  <a href="#" className="hover:text-accent transition-colors flex items-center gap-2 group text-sm opacity-80 hover:opacity-100">
                    <ChevronRight size={14} className="opacity-40 group-hover:opacity-100 transition-opacity" />
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white text-[10px] uppercase tracking-[0.2em] mb-6 opacity-60">Popular Destinations</h4>
            <ul className="space-y-3">
              {['Maasai Mara', 'Amboseli', 'Tsavo National Park', 'Lake Nakuru', 'Mount Kenya', 'Diani Beach'].map((dest) => (
                <li key={dest}>
                  <a href="#" className="hover:text-accent transition-colors flex items-center gap-2 group text-sm opacity-80 hover:opacity-100">
                    <ChevronRight size={14} className="opacity-40 group-hover:opacity-100 transition-opacity" />
                    {dest}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-[0.2em] opacity-50">
          <p>&copy; {new Date().getFullYear()} {siteData.company.name}. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
