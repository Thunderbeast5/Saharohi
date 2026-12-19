import React, { useState, useEffect } from 'react';
import Navbar from './Navbar';
import heroImage1 from '../../assets/real_hero.png';
import heroImage2 from '../../assets/real_hero_2.png'; // Update with your 2nd image path
import heroImage3 from '../../assets/real_hero.png'; // Update with your 3rd image path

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
    <div className="relative w-full h-screen overflow-hidden group">
      {/* Solid opaque backing so the sticky reveal footer never shows through */}
      <div className="absolute inset-0 z-[1] bg-[#FAF4EE]" />

      {/* Background Image Slides: previous stays fully opaque underneath while next fades in */}
      {slides.map((image, index) => (
        <div
          key={index}
          className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-1000 ease-in-out ${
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
      <div className="relative z-10 flex flex-col items-start justify-center h-full text-left px-2 md:px-8 lg:px-12 -translate-y-16 md:-translate-y-20 pointer-events-none">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-normal italic font-playfair text-black drop-shadow-xl mb-6 max-w-4xl tracking-tight leading-tight">
          Turn Your Passion Into<br />
          An Enterprise.
        </h1>
      </div>

      {/* Left / Right Navigation Arrows (Visible on Hover) */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Previous slide"
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/75 backdrop-blur-sm border border-[#6E310E]/20 text-[#6E310E] flex items-center justify-center opacity-0 group-hover:opacity-100 hover:bg-white transition-all duration-300 shadow-sm cursor-pointer"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <button
        type="button"
        onClick={nextSlide}
        aria-label="Next slide"
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/75 backdrop-blur-sm border border-[#6E310E]/20 text-[#6E310E] flex items-center justify-center opacity-0 group-hover:opacity-100 hover:bg-white transition-all duration-300 shadow-sm cursor-pointer"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Bottom Pill Dots Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-white/70 backdrop-blur-md border border-[#6E310E]/15 shadow-sm">
        {slides.map((_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => goToSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
              index === currentSlide
                ? 'w-7 bg-[#6E310E]'
                : 'w-2 bg-[#6E310E]/35 hover:bg-[#6E310E]/60'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default Hero;