import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

const About = () => {
  const btnRef = useRef(null);
  const [fillProgress, setFillProgress] = useState(0);

  useEffect(() => {
    let rafId = null;

    const updateFill = () => {
      if (!btnRef.current) return;
      const rect = btnRef.current.getBoundingClientRect();
      const vh = window.innerHeight;

      const startY = vh * 0.85;
      const endY = vh * 0.45;
      const raw = (startY - rect.top) / (startY - endY);
      const clamped = Math.min(1, Math.max(0, raw));

      setFillProgress(clamped);
    };

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateFill);
    };

    updateFill();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const arcRadius = `${218 + fillProgress * 87}px`;

  return (
    <section
      id="about"
      className="relative z-10 -mt-12 sm:-mt-16 md:-mt-20 w-full scroll-mt-20 pt-20 sm:pt-24 md:pt-28 pb-12 sm:pb-16 px-4 sm:px-6 md:px-12 overflow-hidden flex justify-center"
    >
      {/* 1. Feathered gradient ONLY across the top overlap */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-12 sm:h-16 md:h-20 bg-gradient-to-b from-transparent via-white/40 to-white"
      />

      {/* 2. Solid white background starting strictly AFTER the overlap */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-12 sm:top-16 md:top-20 bottom-0 bg-white"
      />

      {/* Soft warm glow behind content */}
      <div className="absolute top-24 left-1/2 -translate-x-1/2 w-[320px] sm:w-[480px] md:w-[600px] h-[320px] sm:h-[480px] md:h-[600px] bg-[#8D4624] blur-[110px] md:blur-[140px] rounded-full pointer-events-none opacity-5" />

      <div className="relative z-10 max-w-4xl flex flex-col items-center text-center">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal italic font-playfair text-[#8D4624] drop-shadow-sm mb-4 sm:mb-6 tracking-tight">
          About Saharohi
        </h2>

        <div className="h-1 bg-gradient-to-r from-[#8D4624] to-[#C87A54] rounded-full mb-7 sm:mb-10 shadow-sm w-20 sm:w-24" />

        <div className="text-[#4A3228] text-base sm:text-lg md:text-xl font-medium leading-relaxed space-y-4 sm:space-y-6">
          <p>
            Saharohi helps women turn their ideas into a business and take the first step towards making it a reality. This platform supports women from cities, small towns and rural communities to explore business ideas, find suitable mentors and discover useful funding opportunities.
          </p>

          <p>
            Good business starts with an idea but turning an idea into a business often needs the right guidance and support. Saharohi is a home for women who want to start something of their own by bringing guidance, funding opportunities and community together in one place.
          </p>

          <div className="pt-2 sm:pt-3">
            <p className="font-playfair italic text-xl sm:text-2xl md:text-3xl text-[#8D4624] leading-snug">
              You just need an idea and the willingness to take the first step.
            </p>
          </div>
        </div>

        {/* Scroll-Driven Wide Arc Fill Button */}
        <div className="mt-8 sm:mt-10">
          <Link
            ref={btnRef}
            to="/about"
            className="group relative inline-flex items-center justify-center overflow-hidden rounded-full border-2 border-[#8D4624] bg-white px-8 sm:px-9 py-3 sm:py-3.5 text-sm sm:text-base font-medium shadow-sm transition-shadow duration-300 hover:shadow-lg"
          >
            {/* Base Unfilled Layer */}
            <span className="relative z-10 text-[#8D4624]">
              Know More
            </span>

            {/* Wide Rising Arc Fill Layer */}
            <span
              aria-hidden="true"
              style={{
                clipPath: `circle(${arcRadius} at 50% calc(100% + 220px))`,
                WebkitClipPath: `circle(${arcRadius} at 50% calc(100% + 220px))`,
              }}
              className="pointer-events-none absolute inset-0 z-20 inline-flex items-center justify-center bg-[#8D4624] text-white transition-[clip-path] duration-150 ease-out group-hover:bg-[#6E310E]"
            >
              Know More
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default About;