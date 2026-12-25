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
// Upcoming Component
// ===============================

const Upcoming = () => {
  const upcomingFeatures = [
    {
      title: 'Chatbot for Schemes Assistant',
      description:
        'Get instant, personalized help discovering and navigating government schemes, loans, and grants.',
      cardBg: 'bg-[#F8E4D4]',
      ink: '#8D4624',
      art: (
        <>
          <Woman
            x={21}
            y={39}
            s={0.8}
            arms="M-11 12Q-16 36 26 30M11 12Q22 20 32 16"
          />
          <Woman
            x={99}
            y={39}
            s={0.8}
            flip
            arms="M-11 12Q-16 36 26 30M11 12Q24 25 54 21"
          />
          <Line
            d="
              M43 44H77V83H43Z
              M50 65H70
              M50 73H62
              M60 21V9
              M60 9L76 13L60 17
            "
          />
          <path
            d="
              M34 34L60 21L86 34Z
              M34 36H86V39H34Z
            "
          />
          <circle cx="67" cy="75" r="3" />
        </>
      ),
    },
    {
      title: 'Mentoring',
      description:
        'Connect directly with experienced mentors for one-on-one guidance tailored to your business stage and goals.',
      cardBg: 'bg-[#F2E5DC]',
      ink: '#6E310E',
      art: (
        <>
          <Woman
            x={20}
            y={23}
            arms="M-11 12Q-17 39 24 42M11 12Q25 28 51 37"
          />
          <Woman
            x={99}
            y={30}
            s={0.91}
            flip
            arms="M-11 12Q-16 40 21 42M11 12Q25 18 36 39"
          />
          <Pot x={46} y={78} s={0.95} />
          <Pot x={74} y={78} s={0.84} />
          <Line
            d="
              M32 81H88
              M39 82L34 106
              M81 82L86 106
            "
          />
        </>
      ),
    },
  ];

  return (
   // In Upcoming.jsx — add -mt-px to eliminate any 1px sub-pixel hairline
<section
  id="upcoming"
  className="relative z-20 -mt-px w-full scroll-mt-20 py-12 sm:py-16 px-4 sm:px-6 md:px-12 bg-white rounded-b-2xl sm:rounded-b-3xl md:rounded-b-[3rem] shadow-[0_20px_50px_rgba(0,0,0,0.12)] overflow-hidden flex justify-center"
>
      {/* Soft warm glow behind cards */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[480px] md:w-[600px] h-[320px] sm:h-[480px] md:h-[600px] bg-[#8D4624] blur-[110px] md:blur-[140px] rounded-full pointer-events-none opacity-5" />

      <div className="relative z-10 max-w-5xl w-full flex flex-col items-center">
        <div className="flex flex-col items-center text-center mb-10 sm:mb-14 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal italic font-playfair text-[#8D4624] drop-shadow-sm mb-4 sm:mb-6 tracking-tight">
            Upcoming
          </h2>

          <div className="h-1 bg-gradient-to-r from-[#8D4624] to-[#C87A54] rounded-full mb-5 sm:mb-8 shadow-sm w-20 sm:w-24" />

          <p className="text-[#4A3228] text-base sm:text-lg max-w-2xl font-medium opacity-85 px-2">
            New capabilities we are building to support your entrepreneurial journey
          </p>
        </div>

        {/* 2 Cards styled to match Features with the remaining Warli SVGs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 md:gap-7 w-full">
          {upcomingFeatures.map((item) => (
            <div
              key={item.title}
              style={{ color: item.ink }}
              className={`relative overflow-hidden ${item.cardBg} rounded-2xl sm:rounded-3xl border border-[#8D4624]/15 p-6 sm:p-7 md:p-8 min-h-[225px] sm:min-h-[250px] md:min-h-[270px] flex flex-col justify-start transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-xl group`}
            >
              {/* Soft White Radial Circle Behind Illustration */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-3 bottom-2 w-32 h-32 sm:w-40 sm:h-40 md:w-44 md:h-44 rounded-full bg-gradient-to-br from-white/15 via-white/70 to-white/15 transition-transform duration-700 group-hover:scale-110"
              />

              {/* Warli SVG Illustration */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 120 120"
                fill="currentColor"
                aria-hidden="true"
                className="pointer-events-none absolute right-2.5 sm:right-4 bottom-2.5 sm:bottom-3 w-32 h-32 sm:w-40 sm:h-40 md:w-44 md:h-44 opacity-80 transition-all duration-500 group-hover:scale-105 group-hover:-translate-y-1.5 group-hover:opacity-100"
              >
                {item.art}
              </svg>

              {/* Title & Description */}
              <div className="relative z-10 max-w-[68%] sm:max-w-[66%] md:max-w-[65%]">
                <h3 className="text-xl sm:text-2xl font-bold text-[#6E310E] mb-2 sm:mb-3 tracking-tight">
                  {item.title}
                </h3>

                <p className="text-[#4A3228]/90 text-sm sm:text-base leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Upcoming;