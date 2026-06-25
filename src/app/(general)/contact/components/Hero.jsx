import React from 'react';

const floatKeyframes = `
  @keyframes float {
    0% { transform: translateY(0px); }
    50% { transform: translateY(-14px); }
    100% { transform: translateY(0px); }
  }
`;

const HeroSection = () => {
  const floatingElements = [
    { id: 1, type: 'image', src: 'https://i.pravatar.cc/150?img=1',  top: '10%', left: '22%',  duration: '4s',   delay: '0s'    },
    { id: 2, type: 'image', src: 'https://i.pravatar.cc/150?img=11', top: '32%', left: '10%',  duration: '5.5s', delay: '-1.5s', label: 'Surendra@yourdomain.com' },
    { id: 3, type: 'icon',  icon: '✈️', top: '65%', left: '16%',    duration: '3.8s', delay: '-0.7s', bg: 'bg-[#8ba3b5]' },
    { id: 4, type: 'image', src: 'https://i.pravatar.cc/150?img=12', top: '78%', left: '30%',  duration: '6s',   delay: '-2.8s', label: 'nikhillama@org.co' },
    { id: 5, type: 'image', src: 'https://i.pravatar.cc/150?img=5',  top: '82%', right: '40%', duration: '4.5s', delay: '-1.1s', label: 'help@company.com' },
    { id: 6, type: 'icon',  icon: '@',  top: '15%', right: '22%',   duration: '5s',   delay: '-3.2s', bg: 'bg-[#1da1f2]' },
    { id: 7, type: 'image', src: 'https://i.pravatar.cc/150?img=8',  top: '38%', right: '12%', duration: '3.5s', delay: '-0.4s' },
    { id: 8, type: 'image', src: 'https://i.pravatar.cc/150?img=33', top: '72%', right: '20%', duration: '5.2s', delay: '-2.1s', label: 'admin@mail.com' },
  ];

  return (
    <section className="relative w-full min-h-[80vh] flex items-center justify-center overflow-hidden pt-6 mb-12">
      <style>{floatKeyframes}</style>

      {/* Floating Elements - Hidden below lg (1024px) */}
      <div className="hidden lg:block absolute inset-0 pointer-events-none">
        {floatingElements.map((el) => (
          <div
            key={el.id}
            className="absolute flex flex-col items-center gap-2"
            style={{
              top: el.top,
              left: el.left,
              right: el.right,
              animationName: 'float',
              animationDuration: el.duration,
              animationTimingFunction: 'linear',
              animationIterationCount: 'infinite',
              animationDelay: el.delay,
              willChange: 'transform',
            }}
          >
            {el.label && (
              <span className="text-xs font-medium text-gray-800 bg-white/60 px-2 py-0.5 rounded-md backdrop-blur-sm whitespace-nowrap">
                {el.label}
              </span>
            )}

            {el.type === 'image' ? (
              <img
                src={el.src}
                alt="User Avatar"
                className="w-16 h-16 rounded-full object-cover shadow-xl border-2 border-white pointer-events-auto hover:scale-105 transition-transform duration-300"
              />
            ) : (
              <div className={`w-14 h-14 rounded-full flex items-center justify-center text-white text-2xl shadow-lg pointer-events-auto hover:scale-105 transition-transform duration-300 ${el.bg}`}>
                {el.icon}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="relative z-10 max-w-4xl px-4 text-center flex flex-col items-center">
        <h1 className="text-4xl md:text-5xl xl:text-[56px]! font-bold text-gray-900 tracking-tight leading-[1.15] mb-6">
          Round-the-Clock Assistance, <br className="hidden sm:block" /> Just For You!
        </h1>

        <p className="text-base md:text-lg text-gray-600 mb-10 max-w-2xl leading-relaxed">
          Fueling Your Vision In The Digital Age, Fast, Secure, And Future-Ready Web And Cloud Solutions From Nepal's Leading Hosting Provider.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <button className="px-8 py-3.5 bg-[#173a7c] text-white rounded-lg font-medium hover:bg-blue-900 transition-colors shadow-md w-full sm:w-auto">
            View Open Positions
          </button>
          <button className="px-8 py-3.5 bg-[#dbeafe] text-[#173a7c] rounded-lg font-medium hover:bg-blue-200 transition-colors shadow-sm w-full sm:w-auto">
            About Nest Nepal
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
