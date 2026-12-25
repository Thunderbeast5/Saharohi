import React from 'react';

// ===============================
// Reusable Warli SVG Elements
// ===============================

function Line({ d }) {
  return (
    <path
      d={d}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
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

function Pot({ x, y, s }) {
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
// Features Component
// ===============================

const Features = () => {
  const features = [
    {
      title: 'AI Flyer Maker',
      description: 'Create attractive posters and promotional flyers.',
      cardBg: 'bg-[#F8E4D4]',
      ink: '#8D4624',
      art: (
        <>
          <Woman
            x={25}
            y={27}
            arms="M-11 12Q-20 37 16 35M11 12Q24 32 33 16"
          />
          <Line
            d="
              M51 52L70 31
              M61 34V15H107V96H61V52
              M71 85H97
              M71 76H88
              M79 29L84 24L89 29
              M73 32L69 28
              M95 32L99 28
            "
          />
          <path d="M33 60H53Q43 80 33 60" />
          <Pot x={84} y={66} s={1.1} />
        </>
      ),
    },
    {
      title: 'Business Community',
      description: 'Connect with buyers, sellers and other entrepreneurs.',
      cardBg: 'bg-[#F2E5DC]',
      ink: '#6E310E',
      art: (
        <>
          <Woman
            x={24}
            y={48}
            s={0.7}
            arms="M-11 12Q-15 47 36 40M11 12Q24 36 58 9"
          />
          <Woman
            x={96}
            y={48}
            s={0.7}
            flip
            arms="M-11 12Q-12 44 43 40M11 12Q25 30 45 9"
          />
          <path
            d="
              M9 29L60 8L111 29Z

              M9 32H111
              L102 39L94 32
              L86 39L78 32
              L70 39L62 32
              L54 39L46 32
              L38 39L30 32
              L22 39Z
            "
          />
          <Pot x={57} y={76} s={0.82} />
          <circle cx="65" cy="51" r="4" />
        </>
      ),
    },
    {
      title: 'Social Media Support',
      description: 'Create posts, captions and marketing messages.',
      cardBg: 'bg-[#F9EBDC]',
      ink: '#9A532E',
      art: (
        <>
          <Woman
            x={22}
            y={24}
            s={0.98}
            arms="M-11 12Q-22 -3 9 0M11 12Q24 8 11 -4"
          />
          <Line
            d="
              M42 22L57 14
              M43 29L63 29
              M42 36L55 43
            "
          />
          <Woman
            x={72}
            y={44}
            s={0.75}
            flip
            arms="M-11 12Q-23 30 -8 39M11 12Q24 1 8 -2"
          />
          <Woman
            x={100}
            y={53}
            s={0.64}
            flip
            arms="M-11 12Q-24 33 -7 38M11 12Q25 30 11 35"
          />
        </>
      ),
    },
  ];

  return (
    // In Features.jsx — add z-30 to <section>
<section
  id="what-we-offer"
  className="relative z-30 -mt-px w-full scroll-mt-20 py-12 sm:py-16 px-4 sm:px-6 md:px-12 bg-white overflow-hidden flex justify-center"
>
      {/* Soft warm glow behind cards */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[480px] md:w-[600px] h-[320px] sm:h-[480px] md:h-[600px] bg-[#8D4624] blur-[110px] md:blur-[140px] rounded-full pointer-events-none opacity-5" />

      <div className="relative z-10 max-w-6xl w-full flex flex-col items-center">
        <div className="flex flex-col items-center text-center mb-10 sm:mb-14 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal italic font-playfair text-[#8D4624] drop-shadow-sm mb-4 sm:mb-6 tracking-tight">
            What We Offer
          </h2>

          <div className="h-1 bg-gradient-to-r from-[#8D4624] to-[#C87A54] rounded-full mb-5 sm:mb-8 shadow-sm w-20 sm:w-24" />

          <p className="text-[#4A3228] text-base sm:text-lg max-w-2xl font-medium opacity-85 px-2">
            Comprehensive tools and support designed specifically for women entrepreneurs
          </p>
        </div>

        {/* Responsive Grid: 1 col mobile, 2 cols tablet, 3 cols desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-7 w-full">
          {features.map((feature, idx) => (
            <div
              key={feature.title}
              style={{ color: feature.ink }}
              className={`relative overflow-hidden ${feature.cardBg} rounded-2xl sm:rounded-3xl border border-[#8D4624]/15 p-6 sm:p-7 lg:p-8 min-h-[220px] sm:min-h-[250px] lg:min-h-[270px] flex flex-col justify-start transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-xl group ${
                idx === 2 ? 'sm:col-span-2 lg:col-span-1' : ''
              }`}
            >
              {/* Soft White Radial Circle Behind Illustration */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-3 bottom-2 w-32 h-32 sm:w-40 sm:h-40 lg:w-44 lg:h-44 rounded-full bg-gradient-to-br from-white/15 via-white/70 to-white/15 transition-transform duration-700 group-hover:scale-110"
              />

              {/* Warli SVG Illustration */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 120 120"
                fill="currentColor"
                aria-hidden="true"
                className="pointer-events-none absolute right-2.5 sm:right-3 bottom-2.5 sm:bottom-3 w-28 h-28 sm:w-36 sm:h-36 lg:w-40 lg:h-40 opacity-80 transition-all duration-500 group-hover:scale-105 group-hover:-translate-y-1.5 group-hover:opacity-100"
              >
                {feature.art}
              </svg>

              {/* Title & Description */}
              <div className="relative z-10 max-w-[70%] sm:max-w-[66%] lg:max-w-[65%]">
                <h3 className="text-xl sm:text-2xl font-bold text-[#6E310E] mb-2 sm:mb-3 tracking-tight">
                  {feature.title}
                </h3>

                <p className="text-[#4A3228]/90 text-sm sm:text-base leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;