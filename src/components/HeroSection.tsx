import React from 'react';
import { ReactCompareSlider, ReactCompareSliderImage } from 'react-compare-slider';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const HeroSection = () => {
  return (
    <section className="relative w-full h-[90vh] flex flex-col md:flex-row bg-sand overflow-hidden">
      {/* Content Side */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-8 md:p-16 z-10 bg-sand/80 md:bg-sand">
        <div className="max-w-xl">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-block text-terracotta font-medium tracking-widest uppercase mb-4"
          >
            Sketch Interior
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl md:text-6xl font-serif font-bold leading-tight mb-6 text-charcoal"
          >
            Transforming Spaces, <span className="italic text-olive">Elevating Lifestyles</span> in Goa.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed"
          >
            From 3D concept to premium execution. Experience the sketch-to-reality difference with Goa's premier design studio.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <a 
              href="#contact" 
              className="inline-flex items-center gap-2 bg-charcoal text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-terracotta transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Book a Consultation
              <ArrowRight size={20} />
            </a>
          </motion.div>
        </div>
      </div>

      {/* Slider Side */}
      <div className="w-full md:w-1/2 h-full relative">
        <div className="absolute inset-0">
          <ReactCompareSlider
            itemOne={
              <ReactCompareSliderImage 
                src="https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=architectural%20wireframe%20sketch%20of%20a%20luxury%20tropical%20living%20room%20interior%20design%20with%20plants%20and%20large%20windows%2C%20white%20background%2C%20technical%20drawing%20style&image_size=square_hd" 
                srcSet="https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=architectural%20wireframe%20sketch%20of%20a%20luxury%20tropical%20living%20room%20interior%20design%20with%20plants%20and%20large%20windows%2C%20white%20background%2C%20technical%20drawing%20style&image_size=square_hd"
                alt="3D Wireframe Sketch" 
              />
            }
            itemTwo={
              <ReactCompareSliderImage 
                src="https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=photorealistic%20luxury%20tropical%20modern%20living%20room%20interior%20design%20with%20plants%2C%20large%20windows%2C%20warm%20lighting%2C%20high%20end%20furniture%2C%20goa%20vibes&image_size=square_hd" 
                srcSet="https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=photorealistic%20luxury%20tropical%20modern%20living%20room%20interior%20design%20with%20plants%2C%20large%20windows%2C%20warm%20lighting%2C%20high%20end%20furniture%2C%20goa%20vibes&image_size=square_hd"
                alt="Real Photo Execution" 
              />
            }
            className="h-full w-full object-cover"
            style={{ height: '100%' }}
            handle={
              <div className="w-1 bg-white h-full relative shadow-[0_0_10px_rgba(0,0,0,0.3)]">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white text-charcoal rounded-full p-2 shadow-lg cursor-ew-resize border-4 border-sand">
                  <div className="flex gap-1">
                    <div className="w-0.5 h-4 bg-charcoal/50"></div>
                    <div className="w-0.5 h-4 bg-charcoal/50"></div>
                  </div>
                </div>
              </div>
            }
          />
        </div>
        
        {/* Labels */}
        <div className="absolute top-6 left-6 bg-white/80 backdrop-blur px-4 py-1 rounded-full text-xs font-bold tracking-widest text-charcoal pointer-events-none">
          THE SKETCH
        </div>
        <div className="absolute top-6 right-6 bg-charcoal/80 backdrop-blur px-4 py-1 rounded-full text-xs font-bold tracking-widest text-white pointer-events-none">
          THE REALITY
        </div>
        
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-black/30 backdrop-blur text-white px-4 py-2 rounded-full text-xs pointer-events-none animate-pulse">
          Drag slider to compare
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
