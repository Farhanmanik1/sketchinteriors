import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Instagram } from 'lucide-react';
import { cn } from '../utils/cn';
import Logo from './Logo';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <nav
        className={cn(
          'fixed w-full z-[100] transition-all duration-500 ease-in-out',
          scrolled 
            ? 'bg-sand-50/95 backdrop-blur-md shadow-md py-2 border-b border-sand-200' 
            : 'bg-transparent py-4 md:py-6'
        )}
      >
        <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="group relative z-[100] transform transition-transform duration-300 hover:scale-105">
            <Logo className="scale-75 md:scale-100 origin-left md:origin-center" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-10">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={cn(
                  "relative text-sm font-medium tracking-widest uppercase transition-all duration-300 group py-2",
                  location.pathname === link.path ? "text-terracotta" : "text-charcoal hover:text-terracotta"
                )}
              >
                {link.name}
                <span className={cn(
                  "absolute bottom-0 left-0 w-full h-[1px] bg-terracotta transform origin-left transition-transform duration-300",
                  location.pathname === link.path ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                )} />
              </Link>
            ))}
            
            <a
              href="tel:+911234567890" 
              className="bg-charcoal text-white px-6 py-2.5 rounded-sm text-xs font-bold tracking-widest uppercase hover:bg-terracotta transition-all duration-300 shadow-lg hover:shadow-terracotta/30 flex items-center gap-2 border border-transparent hover:border-terracotta"
            >
              <Phone size={14} />
              <span>Book Now</span>
            </a>
          </div>

          {/* Mobile Menu Button - Artifact Style */}
          <button
            className="md:hidden relative z-[100] group p-2 cursor-pointer"
            onClick={() => setIsOpen((v) => !v)}
            aria-label="Toggle Menu"
          >
            <div className="relative w-8 h-8 flex flex-col justify-center items-center gap-1.5 pointer-events-none">
              {/* Top Bar */}
              <span className={cn(
                "w-full h-[2px] bg-charcoal rounded-full transition-all duration-300 ease-out origin-center",
                isOpen ? "rotate-45 translate-y-2 w-8 bg-terracotta" : "w-6 group-hover:w-8"
              )} />
              
              {/* Middle Bar */}
              <span className={cn(
                "w-full h-[2px] bg-charcoal rounded-full transition-all duration-300 ease-out",
                isOpen ? "opacity-0" : "w-8"
              )} />
              
              {/* Bottom Bar */}
              <span className={cn(
                "w-full h-[2px] bg-charcoal rounded-full transition-all duration-300 ease-out origin-center",
                isOpen ? "-rotate-45 -translate-y-2 w-8 bg-terracotta" : "w-4 group-hover:w-8"
              )} />
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={cn(
          'fixed inset-0 bg-sand-100/98 backdrop-blur-xl z-[90] flex flex-col items-center justify-center transition-all duration-500 ease-in-out md:hidden',
          isOpen ? 'opacity-100 pointer-events-auto translate-y-0' : 'opacity-0 pointer-events-none -translate-y-4'
        )}
        onClick={() => setIsOpen(false)}
      >
        {/* Decorative Background Element */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute -top-[20%] -right-[20%] w-[500px] h-[500px] rounded-full bg-gradient-gold opacity-10 blur-3xl" />
            <div className="absolute -bottom-[20%] -left-[20%] w-[500px] h-[500px] rounded-full bg-terracotta opacity-5 blur-3xl" />
        </div>

        <nav
          className="flex flex-col items-center space-y-8 relative z-10 w-full px-8"
          onClick={(e) => e.stopPropagation()}
        >
          {navLinks.map((link, index) => (
            <Link
              key={link.name}
              to={link.path}
              className={cn(
                "text-3xl font-serif text-charcoal hover:text-terracotta transition-all duration-300 transform translate-y-0 opacity-100",
                isOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
              )}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {link.name}
            </Link>
          ))}
          
          <div className="w-16 h-[1px] bg-charcoal/20 my-4" />
          
          <div className="flex flex-col items-center gap-6 w-full">
            <a
              href="tel:+911234567890"
              className="w-full max-w-xs bg-charcoal text-white py-4 rounded-sm text-sm font-bold tracking-widest uppercase hover:bg-terracotta transition-colors flex items-center justify-center gap-3 shadow-xl"
            >
              <Phone size={18} />
              <span>Book Consultation</span>
            </a>
            
            <a 
              href="https://instagram.com/sketchinteriorgoa" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-charcoal hover:text-terracotta transition-colors flex items-center gap-2 text-sm font-medium tracking-wide"
            >
              <Instagram size={20} />
              <span>@sketchinteriorgoa</span>
            </a>
          </div>
        </nav>
      </div>
    </>
  );
};

export default Navbar;
