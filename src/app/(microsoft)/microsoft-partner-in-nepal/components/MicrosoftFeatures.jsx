import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function MicrosftFeatures() {
  const apps = [
    {
      name: "Office 365",
      description: "Comprehensive CRM platform for customer-facing teams.",
      icon: "/revamp/microsoft-partner/feat1.svg",
      link: "/microsoft-office-365/",
    },
    {
      name: "Copilot",
      description: "Secure email service for teams of all sizes.",
      icon: "/revamp/microsoft-partner/feat2.svg",
      link: "/microsoft-copilot-in-nepal/",
    },
    {
      name: "LTSC",
      description: "Helpdesk software to deliver great customer support.",
      icon: "/revamp/microsoft-partner/feat5.svg",
      link: "/microsoft-office-ltsc/",
    },
    {
      name: "Defender",
      description: "Helpdesk software to deliver great customer support.",
      icon: "/revamp/microsoft-partner/feat3.svg",
      link: "/microsoft-defender-in-nepal/",
    },
    {
      name: "Power Bi",
      description: "AI-powered platform to build custom business apps.",
      icon: "/revamp/microsoft-partner/feat4.svg",
      link: "/microsoft-power-bi-in-nepal/",
    },
    {
      name: "Azure",
      description: "AI-powered platform to build custom business apps.",
      icon: "/revamp/microsoft-partner/feat6.svg",
      link: "/microsoft-azure/",
    },
  ];

  return (
    <section className="container mx-auto py-12 sm:py-16 flex justify-center items-center">
      <div className="bg-white w-full rounded-2xl border border-gray-200/80 p-5 py-8 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Left Side: Dark Violet Banner Promo Panel */}
        <div className="lg:col-span-5 relative overflow-hidden rounded-xl p-6 sm:p-8 flex flex-col items-center justify-center min-h-[300px] sm:min-h-[350px] text-center group ">
          <div className="absolute inset-0">
            <div className="h-full w-full relative">
              <Image
                src="/revamp/microsoft-partner/gradient-bg.webp"
                alt="Zia Agent Studio Banner Background"
                layout="fill"
                objectFit="cover"
                className="transition-opacity duration-500"
              />
            </div>
          </div>

          <div className="relative mt-4 mb-4 rounded-2xl flex items-center justify-center">
            <Image
              src="/revamp/microsoft-partner/microsoft-logo.png"
              alt="Microsoft Logo"
              width={200}
              height={200}
              className="transition-transform duration-300 w-32 sm:w-46"
            />
          </div>

          {/* Heading and Typography Stack */}
          <div className="relative z-10 my-auto w-full max-w-md px-2 space-y-4">
            <h3 className="text-2xl sm:text-3xl font-medium tracking-tight leading-tight">
              Explore <br />
              <span>Microsoft Products</span>
            </h3>
            <p className="mb-6 leading-relaxed text-sm sm:text-base text-[#0C0C0CDD] max-w-xs mx-auto">
              Run your organization securely using Microsoft's stable,
              collaborative corporate software.
            </p>
          </div>
        </div>

        {/* Right Side: Featured Apps List */}
        <div className="lg:col-span-7 flex flex-col justify-center w-full">
          <div className="border-b border-gray-100 pb-4 mb-6 md:mb-8">
            <h4 className="uppercase font-medium tracking-widest text-center text-[#333333] lg:text-left text-sm">
              Featured Apps
            </h4>
          </div>

          {/* Responsive Grid: 1 col on mobile, 2 on tablet, 2 or 3 on desktop */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {apps.map((app, idx) => (
              <Link
                key={idx}
                href={app.link}
                className="flex border hover:scale-103 transition-all duration-100 border-gray-200 px-4 w-full rounded-full p-3 items-center justify-between group cursor-pointer"
              >
                <div className="flex items-center gap-3 sm:gap-4 overflow-hidden">
                  {/* Clean scalable icon box */}
                  <div className="shrink-0 transition-transform duration-300">
                    <Image
                      src={app.icon}
                      alt={`${app.name} Logo`}
                      width={30}
                      height={30}
                      className="w-6 h-6 sm:w-7 sm:h-7 group-hover:scale-110"
                    />
                  </div>

                  {/* App Name */}
                  <h5 className="font-normal text-[#010101] text-sm md:text-base  transition-colors">
                    {app.name}
                  </h5>
                </div>

                {/* Arrow Icon */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="shrink-0 w-4 h-4 sm:w-5 sm:h-5 ml-2"
                >
                  <path
                    d="M4.96326 11.9109L18.8594 11.9109M11.9113 18.859L18.8594 11.9109L11.9113 4.96289"
                    stroke="#1E1E1E"
                    strokeWidth="1.48887"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
            ))}
          </div>

               {/* Learn More Button */}
          <div className="mt-8 flex justify-start">
            <Link 
              href="#microsoft-services" 
              className="group inline-flex items-center gap-2 text-sm md:text-base text-[#0370C8] hover:scale-103 transition-all duration-100"
            >
              Learn More
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                className="w-4.5 h-4.5"
              >
                <path
                  d="M4.96326 11.9109L18.8594 11.9109M11.9113 18.859L18.8594 11.9109L11.9113 4.96289"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}