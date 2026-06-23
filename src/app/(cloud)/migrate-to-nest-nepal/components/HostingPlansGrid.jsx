"use client";
import HoverButton from '@/components/ui/HoverButton';
import Image from 'next/image';
import React, { useState } from 'react';

export default function HostingPlans() {
  const [showAll, setShowAll] = useState(false);
  const INITIAL_COUNT = 9;

  const features = [
    {
      id: 1,
      icon: "/revamp/migrate/Background.png",
      title: 'Drive impact with AI',
      description: 'Boost collaboration through AI Companion, included at no additional cost.',
    },
    {
      id: 2,
        icon: "/revamp/migrate/Background-1.png",

      title: 'Improve meeting outcomes',
      description: 'Increase meeting effectiveness with modern collaboration solutions and seamless workflows.',
    },
    {
      id: 3,
           icon: "/revamp/migrate/Background-2.png",
      title: 'Work from anywhere',
      description: 'Communicate and collaborate effortlessly across locations and devices.',
    },
    {
      id: 4,
      icon: "/revamp/migrate/Background-3.png",
      title: 'Major broadcast networks',
      description: 'Boost collaboration through AI Companion, included at no additional cost.',
    },
    {
      id: 5,
      icon: "/revamp/migrate/Background-4.png",
      title: 'All-in-one platform',
      description: 'Increase meeting effectiveness with modern collaboration solutions and seamless workflows.',
    },
    {
      id: 6,
      icon: "/revamp/migrate/Background-5.png",
      title: 'All-in-one platform',
      description: 'Communicate and collaborate effortlessly across locations and devices.',
    },
        {
      id: 7,
      icon: "/revamp/migrate/Background-6.png",
      title: 'Drive impact with AI',
      description: 'Communicate and collaborate effortlessly across locations and devices.',
    },
    {
        id: 8,
        icon: "/revamp/migrate/Group.png",
        title: 'Improve meeting outcomes',
        description: 'Communicate and collaborate effortlessly across locations and devices.',

    },{
        id: 9,
        icon: "/revamp/migrate/Frame 2147232582.png",
        title: 'Work from anywhere',
        description: 'Communicate and collaborate effortlessly across locations and devices.',
    },
    {
        id: 10,
        icon: "/revamp/migrate/10.png",
        title: 'Major broadcast networks',
        description: 'Communicate and collaborate effortlessly across locations and devices.',
    },
    {
        id: 11,
        icon: "/revamp/migrate/11.png",
        title: 'All-in-one platform',
        description: 'Communicate and collaborate effortlessly across locations and devices.',
    }
  ];

  return (
    <section className="relative py-12 container overflow-hidden ">
      {/* Subtle top-right background gradient seen in the reference image */}
      {/* <div className="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 rounded-full bg-blue-50 blur-3xl opacity-60 pointer-events-none" /> */}

      <div className="relative  mx-auto z-10 text-center">
        
        {/* Section Header */}
        <div className="mb-16">
          <span className="inline-block px-4 py-1.5 mb-5 text-xs font-semibold tracking-wider text-gray-800 bg-[#E7F2FF] rounded-full border border-gray-100">
            BEGINNER? NO PROBLEM
          </span>
          <h2 className="">
            Hosting Plans
          </h2>
        </div>

        {/* Feature Grid */}
        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 text-left">
            {(showAll ? features : features.slice(0, INITIAL_COUNT)).map((feature) => (
              <div key={feature.id} className="flex flex-col items-start group">
                <div className="mb-5">
                  <Image
                    src={feature.icon}
                    alt={feature.title}
                    width={48}
                    height={48}
                    className="w-12 h-12 mb-4 transition-transform duration-300 group-hover:scale-110"
                  />
                </div>
                <h3 className="text-2xl font-medium text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-[#0F0F0F] leading-relaxed text-lg pr-4">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

          {!showAll && (
            <div className="absolute bottom-0 left-0 right-0 h-20 lg:h-35  backdrop-blur-[1px] bg-linear-to-t from-white to-white/80 pointer-events-none" />
          )}
        </div>

        {/* Action Button */}
        <div className="mt-8 flex justify-center items-center">
          <HoverButton
          variant="outline"
            onClick={() => setShowAll(!showAll)}
            className="px-8 py-2.5 text-sm font-medium text-[#0067ff] transition-colors border border-[#0067ff] rounded-xl  focus:outline-none  focus:ring-blue-500 "
          >
            {showAll ? 'Show Less' : 'View More'}
          </HoverButton>
        </div>
        
      </div>
    </section>
  );
}