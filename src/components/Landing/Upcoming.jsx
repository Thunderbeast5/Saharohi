import React from 'react';
import { TbRobot, TbHeartHandshake } from 'react-icons/tb';

const Upcoming = () => {
  const upcomingFeatures = [
    {
      title: 'Chatbot for Schemes Assistant',
      description:
        'Get instant, personalized help discovering and navigating government schemes, loans, and grants.',
      icon: <TbRobot className="text-4xl text-[#8D4624]" />,
    },
    {
      title: 'Mentoring',
      description:
        'Connect directly with experienced mentors for one-on-one guidance tailored to your business stage and goals.',
      icon: <TbHeartHandshake className="text-4xl text-[#8D4624]" />,
    },
  ];

  return (
    <section
      id="upcoming"
      className="relative z-20 w-full scroll-mt-20 py-24 px-6 md:px-12 bg-white rounded-b-3xl md:rounded-b-[3rem] shadow-[0_20px_50px_rgba(0,0,0,0.12)] overflow-hidden flex justify-center"
    >
      {/* Soft warm glow behind cards */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#8D4624] blur-[140px] rounded-full pointer-events-none opacity-5"></div>

      <div className="relative z-10 max-w-4xl w-full flex flex-col items-center">
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-normal italic font-playfair text-[#8D4624] drop-shadow-sm mb-6 tracking-tight">
            Upcoming
          </h2>

          <div className="h-1 bg-gradient-to-r from-[#8D4624] to-[#C87A54] rounded-full mb-8 shadow-sm w-24"></div>

          <p className="text-[#4A3228] text-lg max-w-2xl font-medium opacity-85">
            New capabilities we are building to support your entrepreneurial journey
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
          {upcomingFeatures.map((item, index) => (
            <div
              key={index}
              className="relative overflow-hidden bg-[#FCFAF8] rounded-3xl border border-[#8D4624]/15 border-dashed p-8 shadow-sm hover:-translate-y-2 hover:bg-white hover:border-[#8D4624]/30 hover:shadow-xl transition-all duration-300 ease-out flex flex-col items-start group"
            >
              <div className="w-full flex items-center justify-between mb-6">
                <div className="relative z-10 w-16 h-16 rounded-2xl flex items-center justify-center bg-white border border-[#8D4624]/15 shadow-sm group-hover:scale-105 transition-transform duration-300">
                  {item.icon}
                </div>

                <span className="px-3 py-1 rounded-full bg-[#8D4624]/10 text-[#8D4624] text-xs font-semibold">
                  In Development
                </span>
              </div>

              <h3 className="relative z-10 text-xl font-bold text-[#8D4624] mb-3">
                {item.title}
              </h3>
              <p className="relative z-10 text-[#4A3228] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Upcoming;