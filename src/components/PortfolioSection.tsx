import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ReactCompareSlider, ReactCompareSliderImage } from 'react-compare-slider';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '../utils/cn';

const categories = ["All", "Residential", "Commercial", "Retail", "Before & After"];

const projects = [
  {
    id: "01",
    title: "Villa in Assagao",
    category: "Residential",
    location: "Assagao, Goa",
    year: "2024",
    image: "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=luxury%20villa%20interior%20goa%20assagao%20portuguese%20style%20modern%20mix&image_size=landscape_4_3",
    type: "image",
    size: "large"
  },
  {
    id: "02",
    title: "Tech Startup Office",
    category: "Commercial",
    location: "Panjim, Goa",
    year: "2023",
    image: "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=modern%20open%20office%20interior%20design%20with%20plants%20and%20wood%20accents&image_size=portrait_4_3",
    type: "image",
    size: "tall"
  },
  {
    id: "03",
    title: "Boutique Cafe",
    category: "Retail",
    location: "Anjuna, Goa",
    year: "2023",
    image: "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=cozy%20boutique%20cafe%20interior%20design%20goa%20boho%20chic&image_size=landscape_4_3",
    type: "image",
    size: "small"
  },
  {
    id: "04",
    title: "Master Bedroom",
    category: "Before & After",
    location: "Candolim, Goa",
    year: "2024",
    before: "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=old%20messy%20bedroom%20before%20renovation%20dim%20lighting&image_size=landscape_4_3",
    after: "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=luxury%20master%20bedroom%20after%20renovation%20bright%20modern%20tropical&image_size=landscape_4_3",
    type: "comparison",
    size: "wide"
  },
  {
    id: "05",
    title: "Sea View Apt",
    category: "Residential",
    location: "Miramar, Goa",
    year: "2024",
    image: "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=modern%20apartment%20living%20room%20with%20sea%20view%20balcony&image_size=landscape_4_3",
    type: "image",
    size: "small"
  },
  {
    id: "06",
    title: "Retail Showroom",
    category: "Retail",
    location: "Margao, Goa",
    year: "2023",
    image: "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=luxury%20clothing%20retail%20store%20interior%20minimalist&image_size=portrait_4_3",
    type: "image",
    size: "tall"
  },
  {
    id: "07",
    title: "Modular Kitchen",
    category: "Before & After",
    location: "Porvorim, Goa",
    year: "2024",
    before: "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=black%20and%20white%20wireframe%20sketch%20of%20modern%20modular%20kitchen%20design&image_size=landscape_4_3",
    after: "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=real%20photo%20modern%20modular%20kitchen%20with%20island%20warm%20lighting&image_size=landscape_4_3",
    type: "comparison",
    size: "wide"
  },
  {
    id: "08",
    title: "Living Room Viz",
    category: "Before & After",
    location: "Vasco, Goa",
    year: "2024",
    before: "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=architectural%20sketch%20living%20room%20interior%20perspective%20drawing&image_size=landscape_4_3",
    after: "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=luxury%20tropical%20living%20room%20interior%20design%20real%20photo%20golden%20hour&image_size=landscape_4_3",
    type: "comparison",
    size: "large"
  }
];

const PortfolioSection = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = activeCategory === "All" 
    ? projects 
    : projects.filter(project => project.category === activeCategory);

  return (
    <section id="portfolio" className="py-12 md:py-24 bg-sand border-t border-charcoal/10">
      <div className="container mx-auto px-4 md:px-6">
        {/* Header - Technical & Minimal */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-8 md:mb-16 border-b border-charcoal/20 pb-6 md:pb-8">
          <div className="w-full md:w-auto">
            <div className="flex items-center gap-3 mb-2">
               <span className="w-8 h-[1px] bg-terracotta"></span>
               <span className="text-terracotta text-xs font-bold tracking-[0.2em] uppercase">Selected Works</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-charcoal">
              Project Index
            </h2>
          </div>
          
          <div className="w-full md:w-auto mt-6 md:mt-0 overflow-x-auto pb-2 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0 hide-scrollbar">
            <div className="flex md:flex-wrap gap-6 md:gap-8 min-w-max">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "text-xs font-bold uppercase tracking-widest transition-colors duration-300 whitespace-nowrap",
                  activeCategory === category ? "text-terracotta" : "text-charcoal/40 hover:text-charcoal",
                  category === "All" && "hidden md:inline-block"
                )}
              >
                {category}
              </button>
            ))}
            </div>
          </div>
        </div>

        {/* The Grid - Brutalist / Blueprint Style */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-px bg-transparent md:bg-charcoal/20 border-0 md:border border-charcoal/20"
        >
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                key={project.id}
                className={cn(
                  "relative bg-white group overflow-hidden md:min-h-[300px]",
                  project.size === 'large' && "lg:col-span-2 lg:row-span-2",
                  project.size === 'wide' && "lg:col-span-2",
                  project.size === 'tall' && "lg:row-span-2",
                )}
              >
                {/* Project Image Area */}
                <div className="relative w-full aspect-[4/3] md:h-full md:aspect-auto overflow-hidden">
                   {project.type === "comparison" ? (
                      <ReactCompareSlider
                        itemOne={<ReactCompareSliderImage src={project.before} alt="Before" />}
                        itemTwo={<ReactCompareSliderImage src={project.after} alt="After" />}
                        className="h-full w-full object-cover"
                        style={{ height: '100%' }}
                      />
                   ) : (
                      <img 
                        src={project.image} 
                        alt={project.title} 
                        className="w-full h-full object-cover grayscale-0 md:grayscale-[20%] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                      />
                   )}
                   
                   {/* Mobile Gradient Overlay for Text Readability */}
                   <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent md:hidden pointer-events-none z-10"></div>

                   {/* Hover Overlay - Minimal Line (Desktop Only) */}
                   <div className="hidden md:block absolute inset-0 border-[12px] border-white/0 group-hover:border-white/20 transition-all duration-500 pointer-events-none z-10"></div>
                </div>

                {/* Technical Info Overlay (Always visible on mobile, hover on desktop) */}
                <div className="absolute top-0 left-0 p-4 md:p-6 z-20 w-full flex justify-between items-start pointer-events-none mix-blend-difference text-white">
                   <span className="text-sm font-mono font-bold tracking-tighter opacity-80">
                      {project.id}
                   </span>
                   {project.type === 'comparison' && (
                     <span className="bg-white text-black text-[10px] font-bold px-2 py-0.5 uppercase tracking-wider">
                        Before / After
                     </span>
                   )}
                </div>

                {/* Bottom Info - Slide Up Reveal (Desktop) / Static (Mobile) */}
                <div className={cn(
                    "absolute bottom-0 left-0 w-full p-5 z-20 transition-all duration-300 ease-out",
                    // Mobile Styles
                    "translate-y-0 bg-transparent", 
                    // Desktop Styles
                    "md:bg-white/95 md:backdrop-blur-sm md:border-t md:border-charcoal/10 md:translate-y-full md:group-hover:translate-y-0"
                )}>
                    <div className="flex justify-between items-end">
                        <div>
                            <div className={cn(
                                "flex items-center gap-2 mb-1 text-[10px] font-mono uppercase tracking-wider",
                                "text-white/80 md:text-charcoal/60"
                            )}>
                                <span>{project.location}</span>
                                <span>•</span>
                                <span>{project.year}</span>
                            </div>
                            <h3 className={cn(
                                "text-xl font-serif",
                                "text-white md:text-charcoal"
                            )}>{project.title}</h3>
                        </div>
                        <span className={cn(
                            "text-white md:text-terracotta"
                        )}>
                            <ArrowUpRight size={20} />
                        </span>
                    </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        
        <div className="mt-12 flex justify-center">
             <button className="px-8 py-3 border border-charcoal text-charcoal text-xs font-bold tracking-[0.2em] uppercase hover:bg-charcoal hover:text-white transition-all duration-300">
                View Archive
             </button>
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
