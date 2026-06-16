import React from 'react';

export default function CoreValues() {
  const values = [
    {
      id: 1,
      title: 'Innovation',
      description: 'At Nest Nepal, you’ll drive innovation, experiment with new ideas, and help shape the future of Nepal’s tech ecosystem.',
      icon: (
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M7.50033 27.5C5.00033 29.6 4.16699 35.8333 4.16699 35.8333C4.16699 35.8333 10.4003 35 12.5003 32.5C13.6837 31.1 13.667 28.95 12.3503 27.65C11.7025 27.0317 10.8491 26.6744 9.95404 26.6467C9.05892 26.619 8.18512 26.9229 7.50033 27.5Z" stroke="white" stroke-width="3.33333" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M20 25L15 20C15.8869 17.6991 17.0037 15.4935 18.3333 13.4167C20.2753 10.3117 22.9794 7.75511 26.1883 5.99018C29.3973 4.22525 33.0044 3.31064 36.6667 3.33336C36.6667 7.86669 35.3667 15.8334 26.6667 21.6667C24.5615 22.9979 22.3281 24.1146 20 25Z" stroke="white" stroke-width="3.33333" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M15.0003 20H6.66699C6.66699 20 7.58366 14.95 10.0003 13.3333C12.7003 11.5333 18.3337 13.3333 18.3337 13.3333" stroke="white" stroke-width="3.33333" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M20 25V33.3334C20 33.3334 25.05 32.4167 26.6667 30C28.4667 27.3 26.6667 21.6667 26.6667 21.6667" stroke="white" stroke-width="3.33333" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      )
    },
    {
      id: 2,
      title: 'Meaningful Work',
      description: 'Contribute to projects that make a real difference. Every role at Nest Nepal allows you to create impact through technology and innovation.',
      // Custom thumbs-up SVG path matching the mockup style
      icon: (
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M11.667 16.6667V36.6667" stroke="white" stroke-width="3.33333" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M24.9997 9.79998L23.333 16.6666H33.0497C33.5672 16.6666 34.0775 16.7871 34.5404 17.0186C35.0032 17.25 35.4059 17.586 35.7163 18C36.0268 18.414 36.2367 18.8946 36.3292 19.4037C36.4218 19.9128 36.3946 20.4365 36.2497 20.9333L32.3663 34.2666C32.1644 34.959 31.7433 35.5672 31.1663 36C30.5894 36.4327 29.8876 36.6666 29.1663 36.6666H6.66634C5.78229 36.6666 4.93444 36.3155 4.30932 35.6903C3.6842 35.0652 3.33301 34.2174 3.33301 33.3333V20C3.33301 19.1159 3.6842 18.2681 4.30932 17.643C4.93444 17.0178 5.78229 16.6666 6.66634 16.6666H11.2663C11.8865 16.6663 12.4942 16.493 13.0213 16.1662C13.5483 15.8394 13.9737 15.372 14.2497 14.8166L19.9997 3.33331C20.7856 3.34305 21.5592 3.53026 22.2627 3.88097C22.9661 4.23168 23.5812 4.73682 24.062 5.35865C24.5428 5.98048 24.8769 6.70291 25.0392 7.47198C25.2016 8.24105 25.1881 9.03687 24.9997 9.79998Z" stroke="white" stroke-width="3.33333" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      )
    },
    {
      id: 3,
      title: 'Community Engagement',
      description: 'Your work at Nest Nepal contributes to initiatives that positively impact society beyond the workplace.',
      // Custom users group SVG path matching the mockup style
      icon: (
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M26.6663 35V31.6667C26.6663 29.8986 25.964 28.2029 24.7137 26.9526C23.4635 25.7024 21.7678 25 19.9997 25H9.99967C8.23156 25 6.53587 25.7024 5.28563 26.9526C4.03539 28.2029 3.33301 29.8986 3.33301 31.6667V35" stroke="white" stroke-width="3.33333" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M26.667 5.21332C28.0966 5.58393 29.3626 6.41876 30.2665 7.58676C31.1703 8.75475 31.6607 10.1898 31.6607 11.6667C31.6607 13.1435 31.1703 14.5785 30.2665 15.7465C29.3626 16.9145 28.0966 17.7494 26.667 18.12" stroke="white" stroke-width="3.33333" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M36.667 35V31.6667C36.6659 30.1896 36.1743 28.7546 35.2693 27.5872C34.3643 26.4198 33.0972 25.586 31.667 25.2167" stroke="white" stroke-width="3.33333" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M14.9997 18.3333C18.6816 18.3333 21.6663 15.3486 21.6663 11.6667C21.6663 7.98477 18.6816 5 14.9997 5C11.3178 5 8.33301 7.98477 8.33301 11.6667C8.33301 15.3486 11.3178 18.3333 14.9997 18.3333Z" stroke="white" stroke-width="3.33333" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      )
    }
  ];

  return (
    <section className="w-full bg-white text-black py-12 pb-16 px-4  lg:px-8 selection:bg-blue-50">
      <div className="container mx-auto flex flex-col items-center space-y-16 md:space-y-16">

        {/* Main Section Header */}
        <div className="text-center">
          <h2 className="font-medium!">
            Our Core Values
          </h2>
        </div>

        {/* Core Values 3-Column Grid System */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16 w-full ">
          {values.map((value) => (
            <div
              key={value.id}
              className="flex flex-col items-center text-center space-y-4 max-w-sm mx-auto md:max-w-none"
            >
              {/* Circular Icon Badge */}
              <div className="w-20 h-20 bg-[#0062CA] bg-[linear-gradient(115deg,#1A326D_28.83%,#045DC3_118.14%)] px-6 py-3  text-white rounded-full flex items-center justify-center shadow-md transition-transform duration-300 hover:scale-105">
                {value.icon}
              </div>

              {/* Title Header */}
              <h3 className="text-xl md:text-[24px]! font-bold text-zinc-900 tracking-tight pt-2">
                {value.title}
              </h3>

              {/* Description Copy */}
              <p className="text-zinc-700 text-sm md:text-lg font-normal leading-relaxed max-w-xs sm:max-w-sm">
                {value.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom CTA Action Button Matrix Row */}
        <div className="flex  text-nowrap flex-wrap items-center justify-center gap-4 pt-4 w-full sm:w-auto">
          <button className="w-full sm:w-auto bg-[#0062CA] bg-[linear-gradient(115deg,#1A326D_28.83%,#045DC3_118.14%)] px-6 py-3  text-white rounded-lg transition-colors shadow-sm">
            View Open Positions
          </button>
          <button className="w-full sm:w-auto  bg-[#D4E1FF]  hover:bg-blue-50/50 font-medium  px-8 py-3 rounded-full transition-all">
            About Nest Nepal
          </button>
        </div>

      </div>
    </section>
  );
}