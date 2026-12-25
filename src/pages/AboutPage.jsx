import React from 'react';
import Navbar from '../components/Landing/Navbar';
import Footer from '../components/Landing/Footer';

// ===============================
// Reusable Warli SVG Elements
// (Consistent with Features & Upcoming)
// ===============================

function Line({ d, strokeWidth = 2.4 }) {
  return (
    <path
      d={d}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

function Woman({ x, y, s = 1, flip, arms }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {/* Head */}
      <circle r="6.8" />
      {/* Traditional hair bun */}
      <circle cx="-6" cy="-4" r="4" />
      {/* Hair ornament and triangular body */}
      <path
        d="
          M-9 -4
          L-13 -9
          L-9 -8
          L-10 -12
          L-6 -9
          L-5 -12
          L-4 -5Z

          M-12 11
          H12
          L-12 54
          H12Z
        "
      />
      {/* Neck, legs and arms */}
      <Line
        d={
          'M0 5V12 M-4 53L-6 68L-3 83H0 M4 53L2 68L5 83H8 ' +
          arms
        }
      />
    </g>
  );
}

function Pot({ x, y, s = 1 }) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${s})`}
      fillRule="evenodd"
      d="
        M-9 -23H9
        L6 -18
        Q21 -10 8 0
        H-8
        Q-21 -10 -6 -18Z

        M-10 -12H10V-9H-10Z
      "
    />
  );
}

// ===============================
// Tarpa Circle Motif (Matches Dancers.svg Logo)
// ===============================

function TarpaCircle({ className = '' }) {
  const dancers = Array.from({ length: 12 }, (_, i) => i * 30);

  return (
    <svg
      viewBox="-130 -130 260 260"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      {dancers.map((angle) => (
        <g key={angle} transform={`rotate(${angle})`}>
          <circle cx="0" cy="-108" r="6.2" />
          <circle cx="5.5" cy="-111" r="3.6" />
          <path d="M7 -113 L12 -117 L9 -113 L13 -113 L9 -110 L12 -107 L7 -109 Z" />

          <line
            x1="0"
            y1="-102"
            x2="0"
            y2="-96"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <polygon points="-11,-96 11,-96 -11,-56 11,-56" />

          <path
            d="M-11 -95 Q-22 -78 -33 -74 M11 -95 Q22 -78 33 -74"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          />

          <path
            d="M-3.5 -56 L-5 -40 L-2.5 -26 L-5 -25 M3.5 -56 L2 -40 L4.5 -26 L2 -25"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      ))}
    </svg>
  );
}

// ===============================
// Inline Warli Frieze Separator
// ===============================

function WarliFrieze() {
  return (
    <div
      aria-hidden="true"
      className="w-full flex items-center justify-center gap-3 sm:gap-5 my-8 sm:my-12 text-[#8D4624]/60"
    >
      <div className="h-[1px] flex-1 max-w-[140px] bg-gradient-to-r from-transparent to-[#8D4624]/35" />

      <svg
        viewBox="0 0 220 36"
        fill="none"
        className="w-44 sm:w-56 h-8 text-[#8D4624]"
      >
        <path
          d="M6 18 L18 8 L30 18 L18 28 Z M38 18 L50 8 L62 18 L50 28 Z M158 18 L170 8 L182 18 L170 28 Z M190 18 L202 8 L214 18 L202 28 Z"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <circle cx="18" cy="18" r="2" fill="currentColor" />
        <circle cx="50" cy="18" r="2" fill="currentColor" />
        <circle cx="170" cy="18" r="2" fill="currentColor" />
        <circle cx="202" cy="18" r="2" fill="currentColor" />

        <circle cx="110" cy="18" r="6" fill="currentColor" />
        <path
          d="M110 4 V8 M110 28 V32 M96 18 H100 M120 18 H124 M100 8 L103 11 M117 25 L120 28 M120 8 L117 11 M103 25 L100 28"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle cx="80" cy="18" r="2.2" fill="currentColor" />
        <circle cx="140" cy="18" r="2.2" fill="currentColor" />
      </svg>

      <div className="h-[1px] flex-1 max-w-[140px] bg-gradient-to-l from-transparent to-[#8D4624]/35" />
    </div>
  );
}

// ===============================
// About Component
// ===============================

const AboutContent = () => {
  return (
    <section
      id="about"
      className="relative z-10 w-full scroll-mt-20 overflow-clip rounded-b-2xl sm:rounded-b-3xl md:rounded-b-[3rem]"
    >
      {/* 1. Feathered gradient ONLY across the top overlap */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-12 sm:h-16 md:h-20 bg-gradient-to-b from-transparent via-white/40 to-white z-0"
      />

      {/* 2. Solid white background starting strictly AFTER the overlap */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-12 sm:top-16 md:top-20 bottom-0 bg-white z-0"
      />

      {/* 3. Sticky Viewport Layer: Two diagonal corner logos (~60–65% visible) */}
      <div
        aria-hidden="true"
        className="pointer-events-none sticky top-0 h-screen w-full overflow-hidden z-[1]"
      >
        {/* Top-Left Diagonal Corner */}
        <TarpaCircle className="absolute -top-28 -left-28 sm:-top-36 sm:-left-36 md:-top-42 md:-left-42 w-72 h-72 sm:w-96 sm:h-96 md:w-[460px] md:h-[460px] text-[#8D4624] opacity-[0.10] -rotate-12" />

        {/* Bottom-Right Diagonal Corner */}
        <TarpaCircle className="absolute -bottom-28 -right-28 sm:-bottom-36 sm:-right-36 md:-bottom-42 md:-right-42 w-72 h-72 sm:w-96 sm:h-96 md:w-[460px] md:h-[460px] text-[#8D4624] opacity-[0.10] rotate-[24deg]" />

        {/* Soft warm glow behind content */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] sm:w-[520px] md:w-[680px] h-[340px] sm:h-[520px] md:h-[680px] bg-[#8D4624] blur-[120px] md:blur-[150px] rounded-full opacity-[0.05]" />
      </div>

      {/* 4. Scrolling Content Layer pulled up over the sticky diagonal logos */}
      <div className="relative z-10 -mt-[100vh] pt-20 sm:pt-24 md:pt-28 pb-14 sm:pb-20 px-4 sm:px-6 md:px-12 flex justify-center">
        <div className="max-w-5xl w-full flex flex-col items-center">
          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal italic font-playfair text-[#8D4624] drop-shadow-sm mb-4 sm:mb-6 tracking-tight text-center">
            About Saharohi
          </h2>

          <div className="h-1 bg-gradient-to-r from-[#8D4624] to-[#C87A54] rounded-full mb-10 sm:mb-14 shadow-sm w-20 sm:w-24" />

          {/* 1. Opening Story Row — Text Left, Warli Tree of Growth Illustration Right */}
          <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-10 items-center">
            <div className="md:col-span-7 space-y-4 sm:space-y-5 text-[#4A3228] text-base sm:text-lg md:text-[19px] font-medium leading-relaxed text-center md:text-left">
              <p>
                Saharohi helps women turn their ideas into a business and take the first step towards making it a reality. This platform supports women from cities, small towns and rural communities to explore business ideas, find suitable mentors and discover useful funding opportunities.
              </p>
              <p>
                Good business starts with an idea but turning an idea into a business often needs the right guidance and support. Saharohi is a home for women who want to start something of their own by bringing guidance, funding opportunities and community together in one place.
              </p>
            </div>

            {/* Open Warli Illustration */}
            <div className="md:col-span-5 flex justify-center relative">
              <svg
                viewBox="0 0 170 150"
                fill="currentColor"
                aria-hidden="true"
                className="relative w-52 h-44 sm:w-64 sm:h-56 text-[#8D4624]"
              >
                <circle cx="132" cy="28" r="8" />
                <Line
                  strokeWidth="2"
                  d="M132 14V17 M132 39V42 M118 28H121 M143 28H146 M122 18L124 20 M140 36L142 38 M142 18L140 20 M124 36L122 38"
                />
                <Line
                  strokeWidth="2.5"
                  d="
                    M106 128 V58
                    M106 88 Q88 78 80 64
                    M106 80 Q124 70 132 56
                    M106 68 Q92 54 90 42
                    M106 64 Q120 50 122 40
                    M76 128 H138
                  "
                />
                <circle cx="80" cy="62" r="3.4" />
                <circle cx="132" cy="54" r="3.4" />
                <circle cx="90" cy="40" r="3.4" />
                <circle cx="122" cy="38" r="3.4" />
                <circle cx="106" cy="50" r="3.8" />

                <Woman
                  x={42}
                  y={46}
                  s={0.95}
                  arms="M-11 12Q-20 34 -4 42M11 12Q26 22 44 18"
                />
                <Pot x={62} y={127} s={0.85} />
              </svg>
            </div>
          </div>

          <WarliFrieze />

          {/* 2. Second Story Row — Warli Community & Mentorship Scene Left, Text Right */}
          <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-10 items-center">
            <div className="order-2 md:order-1 md:col-span-5 flex justify-center relative">
              <svg
                viewBox="0 0 180 140"
                fill="currentColor"
                aria-hidden="true"
                className="relative w-56 h-44 sm:w-68 sm:h-52 text-[#6E310E]"
              >
                <Line strokeWidth="2" d="M16 16 Q90 28 164 16" />
                <path d="M44 20 L49 28 L54 21 Z M85 22 L90 30 L95 22 Z M126 21 L131 28 L136 20 Z" />

                <Woman
                  x={34}
                  y={44}
                  s={0.85}
                  arms="M-11 12Q-20 36 -6 42M11 12Q24 26 40 20"
                />
                <Woman
                  x={90}
                  y={40}
                  s={0.9}
                  arms="M-11 12Q-24 24 -38 20M11 12Q24 24 38 20"
                />
                <Woman
                  x={146}
                  y={44}
                  s={0.85}
                  flip
                  arms="M-11 12Q-20 36 -6 42M11 12Q24 26 40 20"
                />

                <Pot x={62} y={124} s={0.78} />
                <Pot x={118} y={124} s={0.78} />
              </svg>
            </div>

            <div className="order-1 md:order-2 md:col-span-7 space-y-4 sm:space-y-5 text-[#4A3228] text-base sm:text-lg md:text-[19px] font-medium leading-relaxed text-center md:text-left">
              <p>
                The platform connects women with mentors who can offer guidance based on their business idea, field, stage, and specific support needs. It helps women discover relevant government schemes, loans, grants and other funding opportunities for their businesses. Saharohi also connects them with self-help groups to share experiences, learn from one another, and encourage each other.
              </p>
              <p>
                From the first thought of starting a business to taking the next step, the platform makes the journey simpler and easier. Every idea deserves a chance to grow.
              </p>
            </div>
          </div>

          <WarliFrieze />

          {/* 3. Third Story Row — Text Left, Warli Voice & Regional AI Illustration Right */}
          <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-10 items-center">
            <div className="md:col-span-7 text-[#4A3228] text-base sm:text-lg md:text-[19px] font-medium leading-relaxed text-center md:text-left">
              <p>
                AI assistant gives personalized experience-based location, language, interests, skills and needs. With regional-language support, voice interaction, simple guidance, and clear recommendations, the platform is designed to be useful even for women who are new to digital platforms.
              </p>
            </div>

            <div className="md:col-span-5 flex justify-center relative">
              <svg
                viewBox="0 0 170 135"
                fill="currentColor"
                aria-hidden="true"
                className="relative w-52 h-40 sm:w-64 sm:h-48 text-[#9A532E]"
              >
                <Woman
                  x={46}
                  y={30}
                  s={0.95}
                  arms="M-11 12Q-20 34 -4 40M11 12Q25 14 36 8"
                />
                <Line
                  strokeWidth="2.4"
                  d="
                    M72 30 Q84 40 72 50
                    M83 23 Q100 40 83 57
                    M94 16 Q116 40 94 64
                  "
                />
                <path d="M126 36 L130 45 L139 49 L130 53 L126 62 L122 53 L113 49 L122 45 Z" />
                <circle cx="114" cy="24" r="2.6" />
                <circle cx="140" cy="68" r="2.6" />
              </svg>
            </div>
          </div>

          {/* 4. Closing Playfair Quote */}
          <div className="mt-12 sm:mt-16 pt-6 border-t border-[#8D4624]/15 max-w-3xl w-full flex flex-col items-center text-center relative">
            <div className="space-y-2">
              <p className="font-playfair italic text-xl sm:text-2xl md:text-3xl text-[#8D4624] leading-snug">
                You just need an idea and the willingness to take the first step.
              </p>
              <p className="font-playfair italic text-xl sm:text-2xl md:text-3xl text-[#8D4624] leading-snug">
                We help you find the right person, the right opportunity and the right next step.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const AboutPage = () => {
  return (
    <div className="min-h-screen overflow-x-clip">
      <Navbar />
      <div className="relative z-10">
        <AboutContent />
      </div>
      <Footer reveal />
    </div>
  );
};

export default AboutPage;