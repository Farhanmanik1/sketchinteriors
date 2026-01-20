import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChefHat, Bed, Briefcase, Home, Ruler, ArrowRight } from 'lucide-react';

const services = [
  {
    id: '01',
    title: "Modular Kitchens",
    description: "Functional, sleek, and modern kitchens designed for the Goan lifestyle.",
    image: "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=luxury%20modern%20modular%20kitchen%20dark%20wood%20marble%20island%20cinematic&image_size=landscape_16_9"
  },
  {
    id: '02',
    title: "Luxury Bedrooms",
    description: "Serene retreats blending comfort with tropical modern aesthetics.",
    image: "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=luxury%20bedroom%20interior%20design%20warm%20lighting%20hotel%20style&image_size=landscape_16_9"
  },
  {
    id: '03',
    title: "Office Interiors",
    description: "Productive workspaces that reflect your brand identity and professionalism.",
    image: "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=modern%20minimalist%20office%20interior%20glass%20walls%20plants&image_size=landscape_16_9"
  },
  {
    id: '04',
    title: "Home Renovations",
    description: "Complete transformations from structural changes to finishing touches.",
    image: "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=luxury%20living%20room%20renovation%20before%20after%20style%20modern&image_size=landscape_16_9"
  },
  {
    id: '05',
    title: "Architectural Consulting",
    description: "Expert guidance on layout, flow, and structural integrity.",
    image: "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=architect%20working%20on%20blueprints%20modern%20studio%20top%20view&image_size=landscape_16_9"
  },
];

const ServicesSection = () => {
  const [activeService, setActiveService] = useState(0);

  return (
    <section id="services" className="py-24 bg-sand relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-start">
          
          {/* Left Side: Text List */}
          <div className="w-full lg:w-1/2 space-y-8">
            <div className="mb-12">
              <span className="text-terracotta font-medium tracking-widest uppercase mb-2 block">Our Expertise</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-charcoal leading-tight">
                Design Solutions <br/> for Every Space.
              </h2>
            </div>

            <div className="flex flex-col">
              {services.map((service, index) => (
                <div 
                  key={index}
                  onMouseEnter={() => setActiveService(index)}
                  className={`group py-8 border-b border-charcoal/10 cursor-pointer transition-all duration-300 ${activeService === index ? 'pl-4' : 'pl-0'}`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-sm font-bold tracking-widest transition-colors duration-300 ${activeService === index ? 'text-terracotta' : 'text-charcoal/40'}`}>
                      {service.id}
                    </span>
                    <motion.div 
                      initial={false}
                      animate={{ x: activeService === index ? 0 : -10, opacity: activeService === index ? 1 : 0 }}
                    >
                      <ArrowRight className="text-terracotta" size={20} />
                    </motion.div>
                  </div>
                  
                  <h3 className={`text-2xl md:text-3xl font-serif transition-colors duration-300 ${activeService === index ? 'text-charcoal' : 'text-charcoal/50 group-hover:text-charcoal/80'}`}>
                    {service.title}
                  </h3>
                  
                  <motion.div
                    initial={false}
                    animate={{ 
                      height: activeService === index ? 'auto' : 0,
                      opacity: activeService === index ? 1 : 0,
                      marginTop: activeService === index ? 16 : 0
                    }}
                    className="overflow-hidden"
                  >
                    <p className="text-gray-600 text-base leading-relaxed max-w-md">
                      {service.description}
                    </p>
                  </motion.div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side: Sticky Image */}
          <div className="hidden lg:block w-1/2 h-[600px] sticky top-32">
            <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl">
              <AnimatePresence mode='wait'>
                <motion.img
                  key={activeService}
                  src={services[activeService].image}
                  alt={services[activeService].title}
                  initial={{ scale: 1.1, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 1.1, opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </AnimatePresence>
              
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent opacity-60"></div>
              
              <div className="absolute bottom-8 left-8 text-white z-20">
                <p className="font-serif text-2xl italic">"{services[activeService].title}"</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
