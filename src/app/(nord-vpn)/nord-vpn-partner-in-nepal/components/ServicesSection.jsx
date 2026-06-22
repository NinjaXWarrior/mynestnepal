import HoverButton from '@/components/ui/HoverButton';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

// 1. Extract content data (Updated with your new copywriting)
const SERVICES_DATA = [
    {
        id: 'scam-protection',
        title: 'Scam & Phishing Protection',
        description: 'Block fake websites and malicious links before they load. NordVPN warns you when a site tries to steal your passwords or personal information. Stay safe from fraudulent banking sites, fake shopping portals, and email scams.',
        imageSrc: '/revamp/nord-vpn/service1.png',
        imageAlt: 'Scam and phishing protection mockup',
        bgColor: 'bg-[#1D1E20]',
        textColor: 'text-white',
    },
    {
        id: 'malware-protection',
        title: 'Malware Protection',
        description: 'Scan every file you download in real-time. NordVPN detects viruses, trojans, and hidden threats, then blocks and removes them before they reach your device. Browse and download with complete peace of mind.',
        imageSrc: '/revamp/nord-vpn/service2.png',
        imageAlt: 'Malware protection folder graphic',
        bgColor: 'bg-[#3E5FFF]',
        textColor: 'text-white',
    },
    {
        id: 'ad-blocking',
        title: 'Ad & Tracker Blocking',
        description: 'Remove annoying pop-ups, banner ads, and video ads for a cleaner browsing experience. NordVPN also blocks hidden trackers that follow you across websites and collect your data. Enjoy faster load times and true online privacy.',
        imageSrc: '/revamp/nord-vpn/service3.png',
        imageAlt: 'Ad and tracker blocking dashboard mockup',
        bgColor: 'bg-[#EDF0F7]',
        textColor: 'text-[#18191C]',
    },
];

const ServicesSection = () => {
    return (
        /* FIX: Added overflow-hidden to clip absolute blurs spilling off-screen */
        <section className="pb-10 lg:pb-16 relative z-20 overflow-hidden">
            <div className="size-137.5 blur-[120px] absolute top-1/2 -translate-y-[40%] left-[-20%]"
                style={{
                    background: "linear-gradient(148deg, rgba(171, 222, 250, 0.43) 64.76%, rgba(255, 255, 255, 0.43) 90.6%, rgba(255, 234, 220, 0.43) 114.94%)"
                }}
            ></div>

            <div className="size-137.5 blur-[120px] absolute top-1/2 -translate-y-[20%] right-[-20%]"
                style={{
                    background: "linear-gradient(148deg, rgba(171, 222, 250, 0.43) 64.76%, rgba(255, 255, 255, 0.43) 90.6%, rgba(255, 234, 220, 0.43) 114.94%)"
                }}
            ></div>

            <div className="container relative z-20">
                {/* top section  */}
                <div className="flex flex-col items-center justify-center text-center space-y-4 z-10 mb-12">
                    <span className="bg-[#0067FF42] text-[#191919] text-sm font-medium px-4 py-1.5 rounded-full tracking-wide">
                        Our Services
                    </span>
                    <h2 className="">What’s included in a NordVPN Subscription?</h2>
                    {/* <Link href="#all-products"> */}
                        <HoverButton
                        href="/nord-vpn-in-nepal/"
                        className="bg-[#0066FF]  hover:bg-[#0066FF] text-white font-medium rounded-md flex! items-center gap-2 transition active:scale-95">
                            <div className="flex gap-2 items-center">
                                Explore all products
                                <span className="i-2">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="24"
                                        height="24"
                                        className="shrink-0size-5"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                    >
                                        <path
                                            d="M4.96326 11.9109L18.8594 11.9109M11.9113 18.859L18.8594 11.9109L11.9113 4.96289"
                                            stroke="currentColor"
                                            strokeWidth="1.48887"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </span>
                            </div>
                        </HoverButton>
                    {/* </Link> */}
                </div>

                {/* Feature Cards Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
                    {SERVICES_DATA.map((service) => (
                        <div
                            key={service.id}
                            className={`${service.bgColor} ${service.textColor} rounded-[28px] flex flex-col justify-between overflow-hidden min-h-[600px] shadow-sm`}
                        >
                            {/* Card Content */}
                            <div className="mb-4 pt-10 px-8">
                                <h3 className="text-xl font-bold mb-3 tracking-tight">
                                    {service.title}
                                </h3>
                                <p className="text-sm font-normal leading-relaxed opacity-90">
                                    {service.description}
                                </p>
                            </div>

                            {/* Graphic Container: Aligned perfectly to the bottom edge */}
                            <div className="relative w-full mt-auto flex items-end justify-center">
                                <Image
                                    src={service.imageSrc}
                                    alt={service.imageAlt}
                                    width={320}
                                    height={288}
                                    className="object-contain object-bottom w-full h-auto"
                                    priority
                                />
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default ServicesSection;