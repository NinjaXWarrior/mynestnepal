import { ImageData } from '@/images/cloudinary';
import Image from 'next/image';
import React from 'react';

export default function AWSPartnerSection() {
  return (
    <section className="py-6 md:py-10 px-4 sm:px-6 lg:px-8 flex justify-center items-center ">
      <div className="container w-full grid  grid-cols-1 lg:grid-cols-2 lg: gap-8 items-center">
        
        {/* Left Side: Orange Badge Card */}
        <div className="order-2 lg:order-1">
          <Image
          src={ImageData.aws.howBecamePartner}
          alt='nest nepal as aws partner'
          height={900}
          width={600}
          />
        </div>

        {/* Right Side: Text Content */}
        <div className="space-y-4 text-left order-1 lg:order-2">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-950">
            How Nest Nepal Became an AWS Partner?
          </h2>
          
          <div className="space-y-4 text-gray-600 font-medium leading-relaxed  sm:text-lg">
            <p>
             Nest Nepal became an AWS Partner by building strong expertise in cloud infrastructure, deployment, and application hosting. We started by helping local businesses and developers move to scalable cloud solutions, focusing on performance, security, and reliability.

            </p>
             <p>
Over time, our technical experience and consistent service quality allowed us to meet AWS partnership standards. Today, as an AWS Partner, we help businesses in Nepal deploy and scale applications on trusted cloud infrastructure with better performance and expert support.

            </p> 
          </div>
        </div>

      </div>
    </section>
  );
}