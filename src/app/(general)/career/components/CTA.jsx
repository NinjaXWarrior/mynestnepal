import Image from 'next/image';
import React from 'react';

export default function StayUpdatedBanner() {
  return (
    <section className="w-full px-4  py-12 ">
  
      <div className="container mx-auto relative rounded-3xl overflow-hidden  px-6 py-16 md:py-20 lg:py-24 text-center border border-blue-500/20 shadow-xl">

      <div className="absolute inset-0 ">
        <div className="h-full w-full  relative">
            <Image 
                src="/revamp/career/background.webp"
                alt="Background"
                fill
                objectFit="cover"
                className="object-cover "
            />
        </div>
      </div>

      <div className="absolute bottom-12 right-0">
        <Image 
        src={"/revamp/career/arrow.png"}
        height={351}
        width={200}
        alt="Arrow"
        className="object-contain h-auto lg:min-w-87.75 "
        />
      </div>
        


        {/* Inner Content Block */}
        <div className="relative z-10 max-w-3xl mx-auto space-y-6 flex flex-col items-center">
          
          {/* Main Display Headline Header */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-white! leading-tight">
            Stay Updated on Openings
          </h2>

          {/* Core Body Subtitle Copy */}
          <p className="text-blue-100/90 text-sm md:text-base font-normal leading-relaxed max-w-2xl px-2">
            Don't worry if you don't see the perfect role for you right now. Be sure to follow Nest Nepal on 
            LinkedIn and you'll see all our roles as they go live!
          </p>

          {/* Interactive Button Component Anchor */}
          <div className="pt-4 w-full sm:w-auto">
            <a
              href="https://linkedin.com" // Update with actual company LinkedIn address profile link node
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block w-full sm:w-auto bg-white hover:bg-zinc-50 text-[#0052cc] font-semibold text-sm px-8 py-3.5 rounded-xl transition-all duration-200 transform active:scale-[0.98] shadow-md hover:shadow-lg text-center"
            >
              Follow us on LinkedIn
            </a>
          </div>

        </div>


      </div>
    </section>
  );
}