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
        <div className="space-y-4 text-left order-1 lg:order-2">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-950">
           How did Nest Nepal become a partner for NordVPN?
          </h2>

          <div className="space-y-4 text-gray-600 font-medium leading-relaxed  sm:text-lg">
            <p>
           Nest Nepal established its strategic partnership with NordVPN to bridge a critical infrastructure gap for local businesses and remote workers. International payment limitations and complex deployment processes had made access to global cybersecurity tools difficult. Recognizing this need, Nest Nepal joined the formal NordVPN Reseller and B2B Partnership Program. This allowed us to integrate enterprise-grade privacy solutions directly into our existing cloud and hosting ecosystem.


            </p>
            <p>

              Through this collaboration, Nest Nepal became an authorized local bridge for NordVPN, offering localized billing in NPR and dedicated on-the-ground support. We aligned our hosting expertise with NordVPN's specialized servers for Nepal to deliver fast, low-latency, and highly secure connections. By bundling these VPN capabilities with our SaaS, VPS, and cloud services, Nest Nepal evolved from a standard hosting provider into a trusted data protection ecosystem for the Nepali market.

            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
