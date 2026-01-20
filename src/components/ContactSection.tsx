import React from 'react';
import { MapPin, Phone, Mail, Send } from 'lucide-react';

const ContactSection = () => {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Form Side */}
          <div className="w-full lg:w-1/2">
            <span className="text-terracotta font-medium tracking-widest uppercase mb-2 block">Get In Touch</span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-charcoal mb-6">Let's Create Your Dream Space</h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Ready to start your sketch-to-reality journey? Fill out the form below or visit our studio in Margao.
            </p>

            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                  <input type="text" id="name" className="w-full px-4 py-3 bg-sand border border-transparent focus:border-terracotta focus:ring-0 rounded-lg transition-colors outline-none" placeholder="Your Name" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input type="email" id="email" className="w-full px-4 py-3 bg-sand border border-transparent focus:border-terracotta focus:ring-0 rounded-lg transition-colors outline-none" placeholder="your@email.com" />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                  <input type="tel" id="phone" className="w-full px-4 py-3 bg-sand border border-transparent focus:border-terracotta focus:ring-0 rounded-lg transition-colors outline-none" placeholder="+91 98765 43210" />
                </div>
                <div>
                  <label htmlFor="project" className="block text-sm font-medium text-gray-700 mb-2">Project Type</label>
                  <select id="project" className="w-full px-4 py-3 bg-sand border border-transparent focus:border-terracotta focus:ring-0 rounded-lg transition-colors outline-none text-gray-600">
                    <option>Full Home Renovation</option>
                    <option>Modular Kitchen</option>
                    <option>Luxury Bedroom</option>
                    <option>Office Interior</option>
                    <option>Architectural Consulting</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                <textarea id="message" rows={4} className="w-full px-4 py-3 bg-sand border border-transparent focus:border-terracotta focus:ring-0 rounded-lg transition-colors outline-none" placeholder="Tell us about your project..."></textarea>
              </div>

              <button type="button" className="bg-charcoal text-white px-8 py-4 rounded-full font-medium hover:bg-terracotta transition-colors flex items-center gap-2 shadow-lg">
                <Send size={18} />
                Send Message
              </button>
            </form>
          </div>

          {/* Map & Info Side */}
          <div className="w-full lg:w-1/2 flex flex-col gap-8">
            <div className="bg-sand p-8 rounded-xl h-full min-h-[400px] relative overflow-hidden group">
              {/* Google Map Placeholder */}
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3848.4410064566!2d73.9576!3d15.2736!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTXCsDE2JzI1LjAiTiA3M8KwNTcnMjcuNCJF!5e0!3m2!1sen!2sin!4v1625555555555!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0, position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }} 
                allowFullScreen={true} 
                loading="lazy"
                title="Office Location"
                className="grayscale group-hover:grayscale-0 transition-all duration-500"
              ></iframe>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="flex items-start gap-3">
                <div className="p-3 bg-sand rounded-full text-terracotta">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="font-serif font-semibold text-charcoal">Visit Us</h4>
                  <p className="text-sm text-gray-600">Margao, Goa 403601</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-3 bg-sand rounded-full text-terracotta">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="font-serif font-semibold text-charcoal">Call Us</h4>
                  <p className="text-sm text-gray-600">+91 9158850826</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-3 bg-sand rounded-full text-terracotta">
                  <Mail size={20} />
                </div>
                <div>
                  <h4 className="font-serif font-semibold text-charcoal">Email Us</h4>
                  <p className="text-sm text-gray-600">sketchinteriors@gmail.com</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
