import { MapPin, Phone, Mail, Clock, Shield, Star, CheckCircle2, ChevronRight, Menu, X, Facebook, Twitter, Instagram, Map, Camera, Mountain, Palmtree, Users, Briefcase } from 'lucide-react';

export const siteData = {
  company: {
    name: "Safari Travels Kenya",
    tagline: "Explore Africa. Experience Adventure. Create Memories.",
    founded: "2026",
    address: "Purple Haze Apartments, Apartment #505 Block A, Nairobi, Kenya",
    email: "safaritravelskenya@gmail.com",
    phone: "+254 784 701470",
    whatsapp: "+254 784 701470",
    website: "www.safaritravelskenya.com",
    workingHours: [
      "Monday \u2013 Friday: 8:00 AM \u2013 6:00 PM",
      "Saturday: 9:00 AM \u2013 4:00 PM",
      "Sunday: Emergency Support Only"
    ]
  },
  hero: {
    headline: "Discover the Beauty of Kenya with Expert Travel Experiences",
    subheading: "Experience unforgettable wildlife safaris, pristine beaches, mountain adventures, and authentic cultural journeys with trusted local travel experts.",
    image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
  },
  about: {
    intro: "Welcome to Safari Travels Kenya",
    description1: "Safari Travels Kenya is a trusted destination management company specializing in unforgettable travel experiences across Kenya and East Africa. We offer carefully designed safari adventures, luxury vacations, family holidays, honeymoon packages, mountain climbing expeditions, beach escapes, and cultural tours.",
    description2: "Our experienced travel consultants ensure every journey is personalized, safe, comfortable, and memorable. From witnessing the Great Migration in Maasai Mara to relaxing on the white sandy beaches of Diani, we create experiences that last a lifetime.",
    mission: "To provide authentic, affordable, and memorable African travel experiences with exceptional customer service.",
    vision: "To become Africa's most trusted and innovative travel company.",
    whyChooseUs: [
      "Professional Local Guides",
      "Affordable Tour Packages",
      "Customized Itineraries",
      "Luxury & Budget Options",
      "24/7 Customer Support",
      "Safe and Comfortable Transport",
      "Best Hotel Partnerships",
      "Licensed Tour Operator"
    ],
    image: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
  },
  services: [
    { title: "Wildlife Safaris", description: "Explore Kenya's world-famous national parks and witness Africa's incredible wildlife.", icon: Camera, image: "https://images.unsplash.com/photo-1547471080-7fc2caa6f17f?auto=format&fit=crop&w=800&q=80" },
    { title: "Beach Holidays", description: "Relax on the beautiful beaches of Diani, Watamu, and Malindi.", icon: Palmtree, image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80" },
    { title: "Mountain Climbing", description: "Conquer Mount Kenya with experienced mountain guides.", icon: Mountain, image: "https://images.unsplash.com/photo-1522163182402-834f871fd851?auto=format&fit=crop&w=800&q=80" },
    { title: "Cultural Tours", description: "Discover authentic Maasai villages, local traditions, and African heritage.", icon: Map, image: "https://images.unsplash.com/photo-1489743342057-3448cc7c3bb9?auto=format&fit=crop&w=800&q=80" },
    { title: "Honeymoon Packages", description: "Romantic luxury getaways designed for unforgettable memories.", icon: Star, image: "https://images.unsplash.com/photo-1522008629172-0c112eb2112e?auto=format&fit=crop&w=800&q=80" },
    { title: "Family Vacations", description: "Fun-filled adventures suitable for all ages.", icon: Users, image: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=800&q=80" },
    { title: "Corporate Travel", description: "Business travel management and conference tours.", icon: Briefcase, image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80" },
    { title: "Airport Transfers", description: "Reliable airport pickup and drop-off services across Kenya.", icon: Clock, image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80" }
  ],
  destinations: [
    "Maasai Mara National Reserve", "Amboseli National Park", "Tsavo East National Park", 
    "Tsavo West National Park", "Lake Nakuru National Park", "Samburu National Reserve", 
    "Mount Kenya", "Diani Beach", "Watamu Beach", "Malindi", "Nairobi National Park", "Hell's Gate National Park"
  ],
  packages: [
    {
      title: "3 Days Maasai Mara Safari",
      price: "$650",
      image: "https://images.unsplash.com/photo-1614027164847-1b28cfe1df60?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      includes: ["Luxury Accommodation", "Meals", "Transport", "Professional Guide", "Game Drives", "Park Entry Fees"]
    },
    {
      title: "5 Days Kenya Wildlife Adventure",
      price: "$1,250",
      image: "https://images.unsplash.com/photo-1534152011242-45e8f4955b88?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      includes: ["Maasai Mara", "Lake Nakuru", "Amboseli", "Luxury Lodge", "Safari Jeep"]
    },
    {
      title: "7 Days Kenya Explorer",
      price: "$1,950",
      image: "https://images.unsplash.com/photo-1547471080-7fc2caa6f17f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      includes: ["Nairobi", "Maasai Mara", "Lake Nakuru", "Amboseli", "Diani Beach"]
    },
    {
      title: "4 Days Diani Beach Holiday",
      price: "$750",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      includes: ["Beach Resort", "Breakfast", "Airport Transfers", "Ocean Activities"]
    }
  ],
  stats: [
    { value: "10,000+", label: "Happy Travelers" },
    { value: "150+", label: "Tour Packages" },
    { value: "8+", label: "Years Experience" },
    { value: "98%", label: "Customer Satisfaction" }
  ],
  testimonials: [
    { name: "Sarah Johnson", text: "The Maasai Mara safari exceeded our expectations. Everything was perfectly organized.", rating: 5 },
    { name: "David Miller", text: "Our honeymoon in Diani Beach was absolutely amazing. Highly recommended.", rating: 5 },
    { name: "Emily Brown", text: "Professional guides, comfortable vehicles, and unforgettable wildlife experiences.", rating: 5 }
  ],
  faqs: [
    { question: "Is Kenya safe for tourists?", answer: "Yes. Kenya is a popular tourist destination, and we prioritize guest safety throughout every trip." },
    { question: "What is included in the safari package?", answer: "Accommodation, transportation, meals, professional guides, game drives, and park entrance fees." },
    { question: "What is the best time to visit Kenya?", answer: "July to October is ideal for wildlife viewing and the Great Migration, while coastal destinations are enjoyable year-round." },
    { question: "Can I customize my trip?", answer: "Yes. We create personalized itineraries based on your preferences and budget." },
    { question: "Do you arrange airport transfers?", answer: "Yes, airport pickup and drop-off services are available for all packages." }
  ]
};
