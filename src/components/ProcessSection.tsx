import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Monitor, Palette, Key } from 'lucide-react';

const steps = [
  {
    number: "01",
    title: "Consultation",
    description: "We meet to understand your vision, needs, and lifestyle requirements.",
    icon: <MessageSquare size={24} />,
  },
  {
    number: "02",
    title: "3D Visualization",
    description: "Our 'Sketch' phase where we create detailed 3D renders of your future space.",
    icon: <Monitor size={24} />,
  },
  {
    number: "03",
    title: "Material Selection",
    description: "Curating textures, fabrics, and finishes that align with your aesthetic.",
    icon: <Palette size={24} />,
  },
  {
    number: "04",
    title: "Execution & Handover",
    description: "The 'Reality' phase where our team brings the design to life with precision.",
    icon: <Key size={24} />,
  },
];

const ProcessSection = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <span className="text-terracotta font-medium tracking-widest uppercase mb-2 block">Our Process</span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-charcoal">The Sketch-to-Reality Journey</h2>
        </div>

        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-gray-100 -translate-y-1/2 z-0"></div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="bg-white p-6 rounded-lg text-center md:text-left relative"
              >
                <div className="w-12 h-12 bg-charcoal text-white rounded-full flex items-center justify-center mx-auto md:mx-0 mb-6 text-xl font-bold shadow-lg border-4 border-white">
                  {step.number}
                </div>
                <h3 className="text-xl font-serif font-semibold mb-3 text-charcoal">
                  {step.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
