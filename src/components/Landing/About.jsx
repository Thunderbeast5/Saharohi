import React from 'react';

const About = () => {
  return (
    <section
      id="about"
      className="relative z-10 -mt-20 w-full scroll-mt-20 pt-28 pb-16 px-6 md:px-12 overflow-hidden flex justify-center"
    >
      {/* 1. Feathered gradient ONLY across the top 80px overlap */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-transparent via-white/40 to-white"
      />

      {/* 2. Solid white background starting strictly AFTER the 80px overlap */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-20 bottom-0 bg-white"
      />

      {/* Soft warm glow behind content */}
      <div className="absolute top-24 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#8D4624] blur-[140px] rounded-full pointer-events-none opacity-5" />

      <div className="relative z-10 max-w-4xl flex flex-col items-center text-center">
        <h2 className="text-3xl md:text-5xl font-normal italic font-playfair text-[#8D4624] drop-shadow-sm mb-6 tracking-tight">
          About Saharohi
        </h2>

        <div className="h-1 bg-gradient-to-r from-[#8D4624] to-[#C87A54] rounded-full mb-10 shadow-sm w-24" />

        <div className="text-[#4A3228] text-lg md:text-xl font-medium leading-relaxed space-y-6">
          <p>
            Saharohi helps women turn their ideas into a business and take the first step towards making it a reality. This platform supports women from cities, small towns and rural communities to explore business ideas, find suitable mentors and discover useful funding opportunities.
          </p>

          <p>
            Good business starts with an idea but turning an idea into a business often needs the right guidance and support. Saharohi is a home for women who want to start something of their own by bringing guidance, funding opportunities and community together in one place.
          </p>

          <p>
            The platform connects women with mentors who can offer guidance based on their business idea, field, stage, and specific support needs. It helps women discover relevant government schemes, loans, grants and other funding opportunities for their businesses. Saharohi also connects them with self-help groups to share experiences, learn from one another, and encourage each other.
          </p>

          <p>
            From the first thought of starting a business to taking the next step, the platform makes the journey simpler and easier. Every idea deserves a chance to grow.
          </p>

          <p>
            AI assistant gives personalized experience-based location, language, interests, skills and needs. With regional-language support, voice interaction, simple guidance, and clear recommendations, the platform is designed to be useful even for women who are new to digital platforms.
          </p>

          <div className="pt-4 space-y-2">
            <p className="font-playfair italic text-2xl md:text-3xl text-[#8D4624]">
              You just need an idea and the willingness to take the first step.
            </p>
            <p className="font-playfair italic text-2xl md:text-3xl text-[#8D4624]">
              We help you find the right person, the right opportunity and the right next step.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;