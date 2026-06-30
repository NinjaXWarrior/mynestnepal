"use client";
import HoverButton from '@/components/ui/HoverButton';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useState } from 'react';

export default function HostingPlans() {
  const [showAll, setShowAll] = useState(false);
  const INITIAL_COUNT = 9;

  const features = [
    {
      id: 1,
      icon: "/revamp/migrate/Background.png",
      title: 'Web Hosting',
      description: 'Fast, affordable, and highly reliable shared hosting plans built for small-to-mid websites',
      href: '/web-hosting',
    },
    {
      id: 2,
      icon: "/revamp/migrate/Background-1.png",
      title: 'Cloud Hosting',
      description: 'Highly scalable server infrastructure providing peak speeds and strong uptime protection.',
      href: '/cloud-hosting',
    },
    {
      id: 3,
      icon: "/revamp/migrate/Background-2.png",
      title: 'Wordpress Hosting',
      description: 'Fully optimized speed setups featuring automatic core updates and managed protection.',
      href: '/wordpress-hosting-in-nepal',
    },
    {
      id: 4,
      icon: "/revamp/migrate/Background-3.png",
      title: 'eCommerce Hosting',
      description: 'Secure, high-capacity shopping cart servers designed to drive massive online sales.',
      href: '/ecommerce-hosting-in-nepal',
    },
    {
      id: 5,
      icon: "/revamp/migrate/Background-4.png",
      title: 'Python Hosting',
      description: 'Premium environment optimized to deploy complex Django and Flask applications smoothly',
      href: '/python-hosting-in-nepal',
    },
    {
      id: 6,
      icon: "/revamp/migrate/Background-5.png",
      title: 'Node.js Hosting',
      description: 'Specialized environments built specifically for fast, modern asynchronous frameworks.',
      href: '/nodejs-hosting-in-nepal',
    },
    {
      id: 7,
      icon: "/revamp/migrate/Background-6.png",
      title: 'Tomcat Hosting',
      description: 'High-performance enterprise server instances tailored for your heavy Java app deployments',
      href: '/tomcat-hosting-in-nepal',
    },
    {
      id: 9,
      icon: "/revamp/migrate/Frame 2147232582.png",
      title: 'Reseller Hosting',
      description: 'White-label hosting packages built to let you launch your own independent hosting brand',
      href: '/reseller-hosting',
    },
    {
      id: 10,
      icon: "/revamp/migrate/10.png",
      title: 'VPS Hosting',
      description: 'Dedicated virtual server resources providing full root access and complete configurations',
      href: '/vps-hosting',
    },
  ];

  return (
    <section className="relative py-12 container overflow-hidden ">
      <div className="relative  mx-auto z-10 text-center">

        {/* Section Header */}
        <div className="mb-16">
          <span className="inline-block px-4 py-1.5 mb-5 text-xs font-semibold tracking-wider text-gray-800 bg-[#E7F2FF] rounded-full border border-gray-100">
            Services
          </span>
          <h2 className="">
             Our Hosting Plans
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
                <Link
                  href={feature.href}
                  className="mt-4 inline-flex items-center gap-1.5 text-[#0067ff] font-medium text-sm hover:gap-2.5 transition-all duration-200"
                >
                  Learn more <ArrowRight className="w-4 h-4" />
                </Link>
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
