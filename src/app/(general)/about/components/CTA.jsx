import React from 'react';
import Image from 'next/image';

export default function Banner() {
  const orbs = [
    { id: 1, type: 'logo', logoSrc: '/logos/zoho.png', alt: 'Zoho', positionClass: 'top-0 left-1/2 -translate-x-1/2' },
    { id: 2, type: 'stat', value: '20k+', label: 'Customers', positionClass: 'top-4 right-4 md:top-6 md:right-6' },
    { id: 3, type: 'logo', logoSrc: '/logos/microsoft.png', alt: 'Microsoft', positionClass: 'top-1/2 right-0 -translate-y-1/2' },
    { id: 4, type: 'stat', value: '17+', label: 'Services', positionClass: 'bottom-4 right-4 md:bottom-6 md:right-6' },
    { id: 5, type: 'logo', logoSrc: '/logos/google-cloud.png', alt: 'Google Cloud', positionClass: 'bottom-0 left-1/2 -translate-x-1/2' },
    { id: 6, type: 'stat', value: '50+', label: 'Employees', positionClass: 'bottom-4 left-4 md:bottom-6 md:left-6' },
    { id: 7, type: 'logo', logoSrc: '/logos/zoom.png', alt: 'Zoom', positionClass: 'top-1/2 left-0 -translate-y-1/2' },
    { id: 8, type: 'stat', value: '10k+', label: 'Sites Hosted', positionClass: 'top-4 left-4 md:top-6 md:left-6' },
  ];

  return (
    <section className="w-full container mx-auto p-4 md:p-6 ">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#014194] to-[#0d59b9] text-white px-6 py-6! md:p-12 lg:p-16  flex flex-col lg:flex-row items-center gap-12 lg:gap-8 min-h-[450px]">
        
        {/* Left Column: Interactive Diagram Layout */}
        <div className="w-full lg:w-1/2 flex justify-center items-center">
          <Image
          src={"/revamp/about/all.webp"}
          height={500}
          width={500}
          alt='about nest nepal'
          />
        </div>

        {/* Right Column: Text Content */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center space-y-6 text-center lg:text-left">
          <h2 className="xl:text-[56px]! text-white! font-extrabold tracking-tight leading-tight max-w-xl mx-auto lg:mx-0">
            Fueling Your Vision In The Digital Age
          </h2>
          
          <div className="space-y-4 text-white text-lg font-normal max-w-xl mx-auto lg:mx-0 leading-relaxed">
            <p>
              Since 2020, Nest Nepal has been revolutionizing the digital sphere in
              Nepal with unmatched performance, reliability, and 24/7 support. We
              believe in authenticity, transparency, and powering digital dreams
              through real connections.
            </p>
            <p className="text-lg">
              Since 2020, Nest Nepal has been revolutionizing the digital sphere in
              Nepal with unmatched performance, reliability, and 24/7 support.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}