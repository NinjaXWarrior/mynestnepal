import Image from 'next/image';
import React from 'react';

// Centralized Content Object for clean updates
const ZOOM_SERVICES_DATA = {
    heading: "What’s included in our Nord VPN Service?",
    col1: {
        mainVisual: "/revamp/nord-vpn/vpn_service1.png",
        osBadges: "/revamp/nord-vpn/operating_system.svg"
    },
    col2: {
        setupCard: {
            tag: "VPN Security",
            icon: "/revamp/nord-vpn/wifi.svg",
            title: "Licensing & Setup",
            desc: "Fast, secure, and private internet access powered by advanced encryption and global high-speed servers."
        },
        serversCard: {
            graphic: "/revamp/nord-vpn/countries.svg",
            desc: "Choose from thousands of VPN servers covering 212+ locations."
        },
        monitorCard: {
            tag: "Dark Web Monitor",
            icon: "/revamp/nord-vpn/safer.svg",
            title: "Get alerted when your data is exposed",
            desc: "Receive instant notifications if your email or personal details appear in data breaches."
        }
    },
    col3: {
        mapVisual: "/revamp/nord-vpn/vpn_service2.png",
        lockCard: {
            tag: "Password management",
            icon: "/revamp/nord-vpn/lock.svg",
            title: "Simplify and secure your logins",
            desc: "Store and manage passwords safely while enabling quick and secure access across all devices."
        }
    },
    col4: {
        antivirusCard: {
            tag: "Threat Protection",
            icon: "/revamp/nord-vpn/flash.svg",
            title: "Stay safe from online threats automatically",
            desc: "Block malware, phishing attempts, trackers, and ads in real time without any manual setup."
        },
        dashboardVisual: "/revamp/nord-vpn/vpn_service3.png"
    }
};

const NordVPNServicesGrid = () => {
    return (
        <section className="bg-white py-16">
            <div className="container">
                
                {/* Heading */}
                <div className="mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-[#18191C] tracking-tight">
                        {ZOOM_SERVICES_DATA.heading}
                    </h2>
                </div>

                {/* Main Bento Grid Layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-start">

                    {/* COLUMN 1: Visual Asset & OS Support Deck */}
                    <div className="space-y-6 w-full">
                        {/* Main Visual Card */}
                        <div className="relative rounded-3xl border border-slate-200 overflow-hidden bg-[#F3F4F9] h-[420px] flex items-end justify-center">
                            <Image
                                src={ZOOM_SERVICES_DATA.col1.mainVisual}
                                alt="User using phone with application graphic"
                                width={320}
                                height={420}
                                className="object-cover object-bottom w-full h-full"
                                priority
                            />
                        </div>

                        {/* OS/Platforms Support Badges */}
                        <div className="border border-slate-200 rounded-2xl p-5 bg-white flex items-center justify-center min-h-[76px]">
                            <Image
                                src={ZOOM_SERVICES_DATA.col1.osBadges}
                                alt="Supported Operating Systems"
                                width={220}
                                height={30}
                                className="object-contain"
                                priority
                            />
                        </div>
                    </div>

                    {/* COLUMN 2: Providers & Flags + Dark Web Monitor */}
                    <div className="space-y-6 w-full">
                        {/* Leading VPN Provider Card */}
                        <div className="border border-slate-200 rounded-3xl p-8 bg-white flex flex-col justify-between min-h-[220px]">
                            <div>
                                <div className="flex items-center gap-2 text-[12px] font-bold text-[#3E5FFF] uppercase tracking-wider mb-3">
                                    <Image
                                        src={ZOOM_SERVICES_DATA.col2.setupCard.icon}
                                        alt="WiFi icon"
                                        width={14}
                                        height={14}
                                        className="object-contain"
                                    />
                                    {ZOOM_SERVICES_DATA.col2.setupCard.tag}
                                </div>
                                <h3 className="text-xl font-bold text-[#18191C] mb-2">
                                    {ZOOM_SERVICES_DATA.col2.setupCard.title}
                                </h3>
                                <p className="text-sm text-[#696A6D] leading-relaxed max-w-[220px]">
                                    {ZOOM_SERVICES_DATA.col2.setupCard.desc}
                                </p>
                            </div>
                            <p className="text-[#3E5FFF] text-[12px] font-semibold flex items-center gap-1.5 mt-4">
                                VPN SERVICE 
                                <Image
                                    src="/revamp/nord-vpn/sum.svg"
                                    alt="Plus icon"
                                    width={16}
                                    height={16}
                                    className="object-contain"
                                />
                            </p>
                        </div>

                        {/* Multi-country Server Card */}
                        <div className="border border-slate-200 rounded-3xl p-6 bg-white flex flex-col justify-center items-center text-center min-h-[140px]">
                            <div className="mb-3">
                                <Image
                                    src={ZOOM_SERVICES_DATA.col2.serversCard.graphic}
                                    alt="Country flags representation"
                                    width={250}
                                    height={70}
                                    className="object-contain"
                                />
                            </div>
                            <p className="text-[13px] text-[#696A6D] max-w-[250px] leading-relaxed">
                                {ZOOM_SERVICES_DATA.col2.serversCard.desc}
                            </p>
                        </div>

                        {/* Dark Web Monitor Card */}
                        <div className="border border-slate-200 rounded-3xl p-8 bg-white flex flex-col justify-between min-h-[190px]">
                            <div>
                                <div className="flex items-center gap-2 text-[12px] font-bold text-blue-600 uppercase tracking-wider mb-3">
                                    <Image
                                        src={ZOOM_SERVICES_DATA.col2.monitorCard.icon}
                                        alt="Shield alert icon"
                                        width={16}
                                        height={16}
                                        className="object-contain"
                                    />
                                    {ZOOM_SERVICES_DATA.col2.monitorCard.tag}
                                </div>
                                <h3 className="text-xl font-bold text-[#18191C] mb-2 leading-snug">
                                    {ZOOM_SERVICES_DATA.col2.monitorCard.title}
                                </h3>
                                <p className="text-[13px] text-[#696A6D] leading-relaxed">
                                    {ZOOM_SERVICES_DATA.col2.monitorCard.desc}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* COLUMN 3: Global Network Map + Password Management */}
                    <div className="space-y-6 w-full">
                        {/* Global Network Map Card */}
                        <div className="relative rounded-3xl border border-slate-200 overflow-hidden h-[384px] flex items-end">
                            <Image
                                src={ZOOM_SERVICES_DATA.col3.mapVisual}
                                alt="Global network map illustration"
                                width={320}
                                height={384}
                                className="object-cover w-full h-full absolute inset-0"
                                priority
                            />
                        </div>

                        {/* Password Management Card */}
                        <div className="border border-slate-200 rounded-3xl p-8 bg-white flex flex-col justify-between min-h-[190px]">
                            <div>
                                <div className="flex items-center gap-2 text-[12px] font-bold text-blue-600 uppercase tracking-wider mb-3">
                                    <Image
                                        src={ZOOM_SERVICES_DATA.col3.lockCard.icon}
                                        alt="Key lock icon"
                                        width={16}
                                        height={16}
                                        className="object-contain"
                                    />
                                    {ZOOM_SERVICES_DATA.col3.lockCard.tag}
                                </div>
                                <h3 className="text-xl font-bold text-[#18191C] mb-2 leading-snug">
                                    {ZOOM_SERVICES_DATA.col3.lockCard.title}
                                </h3>
                                <p className="text-[13px] text-[#696A6D] leading-relaxed">
                                    {ZOOM_SERVICES_DATA.col3.lockCard.desc}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* COLUMN 4: Antivirus Text + Premium UI Graphic Panel */}
                    <div className="space-y-6 w-full">
                        {/* Antivirus Description Card */}
                        <div className="border border-slate-200 rounded-3xl p-8 bg-white min-h-[220px] flex flex-col justify-start">
                            <div className="flex items-center gap-2 text-[12px] font-bold text-blue-600 uppercase tracking-wider mb-3">
                                <Image
                                    src={ZOOM_SERVICES_DATA.col4.antivirusCard.icon}
                                    alt="Verified shield badge"
                                    width={16}
                                    height={16}
                                    className="object-contain"
                                />
                                {ZOOM_SERVICES_DATA.col4.antivirusCard.tag}
                            </div>
                            <h3 className="text-xl font-bold text-[#18191C] mb-2 leading-snug">
                                {ZOOM_SERVICES_DATA.col4.antivirusCard.title}
                            </h3>
                            <p className="text-[13px] text-[#696A6D] leading-relaxed">
                                {ZOOM_SERVICES_DATA.col4.antivirusCard.desc}
                            </p>
                        </div>

                        {/* Antivirus Premium Feature Panel Card */}
                        <div className="rounded-3xl overflow-hidden h-[400px] w-full relative">
                            <Image
                                src={ZOOM_SERVICES_DATA.col4.dashboardVisual}
                                alt="Next-gen antivirus security dashboard graphics"
                                fill
                                sizes="(max-width: 768px) 100vw, 25vw"
                                className="object-cover"
                                priority
                            />
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default NordVPNServicesGrid;