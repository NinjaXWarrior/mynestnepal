import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function MicrosftFeatures() {
  const apps = [
    {
      name: "Office 365",
      href: "/microsoft-office-365", // <-- Add your link here
      icon: (
        <Image
          src="/revamp/microsoft-partner/office365.svg"
          alt="Office 365 Logo"
          width={200}
          height={200}
          className="transition-transform duration-300 size-5 sm:size-7  group-hover:scale-110"
        />
      ),
    },
    {
      name: "Copilot",
      href: "/microsoft-copilot-in-nepal", // <-- Add your link here
      icon: (
        <Image
          src="/revamp/microsoft-partner/copilot.svg"
          alt="Copilot Logo"
          width={200}
          height={200}
          className="transition-transform duration-300 size-5 sm:size-7  group-hover:scale-110"
        />
      ),
    },
    {
      name: "Power BI",
      href: "/microsoft-power-bi-in-nepal", // <-- Add your link here
      icon: (
        <Image
          src="/revamp/microsoft-partner/powerbi.svg"
          alt="Power BI Logo"
          width={200}
          height={200}
          className="transition-transform duration-300 size-5 sm:size-7  group-hover:scale-110"
        />
      ),
    },
    {
      name: "LTSC 2024",
      href: "/microsoft-office-ltsc", // <-- Add your link here
      icon: (
        <Image
          src="/revamp/microsoft-partner/ltsc.svg"
          alt="LTSC 2024 Logo"
          width={200}
          height={200}
          className="transition-transform duration-300 size-5 sm:size-7  group-hover:scale-110"
        />
      ),
    },
    {
      name: "Azure",
      href: "/microsoft-azure", // <-- Add your link here
      icon: (
        <Image
          src="/revamp/microsoft-partner/office365.svg"
          alt="Azure Logo"
          width={200}
          height={200}
          className="transition-transform duration-300 size-5 sm:size-7  group-hover:scale-110"
        />
      ),
    },
    {
      name: "Defender",
      href: "/microsoft-defender-in-nepal", // <-- Add your link here
      icon: (
        <Image
          src="/revamp/microsoft-partner/defender.svg"
          alt="Defender Logo"
          width={200}
          height={200}
          className="transition-transform duration-300 size-6 sm:size-8   group-hover:scale-110"
        />
      ),
    },
  ];

  return (
    <section className=" container pb-12 sm:py-16 pb-0 px-0 sm:px-4 md:px-8 flex justify-center items-center">
      <div className="bg-white w-full lg:w-fit! sm:rounded-2xl border border-gray-200/80 p-4 py-6 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">
        {/* Left Side: Dark Violet Banner Promo Panel */}
        <div className="lg:col-span-5 relative overflow-hidden rounded-xl p-6 sm:p-8 flex flex-col items-center justify-center min-h-[300px] sm:min-h-[350px] text-center group border border-[#5B1BB8]/40">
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
              className="transition-transform duration-300 w-32 sm:w-40"
            />
          </div>

          {/* Heading and Typography Stack */}
          <div className="relative z-10 my-auto w-full max-w-md px-2 space-y-4">
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight leading-tight">
              Explore <br />
              <span>Microsoft Products</span>
            </h3>
            <p className="mb-6  leading-relaxed max-w-xs  mx-auto">
              Run your organization securely using Microsoft's stable, collaborative corporate software.
            </p>
          </div>
        </div>

        {/* Right Side: Featured Apps List */}
        <div className="lg:col-span-7 flex flex-col justify-center w-full">
          <div className="border-b border-gray-100 pb-4 mb-6 md:mb-8">
            <h4 className="uppercase font-bold tracking-widest text-center lg:text-left text-sm md:text-base">
              Featured Apps
            </h4>
          </div>

          {/* Responsive Grid: 1 col on mobile, 2 on tablet, 2 or 3 on desktop */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {apps.map((app, idx) => (
              <a
                key={idx}
                href={app.href}
                className="flex border hover:scale-105 transition-all duration-300 border-gray-200 px-4 w-full rounded-full p-2  items-center gap-2 sm:gap-4 group cursor-pointer"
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
                  <h5 className="font-bold text-gray-900 text-sm  transition-colors">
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
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
