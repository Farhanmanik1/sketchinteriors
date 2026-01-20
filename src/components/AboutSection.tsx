import React from 'react';
import { motion } from 'framer-motion';

const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-20">
          {/* Image Grid */}
          <div className="w-full md:w-1/2 grid grid-cols-2 gap-4">
            <motion.img 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              src="https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=detail%20shot%20of%20a%20modern%20tropical%20interior%20texture%20terracotta%20wall%20and%20green%20plant&image_size=portrait_4_3" 
              alt="Interior Detail" 
              className="w-full h-64 object-cover rounded-lg shadow-md mt-12"
            />
            <motion.img 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              src="https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=portrait%20of%20interior%20designers%20working%20on%20blueprints%20in%20a%20modern%20studio%20goa&image_size=portrait_4_3" 
              alt="Design Team" 
              className="w-full h-64 object-cover rounded-lg shadow-md"
            />
          </div>

          {/* Text Content */}
          <div className="w-full md:w-1/2">
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-terracotta font-medium tracking-widest uppercase mb-2 block"
            >
              Who We Are
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-serif font-bold text-charcoal mb-6"
            >
              Crafting Soulful Spaces in the Heart of Goa
            </motion.h2>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-gray-600 leading-relaxed space-y-4"
            >
              <p>
                Sketch Interior is a premier interior design studio based in Margao, Goa, dedicated to transforming residential and commercial spaces into breathtaking works of art. Founded on the principles of Tropical Modernism and sustainable luxury, we blend the vibrant soul of Goa with contemporary design aesthetics.
              </p>
              <p>
                Our team of expert architects and designers specializes in curating bespoke environments—from modular kitchens that redefine functionality to luxury bedrooms that offer a serene escape. We believe that every space tells a story, and our goal is to help you write yours with elegance and precision.
              </p>
              <p>
                With a keen eye for detail and a commitment to quality, we source the finest materials, incorporating earthy palettes of terracotta, warm whites, and sage greens to create atmospheres that are both sophisticated and inviting. At Sketch Interior, the mission is simple: to create spaces that inspire, function, and stand the test of time.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
