import React, { useState, useEffect } from 'react';
import Navbar from './Navbar';
import heroImage1 from '../../assets/real_hero.png';
import heroImage2 from '../../assets/real_hero_2.png';
import heroImage3 from '../../assets/real_hero.png';

const Hero = () => {
  const slides = [heroImage1, heroImage2, heroImage3];
  const [{ current: currentSlide, prev: prevIndex }, setSlide] = useState({
    current: 0,
    prev: 0,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setSlide((s) => ({
        prev: s.current,
        current: (s.current + 1) % slides.length,
      }));
    }, 5000);

    return () => clearInterval(timer);
  }, [slides.length]);

  const goToSlide = (nextIndex) => {
    setSlide((s) => {
      if (nextIndex === s.current) return s;
      return { prev: s.current, current: nextIndex };
    });
  };

  const prevSlide = () => {
    setSlide((s) => ({
      prev: s.current,
      current: (s.current - 1 + slides.length) % slides.length,
    }));
  };

  const nextSlide = () => {
    setSlide((s) => ({
      prev: s.current,
      current: (s.current + 1) % slides.length,
    }));
  };

  return (
    <div className="relative w-full min-h-[580px] h-[88svh] sm:h-[92svh] md:h-screen overflow-hidden group">
      {/* Solid opaque backing so the sticky reveal footer never shows through */}
      <div className="absolute inset-0 z-[1] bg-[#FAF4EE]" />

      {/* Background Image Slides */}
      {slides.map((image, index) => (
        <div
          key={index}
          className={`absolute inset-0 bg-cover bg-[center_top] md:bg-center bg-no-repeat transition-opacity duration-1000 ease-in-out ${
            index === currentSlide
              ? 'opacity-100 z-[3]'
              : index === prevIndex
              ? 'opacity-100 z-[2]'
              : 'opacity-0 z-[1] pointer-events-none'
          }`}
          style={{ backgroundImage: `url(${image})` }}
        />
      ))}

      <div>
        <Navbar />
      </div>

      {/* Hero Headline */}
      <div className="relative z-10 flex flex-col items-start justify-center h-full text-left px-5 sm:px-8 md:px-10 lg:px-12 -translate-y-10 sm:-translate-y-14 md:-translate-y-20 pointer-events-none">
        <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-normal italic font-playfair text-black drop-shadow-xl mb-4 sm:mb-6 max-w-xs sm:max-w-2xl md:max-w-3xl lg:max-w-4xl tracking-tight leading-[1.15]">
          Turn Your Passion Into
          <br />
          An Enterprise.
        </h1>
      </div>

      {/* Left / Right Navigation Arrows (Visible on touch devices, hover-revealed on desktop) */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Previous slide"
        className="absolute left-3 sm:left-5 md:left-8 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/80 backdrop-blur-sm border border-[#6E310E]/20 text-[#6E310E] flex items-center justify-center opacity-80 md:opacity-0 md:group-hover:opacity-100 hover:bg-white transition-all duration-300 shadow-sm cursor-pointer"
      >
        <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <button
        type="button"
        onClick={nextSlide}
        aria-label="Next slide"
        className="absolute right-3 sm:right-5 md:right-8 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/80 backdrop-blur-sm border border-[#6E310E]/20 text-[#6E310E] flex items-center justify-center opacity-80 md:opacity-0 md:group-hover:opacity-100 hover:bg-white transition-all duration-300 shadow-sm cursor-pointer"
      >
        <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Bottom Pill Dots Indicator */}
      <div className="absolute bottom-14 sm:bottom-16 md:bottom-20 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 sm:gap-2.5 px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-full bg-white/75 backdrop-blur-md border border-[#6E310E]/15 shadow-sm">
        {slides.map((_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => goToSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
              index === currentSlide
                ? 'w-6 sm:w-7 bg-[#6E310E]'
                : 'w-2 bg-[#6E310E]/35 hover:bg-[#6E310E]/60'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default Hero;