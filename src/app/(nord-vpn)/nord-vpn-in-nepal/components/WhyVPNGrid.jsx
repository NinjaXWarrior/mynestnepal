"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { CirclePlus, Globe } from "lucide-react";

const WhyVPNGrid = () => {

    const SERVICES_DATA = [
        {
            id: 'scam-protection',
            title: 'Scam & Phishing Protection',
            description: 'Automatically block fake websites and malicious links before they load. NordVPN warns you when a site tries to steal your passwords or personal information. Stay safe from fraudulent banking sites, fake shopping portals, and email scams.',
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

    const cardsData = [
        {
            id: "global",
            title: "Global access",
            description: "9,400+ VPN servers covering 212+ locations — there’s always one nearby for the fastest connection.",
            linkText: "NordVPN’s servers",
            linkHref: "#servers",
            // Simple custom inline SVG icon matching your blueprint
            icon: (
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-.778.099-1.533.284-2.253" />
                </svg>
            )
        },
        {
            id: "privacy",
            title: "Privacy",
            description: "NordVPN offers protection from surveillance, cyberthreats, and dangerous Wi-Fi networks.",
            linkText: "Tracking prevention",
            linkHref: "#privacy-info",
        },
        {
            id: "security",
            title: "Security",
            description: (
                <>
                    Use NordVPN on <span className="font-bold text-gray-900">up to 10 devices</span> at the same time <span className="font-bold text-gray-900">or install it on your Wi-Fi router</span> for a 360° home network protection.
                </>
            ),
            linkText: "Secure encryption",
            linkHref: "#security-info",
        }
    ];

    return (
        <div className="w-full bg-[#F5F8FC] py-16">
            <div className="container">

                {/* --- Top Header Line --- */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10">
                    <h2 className="text-[#1E293B]">
                        Why you should use a VPN
                    </h2>
                    <Link
                        href="https://myaccount.nestwebhost.com/store/nordvpn/nordvpn-standard"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-fit bg-[#E12D19] hover:bg-[#c82413] text-white font-semibold px-6 py-2.5 rounded-xl transition-all duration-200 text-center shadow-md"
                    >
                        Get NordVPN
                    </Link>
                </div>

                {/* --- Main Content Split Grid --- */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">

                    {/* Left Column: Grid of Feature Cards */}
                    <div className="lg:col-span-7 flex flex-col justify-between gap-6">

                        {/* Top Large Card (Global Access) */}
                        {cardsData.filter(c => c.id === "global").map((card) => (
                            <div key={card.id} className="bg-white rounded-2xl p-6 md:p-8 border border-gray-100 shadow-sm flex flex-col justify-between h-full min-h-[220px]">
                                <div>
                                    <div className="mb-4 w-10 h-10 rounded-lg flex items-center justify-center">
                                        {/* {card.icon} */}
                                        <Globe color="#3E5FFF" />
                                    </div>
                                    <h3 className="text-[22px] font-bold text-[#2A2A2D] mb-2">{card.title}</h3>
                                    <p className="text-sm md:text-base text-[#4F5054] leading-relaxed max-w-xl">
                                        <span className="font-bold">
                                            9,400+ VPN servers covering 212+ locations</span> — there’s always one nearby for the fastest connection.
                                    </p>
                                </div>
                                <div className="mt-4">
                                    <Link href={card.linkHref} className="inline-flex items-center gap-1 text-[#3E5FFF] font-semibold hover:text-blue-700 text-sm md:text-base transition-colors group">
                                        {card.linkText}                                            <CirclePlus color="#3E5FFF" className="w-5 h-5" />

                                    </Link>
                                </div>
                            </div>
                        ))}

                        {/* Bottom Row: Dynamic Double Column Sub-cards (Privacy & Security) */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            {cardsData.filter(c => c.id !== "global").map((card) => (
                                <div key={card.id} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex flex-col justify-between min-h-[200px]">
                                    <div>
                                        <h3 className="text-[22px] font-bold text-[#2A2A2D] mb-3">{card.title}</h3>
                                        <p className="text-base text-[#4F5054] leading-relaxed">
                                            {card.description}
                                        </p>

                                    </div>
                                    <div className="mt-6">
                                        <Link href={card.linkHref} className="inline-flex items-center gap-1 text-[#3E5FFF] font-semibold hover:text-blue-700 text-base transition-colors group">
                                            {card.linkText}
                                            <CirclePlus color="#3E5FFF" className="w-5 h-5" />
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>

                    </div>

                    {/* Right Column: Hero Showcase Card Container */}
                    <div className="lg:col-span-5 items-center justify-between overflow-hidden rounded-2xl min-h-auto">

                        {/* Device Frame Interface Graphic Mockup */}
                        <div className="w-full h-full relative flex items-center">
                            <div className="w-full h-full">
                                <Image
                                    src="/revamp/nord-vpn/whyvpn.webp"
                                    alt="NordVPN application client visual layout dashboard interface screenshot mockup"
                                    fill
                                    className="object-cover drop-shadow-2xl"
                                    priority
                                />
                            </div>
                        </div>

                    </div>

                </div>

              {/* --- Bottom Row: Feature Cards Grid --- */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch mt-20">
                    {SERVICES_DATA.map((service) => (
                        <div
                            key={service.id}
                            className={`${service.bgColor} ${service.textColor} rounded-[28px] flex flex-col justify-between overflow-hidden shadow-sm h-full`}
                        >
                            {/* Card Content Text Layer */}
                            <div className="pt-10 px-8 pb-6">
                                <h3 className="text-xl font-bold mb-3 tracking-tight">
                                    {service.title}
                                </h3>
                                <p className="text-sm font-normal leading-relaxed opacity-90">
                                    {service.description}
                                </p>
                            </div>

                            {/* Graphic Container Layer */}
                            <div className="relative w-full mt-auto flex items-end justify-center px-4">
                                <Image
                                    src={service.imageSrc}
                                    alt={service.imageAlt}
                                    width={320} // 1. Reduced image bound limits for a smaller visual render 
                                    height={240}
                                    className="object-contain object-bottom w-full max-w-[260px] h-auto transition-transform duration-300 hover:scale-102"
                                    priority
                                />
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
};

export default WhyVPNGrid;