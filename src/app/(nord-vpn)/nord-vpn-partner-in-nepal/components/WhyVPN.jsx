// https://res.cloudinary.com/dltfmxs9j/image/upload/v1781783732/Frame_2147233023-1_ccevfa.webp

import { ImageData } from '@/images/cloudinary';
import Image from 'next/image';
import React from 'react';

export default function NordVPNPartnerSection() {
  return (
    <section className=" py-16 px-4 sm:px-6 lg:px-8 flex justify-center items-center min-h-[400px]">
      <div className="container w-full grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        
        {/* Left Side: Orange Badge Card */}
        <div className="order-2 lg:order-1">
          <Image
          src={"https://res.cloudinary.com/dltfmxs9j/image/upload/v1781783732/Frame_2147233023-1_ccevfa.webp"}
          alt='nest nepal as aws partner'
          height={900}
          width={600}
          />
        </div>

        {/* Right Side: Text Content */}
        <div className="space-y-4 text-left">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-950">
            How Nest Nepal became a partner
          </h2>
          
          <div className="space-y-4 text-gray-600 font-medium leading-relaxed  sm:text-lg">
            <p>
              Enjoy faster load times and a smoother user experience with Nest Nepal's 
              strategically placed global and local data centers. Whether you're hosting 
              a personal website or running a business platform, enjoy faster load times 
              and a smoother user experience with Nest.
            </p>
            <p>
              We offer reliable web hosting in Nepal with access to local infrastructure, 
              as well as global data centers in the USA, UK, Singapore, Canada, and more, 
              so you can deliver the best performance possible.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
