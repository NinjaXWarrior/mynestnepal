"use client"
import React from 'react';
import Image from 'next/image';

export default function CloudSolutions() {
  // Mock data for the partner logos. Replace `src` paths with your actual asset paths.
  const logos = [
    { name: 'Google Workspace', src: '/revamp/home/icon/gworkspace.png', width: 120, height: 40 },
    { name: 'NordVPN', src: '/revamp/home/icon/nordvpn.png', width: 100, height: 35 },
    { name: 'Bigin by Zoho CRM', src: '/revamp/home/icon/bigin.png', width: 110, height: 35 },
    { name: 'Zoho ZeptoMail', src:'/revamp/home/icon/zeptomail.png', width: 130, height: 35 },
    { name: 'Zoho Mail', src: '/revamp/home/icon/zohomail.png', width: 100, height: 35 },
    { name: 'Zoho Workplace', src: '/revamp/home/icon/zohoworkplace.png', width: 140, height: 35 },
    { name: 'Zoho CRM', src: '/revamp/home/icon/aws.png', width: 70, height: 35 },
    { name: 'Zoho Invoice', src:'/revamp/home/icon/zohoinvoice.png', width: 120, height: 35 },
    { name: 'Office 365', src: '/revamp/home/icon/office365.png', width: 160, height: 35 },
    { name: 'Microsoft Copilot', src: '/revamp/home/icon/copilot.png', width: 140, height: 35 },
    { name: 'Zoom', src: '/revamp/home/icon/zoom.png', width: 100, height: 30 },
    { name: 'AWS', src: '/revamp/home/icon/aws.png', width: 70, height: 40 },
  ];

  return (
    <section className=" py-16 container mx-auto font-sans">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        
        {/* Left Column: Content */}
        <div className="lg:col-span-1 space-y-6">
          {/* Badge */}
          <div>
            <span className="inline-block home-badge text-xs font-semibold px-4 py-1.5 rounded-full border border-blue-100">
              Web Hosting
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 tracking-tight">
            More Cloud Solutions
          </h2>

          {/* Description */}
          <p className="text-gray-600 leading-relaxed text-base md:text-lg">
            Switching to UltaMail is simple. Our migration tool works with any provider 
            and securely copies all your emails and folders in just a few steps, so you 
            can keep working without interruptions. If you need help at any point, our 
            support team is ready to assist.
          </p>

          {/* Features List */}
          <ul className="space-y-4 pt-2">
            {[1, 2, 3].map((_, index) => (
              <li key={index} className="flex items-start space-x-3">
                <span className="flex-shrink-0 mt-1">
                  <svg 
                    className="h-5 w-5 text-blue-600" 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor" 
                    strokeWidth={2.5}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <span className="text-gray-900 font-medium text-sm md:text-base">
                  Contrary to popular belief, Lorem Ipsum is not simply random text.
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Column: Logo Grid Container */}
        <div className="lg:col-span-1 bg-[#dedede40] border border-gray-100 rounded-3xl p-8 md:p-12 min-h-[400px] flex items-center justify-center">
          <div className="flex flex-wrap gap-x-8 gap-y-12 w-full items-center justify-between items-center">
            {logos.map((logo) => (
              <div 
                key={logo.name} 
                className="w-fit flex justify-center items-center p-2 transition-transform duration-200 hover:scale-105"
              >
                {/* Using standard `img` here for immediate fallback presentation.
                  For optimal production performance, swap with Next.js <Image /> component once assets are in public foldder:
                  <Image src={logo.src} alt={logo.name} width={logo.width} height={logo.height} className="object-contain max-h-10" />
                */}
                <img 
                  src={logo.src} 
                  alt={logo.name} 
                  style={{ maxWidth: `${logo.width}px`, height: 'auto' }}
                  className="object-contain   select-none"
                  onError={(e) => {
                    // Fallback visual placeholder to demonstrate text layout if image files aren't found yet
                    e.currentTarget.style.display = 'none';
                    const parent = e.currentTarget.parentElement;
                    if (parent) {
                      const textFallback = document.createElement('span');
                      textFallback.className = "text-xs font-semibold text-gray-400 tracking-wide uppercase text-center";
                      textFallback.innerText = logo.name;
                      parent.appendChild(textFallback);
                    }
                  }}
                />
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}