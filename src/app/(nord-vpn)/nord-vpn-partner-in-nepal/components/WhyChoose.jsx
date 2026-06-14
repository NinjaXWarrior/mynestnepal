import React from "react";

export default function WhyChoose() {
  return (
    <section className="bg-white py-20">
      <div className="container mx-auto flex flex-wrap lg:flex-nowrap gap-12 xl:gap-18 2xl:gap-20 items-center">
        {/* Right Column: Features Content */}
        <div className="space-y-8">
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-bold text-gray-900 leading-[1.2] tracking-tight">
            Why Choose <span className="text-[#1D4ED8]">Nest Nepal</span> as
            Your NordVPN Partner?
          </h2>

          <div className="space-y-6 pt-2 max-w-2xl">
            {/* Feature 1 */}
            <div className="flex items-start space-x-4">
              <div className="shrink-0 mt-1 text-[#1D4ED8]">
                {/* Badge/Expertise Icon */}
                <svg xmlns="http://www.w3.org/2000/svg" width="37" height="37" viewBox="0 0 2048 2048">
                  <path d="M0 0h2048v2048H0z" fill="none" />
                  <path fill="#000" d="M1920 256v512q0 151-38 285t-105 253t-158 223t-198 195t-224 171t-237 150q-119-70-236-149t-224-171t-198-196t-159-223t-105-253T0 768V256q83 0 161-6t152-22t146-45t144-75q85-55 170-81T960 0q51 0 97 6t89 20t86 34t85 48q72 46 144 75t146 45t152 22t161 6m-128 512V382q-149-8-285-48t-263-121q-68-44-135-64t-149-21q-81 0-148 20t-136 65q-126 81-262 121t-286 48v386q0 127 33 244t92 222t138 200t172 178t193 155t204 130q102-59 203-130t194-154t172-178t138-200t91-223t34-244M960 320q66 0 124 25t101 69t69 102t26 124v128h128v640H512V768h128V640q0-66 25-124t68-101t102-69t125-26m320 960V896H640v384zM768 768h384V640q0-40-15-75t-41-61t-61-41t-75-15t-75 15t-61 41t-41 61t-15 75z" />
                </svg>

              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">
                  Enterprise-Grade Encryption & Privacy
                </h3>
                <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                  NordVPN protects your data with AES-256 encryption, a strict
                  no-logs policy, and advanced security features like Threat
                  Protection Pro that blocks malware, trackers, and malicious
                  websites.
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="flex items-start space-x-4">
              <div className="shrink-0 mt-1 text-[#2563EB]">
                <svg xmlns="http://www.w3.org/2000/svg" width="37" height="37" viewBox="0 0 24 24">
                  <path d="M0 0h24v24H0z" fill="none" />
                  <g fill="none" stroke="#2563EB" stroke-width="1.5">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12s4.477 10 10 10" />
                    <path stroke-linecap="round" stroke-linejoin="round" d="M13 2.05S16 6 16 12m-5 9.95S8 18 8 12s3-9.95 3-9.95M2.63 15.5H12m-9.37-7h18.74" />
                    <path d="M21.879 17.917c.494.304.463 1.043-.045 1.101l-2.567.291l-1.151 2.312c-.228.459-.933.234-1.05-.334l-1.255-6.116c-.099-.48.333-.782.75-.525z" clip-rule="evenodd" />
                  </g>
                </svg>

              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">
                  {" "}
                  Secure Remote Access for Teams
                </h3>
                <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                  Give your employees safe access to company resources from
                  anywhere. NordVPN creates encrypted tunnels for remote work,
                  ensuring sensitive business data.
                </p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="flex items-start space-x-4">
              <div className="shrink-0 mt-1 text-[#EA580C]">
                {/* Location/Map Pin Icon */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="40"
                  height="40"
                  viewBox="0 0 16 16"
                >
                  <path d="M0 0h16v16H0z" fill="none" />
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M18.9237 29.3672C36.546 10.1745 27.5219 0.578125 18.4978 0.578125C9.47368 0.578125 0.44951 10.1745 18.0719 29.3672C18.1854 29.4909 18.3299 29.5544 18.4979 29.5544C18.6657 29.5544 18.8102 29.4909 18.9237 29.3672ZM7.49852 19.7982C8.13705 19.7982 8.65477 20.3158 8.65477 20.9544C8.65477 21.593 8.13705 22.1107 7.49852 22.1107H7.49794L5.96287 34.1093H31.0327L29.4976 22.1107H29.497C28.8585 22.1107 28.3408 21.593 28.3408 20.9544C28.3408 20.3158 28.8585 19.7982 29.497 19.7982H30.5107V19.8025C31.0831 19.8018 31.5799 20.2274 31.6534 20.8099L33.4712 35.0173C33.4887 35.0973 33.498 35.1804 33.498 35.2656C33.498 35.9042 32.9803 36.4219 32.3418 36.4219H4.65392V36.4175C4.60623 36.4175 4.55795 36.4145 4.50939 36.4083C3.87822 36.3285 3.43133 35.7522 3.51119 35.121L5.32953 20.9078C5.35396 20.2909 5.86177 19.7982 6.48477 19.7982H7.49852ZM18.4978 6.68761C20.9337 6.68761 22.9083 8.66219 22.9083 11.098C22.9083 13.5338 20.9337 15.5084 18.4978 15.5084C16.062 15.5084 14.0874 13.5338 14.0874 11.098C14.0874 8.66219 16.062 6.68761 18.4978 6.68761Z"
                    fill="#F25022"
                    fill="#E02F1F"
                    d="M8 12a1.5 1.5 0 0 1-1.474-1.22a5 5 0 0 1-2.474-1.712a5 5 0 1 1 8.924-3.567c.027.275-.2.499-.476.499s-.497-.225-.53-.499a4 4 0 1 0-5.285 4.278A1.5 1.5 0 1 1 8 12m-4-1.5v-.027a6 6 0 0 1-.748-.805A1.5 1.5 0 0 0 3 10.5v.5c0 1.971 1.86 4 5 4s5-2.029 5-4v-.5A1.5 1.5 0 0 0 11.5 9H10c.219.29.375.63.45 1h1.05a.5.5 0 0 1 .5.5v.5c0 1.438-1.432 3-4 3s-4-1.562-4-3zM8 8a2.5 2.5 0 0 0-1.572.556A2.99 2.99 0 0 1 5 6a3 3 0 1 1 4.572 2.556A2.5 2.5 0 0 0 8 8M6 6a2 2 0 1 0 4 0a2 2 0 0 0-4 0"
                  />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">
                  Local Setup with Global Reach
                </h3>
                <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                  Our team handles the technical setup while you enjoy instant
                  access to NordVPN's global network of over 6,000 servers in
                  60+ countries. Stream, browse, and work without
                  geo-restrictions.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Left Column: Video Placeholder */}
        <div className="relative aspect-square w-full max-w-125 mx-auto lg:mx-0 bg-[#F3F3F3] rounded-2xl flex items-center justify-center group cursor-pointer border border-gray-100 shadow-sm transition hover:shadow-md">
          {/* Play Button */}
          <div className="w-20 h-20 bg-transparent flex items-center justify-center transition transform group-hover:scale-110">
            <svg
              className="w-16 h-16 text-[#CCCCCC] group-hover:text-gray-400 transition-colors"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
