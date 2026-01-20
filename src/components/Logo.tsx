import React from 'react';
import { cn } from '../utils/cn';

interface LogoProps {
  className?: string;
  variant?: 'light' | 'dark';
}

const Logo: React.FC<LogoProps> = ({ className, variant = 'dark' }) => {
  return (
    <div className={cn("relative flex flex-col items-center justify-center select-none", className)}>
      {/* Decorative Top Line */}
      <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-bronze-400 to-transparent mb-0.5 opacity-80" />
      
      {/* Main Text "SKETCH" */}
      <h1 className="font-serif text-4xl tracking-wide font-bold leading-none relative z-10">
        <span className="bg-gradient-gold bg-clip-text text-transparent drop-shadow-sm filter">
          SKETCH
        </span>
        {/* Shadow/Outline Effect for depth */}
        <span className="absolute inset-0 text-bronze-800 -z-10 blur-[1px] opacity-30">
          SKETCH
        </span>
      </h1>

      {/* Subtext "INTERIOR" */}
      <div className="relative mt-0.5 w-full flex items-center justify-center">
        {/* Side Lines */}
        <div className="h-[1px] w-4 bg-bronze-400 mr-2" />
        <span className={cn(
          "font-sans text-[10px] tracking-[0.3em] uppercase font-bold",
          variant === 'light' ? 'text-sand-200' : 'text-charcoal-600'
        )}>
          Interior
        </span>
        <div className="h-[1px] w-4 bg-bronze-400 ml-2" />
      </div>

      {/* Decorative Bottom Line */}
      <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-bronze-400 to-transparent mt-1 opacity-80" />
    </div>
  );
};

export default Logo;
