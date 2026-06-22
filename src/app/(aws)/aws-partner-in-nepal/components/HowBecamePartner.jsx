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
            How did Nest Nepal become a partner for NordVPN?
          </h2>
          
          <div className="space-y-4 text-gray-600 font-medium leading-relaxed  sm:text-lg">
            <p>
              Nest Nepal joined the AWS Partner Network (APN) to address localized cloud adoption barriers in Nepal. Many developers and organisations struggle to build natively on AWS due to the absence of direct local payment gateways. Nest Nepal resolved this by connecting its infrastructure directly to the global AWS environment, allowing us to officially onboard users and link accounts through the centralised partner portal.

            </p>
            <p>
             Today, Nest Nepal functions as a localised managed AWS service provider across the region. We combine Amazon's global cloud tools with local NPR billing support and hands-on architectural guidance. Our team provides on-the-ground technical assistance for Nepalese enterprises migrating to the cloud. This strategic evolution turned us into a vital bridge for businesses seeking secure and scalable cloud infrastructure.

            </p>
          </div>
        </div>

      </div>
    </section>
  );
}