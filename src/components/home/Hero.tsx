"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Hero() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <section className="relative min-h-[90vh] overflow-hidden">
      {/* Background with Stage Lighting Effect */}
      <div className="absolute inset-0">
        {/* Base gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-primary via-primary to-primary/95" />
        
        {/* Stage lighting effects */}
        <div className="absolute inset-0">
          {/* Pink spotlight left */}
          <div className="absolute top-0 left-0 w-1/3 h-full bg-gradient-to-br from-pink-500/20 via-transparent to-transparent" />
          {/* Gold spotlight center */}
          <div className="absolute top-0 left-1/3 w-1/3 h-full bg-gradient-to-b from-accent/20 via-accent/5 to-transparent" />
          {/* Blue spotlight right */}
          <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-bl from-blue-500/10 via-transparent to-transparent" />
        </div>

        {/* Animated particles */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-accent rounded-full animate-float opacity-60" />
          <div className="absolute top-1/3 right-1/3 w-3 h-3 bg-accent rounded-full animate-float animation-delay-200 opacity-40" />
          <div className="absolute bottom-1/3 left-1/2 w-2 h-2 bg-white rounded-full animate-float animation-delay-400 opacity-30" />
        </div>
      </div>

      {/* Placeholder for band photo - full stage shot with orchestra */}
      <div className="absolute inset-0 opacity-30">
        {/* TODO: Replace with actual band stage photo */}
        {/* Ideal: Wide shot of full band on Ikeda Theater stage with dramatic lighting */}
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-[90vh] flex flex-col items-center justify-center text-center px-4">
        {/* Tagline */}
        <p 
          className={`text-accent italic text-xl md:text-2xl mb-6 transition-all duration-1000 ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          Arizona&apos;s Premier Brass Band
        </p>

        {/* Main Title */}
        <h1 
          className={`text-5xl md:text-7xl lg:text-8xl font-bold text-white tracking-wider mb-8 transition-all duration-1000 delay-200 ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="block">SALT RIVER</span>
          <span className="block text-gradient-gold text-shadow-glow">BRASS</span>
        </h1>

        {/* Decorative element */}
        <div 
          className={`flex items-center gap-4 mb-12 transition-all duration-1000 delay-400 ${
            loaded ? "opacity-100 scale-100" : "opacity-0 scale-50"
          }`}
        >
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent to-accent" />
          <svg className="w-8 h-8 text-accent" viewBox="0 0 100 100" fill="currentColor">
            <path d="M50,10 Q70,20 75,40 Q78,55 70,70 L55,62 Q60,50 57,40 Q53,28 40,25 L50,10 Z M35,28 Q20,35 18,55 Q17,70 28,82 L42,72 Q35,62 37,50 Q40,38 55,35 L35,28 Z" />
          </svg>
          <div className="w-24 h-0.5 bg-gradient-to-l from-transparent to-accent" />
        </div>

        {/* Season Announcement */}
        <div 
          className={`mb-8 transition-all duration-1000 delay-500 ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-accent text-lg md:text-xl font-bold uppercase tracking-widest mb-2">
            Tickets For The 25&apos;-26&apos; Season
          </p>
          <p className="text-white text-2xl md:text-3xl font-light">
            Are Available Now!!
          </p>
        </div>

        {/* CTA Buttons */}
        <div 
          className={`flex flex-col sm:flex-row gap-4 transition-all duration-1000 delay-700 ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <Link href="/concerts" className="btn-premium btn-gold animate-glow">
            Get Tickets!
          </Link>
          <Link href="/about" className="btn-premium btn-burgundy">
            About
          </Link>
        </div>

        {/* Scroll indicator */}
        <div 
          className={`absolute bottom-8 left-1/2 -translate-x-1/2 transition-all duration-1000 delay-1000 ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="flex flex-col items-center text-white/60 animate-bounce">
            <span className="text-sm mb-2">Scroll</span>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />

      {/* Image placeholder note */}
      <div className="absolute bottom-4 right-4 group z-20">
        <div className="w-8 h-8 bg-white/20 backdrop-blur rounded-full flex items-center justify-center cursor-help hover:bg-white/30 transition-colors">
          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <div className="absolute bottom-full right-0 mb-2 w-72 p-3 bg-black/90 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          <p className="font-semibold text-accent mb-1">Placeholder Background</p>
          <p className="text-white/80">Ideal photo: Full band on Ikeda Theater stage with dramatic concert lighting - wide shot showing all 36 musicians with conductor.</p>
        </div>
      </div>
    </section>
  );
}
