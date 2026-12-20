// import React from 'react';

// const Features = () => {
//   const features = [
//     {
//       title: 'AI Flyer Maker',
//       description: 'Create attractive posters and promotional flyers.',
//       cardBg: 'bg-[#F8E4D4]',
//       accentColor: '#8D4624',
//       artType: 'warli-craft',
//     },
//     {
//       title: 'Business Community',
//       description: 'Connect with buyers, sellers and other entrepreneurs.',
//       cardBg: 'bg-[#F2E5DC]',
//       accentColor: '#6E310E',
//       artType: 'warli-tarpa',
//     },
//     {
//       title: 'Social Media Support',
//       description: 'Create posts, captions and marketing messages.',
//       cardBg: 'bg-[#F9EBDC]',
//       accentColor: '#9A532E',
//       artType: 'warli-tree',
//     },
//   ];

//   const renderWarliArt = (feature) => {
//     const stroke = feature.accentColor;

//     return (
//       <div className="pointer-events-none absolute -right-4 -bottom-4 w-56 h-56 select-none transition-transform duration-500 ease-out group-hover:scale-105">
//         {/* Soft warm halo behind Warli motif */}
//         <div
//           className="absolute top-3 right-3 w-40 h-40 rounded-full opacity-35"
//           style={{
//             background: `radial-gradient(circle, #FFFFFF 0%, ${stroke}33 100%)`,
//           }}
//         />

//         {/* Card 1: Warli Artisan & Chowk Frame */}
//         {feature.artType === 'warli-craft' && (
//           <svg
//             viewBox="0 0 200 200"
//             className="absolute bottom-2 right-2 w-48 h-48 opacity-40"
//             fill="none"
//           >
//             <rect
//               x="44"
//               y="32"
//               width="124"
//               height="136"
//               stroke={stroke}
//               strokeWidth="2"
//               strokeDasharray="4 4"
//             />
//             <rect x="52" y="40" width="108" height="120" stroke={stroke} strokeWidth="2.2" />
//             <polygon points="52,40 66,40 52,54" fill={stroke} />
//             <polygon points="160,40 146,40 160,54" fill={stroke} />
//             <polygon points="52,160 66,160 52,146" fill={stroke} />
//             <polygon points="160,160 146,160 160,146" fill={stroke} />

//             {/* Warli Sun */}
//             <circle cx="132" cy="64" r="10" stroke={stroke} strokeWidth="2" />
//             <circle cx="132" cy="64" r="4" fill={stroke} />
//             <path
//               d="M132 47V51M132 77V81M115 64H119M145 64H149M120 52L123 55M141 73L144 76M144 52L141 55M123 73L120 76"
//               stroke={stroke}
//               strokeWidth="1.8"
//               strokeLinecap="round"
//             />

//             {/* Warli Woman Artisan */}
//             <circle cx="94" cy="78" r="7" fill={stroke} />
//             <circle cx="86" cy="75" r="3.5" fill={stroke} />
//             <polygon points="94,87 79,112 109,112" fill={stroke} />
//             <polygon points="94,110 77,138 111,138" fill={stroke} />
//             <path
//               d="M84 96 L70 84 L76 72"
//               stroke={stroke}
//               strokeWidth="2.6"
//               strokeLinecap="round"
//               strokeLinejoin="round"
//             />
//             <path
//               d="M104 96 L120 88 L128 98"
//               stroke={stroke}
//               strokeWidth="2.6"
//               strokeLinecap="round"
//               strokeLinejoin="round"
//             />
//             <path
//               d="M87 138 L83 154 M101 138 L105 154"
//               stroke={stroke}
//               strokeWidth="2.6"
//               strokeLinecap="round"
//             />
//           </svg>
//         )}

//         {/* Card 2: Warli Tarpa Circle Dance */}
//         {feature.artType === 'warli-tarpa' && (
//           <svg
//             viewBox="0 0 200 200"
//             className="absolute bottom-2 right-2 w-48 h-48 opacity-40"
//             fill="none"
//           >
//             <circle
//               cx="112"
//               cy="108"
//               r="66"
//               stroke={stroke}
//               strokeWidth="2"
//               strokeDasharray="3 5"
//             />
//             <circle cx="112" cy="108" r="56" stroke={stroke} strokeWidth="1.5" />

//             <circle cx="112" cy="108" r="10" stroke={stroke} strokeWidth="2" />
//             <circle cx="112" cy="108" r="3.5" fill={stroke} />

//             {[0, 90, 180, 270].map((angle, i) => (
//               <g key={i} transform={`rotate(${angle} 112 108)`}>
//                 <circle cx="112" cy="58" r="5.5" fill={stroke} />
//                 <circle cx="118" cy="56" r="2.5" fill={stroke} />
//                 <polygon points="112,65 101,80 123,80" fill={stroke} />
//                 <polygon points="112,79 100,95 124,95" fill={stroke} />
//                 <path
//                   d="M104 71 L86 66 M120 71 L138 66"
//                   stroke={stroke}
//                   strokeWidth="2.2"
//                   strokeLinecap="round"
//                 />
//                 <path
//                   d="M106 95 L102 103 M118 95 L122 103"
//                   stroke={stroke}
//                   strokeWidth="2.2"
//                   strokeLinecap="round"
//                 />
//               </g>
//             ))}
//           </svg>
//         )}

//         {/* Card 3: Warli Tree of Life & Birds */}
//         {feature.artType === 'warli-tree' && (
//           <svg
//             viewBox="0 0 200 200"
//             className="absolute bottom-2 right-2 w-48 h-48 opacity-40"
//             fill="none"
//           >
//             <line x1="36" y1="168" x2="176" y2="168" stroke={stroke} strokeWidth="2.5" />
//             <polygon points="44,168 62,146 80,168" stroke={stroke} strokeWidth="2" />
//             <polygon points="134,168 152,146 170,168" stroke={stroke} strokeWidth="2" />

//             <path
//               d="M106 168 V82"
//               stroke={stroke}
//               strokeWidth="3.2"
//               strokeLinecap="round"
//             />
//             <path
//               d="M106 136 C84 136, 72 122, 76 108 C79 98, 90 100, 88 110"
//               stroke={stroke}
//               strokeWidth="2.4"
//               strokeLinecap="round"
//             />
//             <path
//               d="M106 136 C128 136, 140 122, 136 108 C133 98, 122 100, 124 110"
//               stroke={stroke}
//               strokeWidth="2.4"
//               strokeLinecap="round"
//             />
//             <path
//               d="M106 106 C88 106, 80 92, 85 80 C88 72, 96 75, 94 83"
//               stroke={stroke}
//               strokeWidth="2.4"
//               strokeLinecap="round"
//             />
//             <path
//               d="M106 106 C124 106, 132 92, 127 80 C124 72, 116 75, 118 83"
//               stroke={stroke}
//               strokeWidth="2.4"
//               strokeLinecap="round"
//             />

//             <polygon points="106,54 96,72 116,72" fill={stroke} />
//             <polygon points="66,96 58,110 74,110" fill={stroke} />
//             <polygon points="146,96 138,110 154,110" fill={stroke} />
//             <polygon points="78,66 71,78 85,78" fill={stroke} />
//             <polygon points="134,66 127,78 141,78" fill={stroke} />

//             <path
//               d="M52 52 Q60 44 66 52 Q72 44 80 52"
//               stroke={stroke}
//               strokeWidth="2.2"
//               strokeLinecap="round"
//             />
//             <path
//               d="M138 44 Q145 37 150 44 Q155 37 162 44"
//               stroke={stroke}
//               strokeWidth="2.2"
//               strokeLinecap="round"
//             />
//           </svg>
//         )}
//       </div>
//     );
//   };

//   return (
//     <section
//       id="what-we-offer"
//       className="relative w-full scroll-mt-20 py-24 px-6 md:px-12 bg-white overflow-hidden flex justify-center"
//     >
//       {/* Soft warm glow behind cards */}
//       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#8D4624] blur-[140px] rounded-full pointer-events-none opacity-5"></div>

//       <div className="relative z-10 max-w-6xl w-full flex flex-col items-center">
//         <div className="flex flex-col items-center text-center mb-16">
//           <h2 className="text-3xl md:text-5xl font-normal italic font-playfair text-[#8D4624] drop-shadow-sm mb-6 tracking-tight">
//             What We Offer
//           </h2>

//           <div className="h-1 bg-gradient-to-r from-[#8D4624] to-[#C87A54] rounded-full mb-8 shadow-sm w-24"></div>

//           <p className="text-[#4A3228] text-lg max-w-2xl font-medium opacity-85">
//             Comprehensive tools and support designed specifically for women entrepreneurs
//           </p>
//         </div>

//         {/* 1 Row, 3 Cards with warm brown-tinted surfaces */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-7 w-full">
//           {features.map((feature, index) => (
//             <div
//               key={index}
//               className={`relative overflow-hidden ${feature.cardBg} rounded-3xl border border-[#8D4624]/15 p-8 min-h-[260px] flex flex-col justify-start transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-xl group`}
//             >
//               {/* Traditional Warli Art Watermark on Bottom-Right */}
//               {renderWarliArt(feature)}

//               {/* Title & Description */}
//               <div className="relative z-10 max-w-[75%]">
//                 <h3 className="text-2xl font-bold text-[#6E310E] mb-3 tracking-tight">
//                   {feature.title}
//                 </h3>

//                 <p className="text-[#4A3228]/90 text-base leading-relaxed">
//                   {feature.description}
//                 </p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Features;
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
      // Warli woman painting a promotional poster
      art: (
        <>
          <Woman
            x={25}
            y={27}
            arms="M-11 12Q-20 37 16 35M11 12Q24 32 33 16"
          />

          {/* Painting brush and poster */}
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

          {/* Paint bowl */}
          <path d="M33 60H53Q43 80 33 60" />

          {/* Product illustration */}
          <Pot x={84} y={66} s={1.1} />
        </>
      ),
    },
    {
      title: 'Business Community',
      description: 'Connect with buyers, sellers and other entrepreneurs.',
      cardBg: 'bg-[#F2E5DC]',
      ink: '#6E310E',
      // Traditional village marketplace
      art: (
        <>
          {/* Seller */}
          <Woman
            x={24}
            y={48}
            s={0.7}
            arms="M-11 12Q-15 47 36 40M11 12Q24 36 58 9"
          />

          {/* Buyer */}
          <Woman
            x={96}
            y={48}
            s={0.7}
            flip
            arms="M-11 12Q-12 44 43 40M11 12Q25 30 45 9"
          />

          {/* Traditional market roof */}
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

          {/* Product */}
          <Pot x={57} y={76} s={0.82} />

          {/* Exchange */}
          <circle cx="65" cy="51" r="4" />
        </>
      ),
    },
    {
      title: 'Social Media Support',
      description: 'Create posts, captions and marketing messages.',
      cardBg: 'bg-[#F9EBDC]',
      ink: '#9A532E',
      // Woman spreading information among villagers
      art: (
        <>
          {/* Announcing woman */}
          <Woman
            x={22}
            y={24}
            s={0.98}
            arms="M-11 12Q-22 -3 9 0M11 12Q24 8 11 -4"
          />

          {/* Voice lines */}
          <Line
            d="
              M42 22L57 14
              M43 29L63 29
              M42 36L55 43
            "
          />

          {/* First listener */}
          <Woman
            x={72}
            y={44}
            s={0.75}
            flip
            arms="M-11 12Q-23 30 -8 39M11 12Q24 1 8 -2"
          />

          {/* Second listener */}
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
    <section
      id="what-we-offer"
      className="relative w-full scroll-mt-20 py-16 px-6 md:px-12 bg-white overflow-hidden flex justify-center"
    >
      {/* Soft warm glow behind cards */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#8D4624] blur-[140px] rounded-full pointer-events-none opacity-5"></div>

      <div className="relative z-10 max-w-6xl w-full flex flex-col items-center">
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-normal italic font-playfair text-[#8D4624] drop-shadow-sm mb-6 tracking-tight">
            What We Offer
          </h2>

          <div className="h-1 bg-gradient-to-r from-[#8D4624] to-[#C87A54] rounded-full mb-8 shadow-sm w-24"></div>

          <p className="text-[#4A3228] text-lg max-w-2xl font-medium opacity-85">
            Comprehensive tools and support designed specifically for women entrepreneurs
          </p>
        </div>

        {/* 1 Row, 3 Cards with warm brown surfaces & custom Warli illustrations */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 w-full">
          {features.map((feature) => (
            <div
              key={feature.title}
              style={{ color: feature.ink }}
              className={`relative overflow-hidden ${feature.cardBg} rounded-3xl border border-[#8D4624]/15 p-8 min-h-[270px] flex flex-col justify-start transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-xl group`}
            >
              {/* Soft White Radial Circle Behind Illustration */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-4 bottom-2 w-44 h-44 rounded-full bg-gradient-to-br from-white/15 via-white/70 to-white/15 transition-transform duration-700 group-hover:scale-110"
              />

              {/* Warli SVG Illustration */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 120 120"
                fill="currentColor"
                aria-hidden="true"
                className="pointer-events-none absolute right-3 bottom-3 w-40 h-40 opacity-80 transition-all duration-500 group-hover:scale-105 group-hover:-translate-y-1.5 group-hover:opacity-100"
              >
                {feature.art}
              </svg>

              {/* Title & Description */}
              <div className="relative z-10 max-w-[65%]">
                <h3 className="text-2xl font-bold text-[#6E310E] mb-3 tracking-tight">
                  {feature.title}
                </h3>

                <p className="text-[#4A3228]/90 text-base leading-relaxed">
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