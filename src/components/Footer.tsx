import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, MapPin, Mail, Phone, Facebook, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-charcoal text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div>
            <Link to="/" className="text-2xl font-serif font-bold tracking-wide mb-6 block">
              SKETCH <span className="text-terracotta">INTERIOR</span>
            </Link>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Transforming spaces into timeless masterpieces. Based in Margao, Goa, we specialize in modular kitchens, luxury bedrooms, and full home renovations.
            </p>
            <div className="flex space-x-4">
              <a href="https://instagram.com/sketchinteriorgoa" target="_blank" rel="noopener noreferrer" className="text-white hover:text-terracotta transition-colors">
                <Instagram size={24} />
              </a>
              <a href="#" className="text-white hover:text-terracotta transition-colors">
                <Facebook size={24} />
              </a>
              <a href="#" className="text-white hover:text-terracotta transition-colors">
                <Linkedin size={24} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-serif font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-4">
              <li><Link to="/about" className="text-gray-400 hover:text-terracotta transition-colors">About Us</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-terracotta transition-colors">Our Services</Link></li>
              <li><Link to="/portfolio" className="text-gray-400 hover:text-terracotta transition-colors">Portfolio</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-terracotta transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-serif font-semibold mb-6">Our Services</h3>
            <ul className="space-y-4">
              <li><Link to="/services" className="text-gray-400 hover:text-terracotta transition-colors">Modular Kitchens</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-terracotta transition-colors">Luxury Bedrooms</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-terracotta transition-colors">Full Home Renovations</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-terracotta transition-colors">Architectural Consulting</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-serif font-semibold mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-400">
                <MapPin className="text-terracotta flex-shrink-0 mt-1" size={20} />
                <span>Margao, Goa, 403601</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Phone className="text-terracotta flex-shrink-0" size={20} />
                <a href="tel:+919158850826" className="hover:text-white transition-colors">+91 123 456 7890</a>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Mail className="text-terracotta flex-shrink-0" size={20} />
                <a href="mailto:sketchinterior@gmail.com" className="hover:text-white transition-colors">hello@sketchinterior.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center md:text-left flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Sketch Interior. All rights reserved.</p>
          <p className="mt-4 md:mt-0">
            Serving Margao, Colva, Benaulim, and South Goa.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
